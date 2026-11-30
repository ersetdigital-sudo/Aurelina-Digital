import "server-only";
import { G, PRODUCTS, findPay, itemLabel, type Item, type Product, type Tx } from "./data";
import { BRAND_SLUG, supabaseConfigured } from "./supabase/env";
import { createClient } from "./supabase/server";

// Every read/write here is brand-scoped by BRAND_SLUG and backed by RLS.
// With no Supabase env the storefront keeps working from static lib/data.ts.

export type DbProduct = {
  id: string;
  brand_id: string;
  slug: string;
  name: string;
  publisher: string | null;
  category: string;
  kind: string;
  unit: string;
  id_label: string;
  id2_label: string | null;
  choice_label: string | null;
  choices: string[];
  money: boolean;
  txt: boolean;
  image_url: string | null;
  active: boolean;
  sort: number;
};

export type DbItem = {
  id: string;
  product_id: string;
  label: string;
  value: number | null;
  price: number;
  position: number;
  active: boolean;
};

export type DbProductWithItems = DbProduct & { items: DbItem[] };

export type DbOrder = {
  id: string;
  invoice: string;
  brand_id: string;
  product_id: string | null;
  product_slug: string;
  product_name: string;
  item_id: string | null;
  item_label: string;
  target: string;
  target2: string | null;
  choice: string | null;
  amount: number;
  fee: number;
  unique_code: number;
  total: number;
  status: "pending" | "paid" | "failed" | "expired";
  qris_ref: string | null;
  created_at: string;
};

export type Settings = { qris_image_url: string; qris_note: string };

export type PublicBrand = {
  name: string;
  domain: string | null;
  logo_url: string | null;
  primary_color: string;
  tagline: string | null;
};

const DEFAULT_SETTINGS: Settings = { qris_image_url: "/img/qris_barcode_only.png", qris_note: "" };

const DEFAULT_BRAND: PublicBrand = {
  name: "Aurelina Digital",
  domain: "aurelinadigital.com",
  logo_url: null,
  primary_color: "#ff5a1f",
  tagline: "Top up game & PPOB, cepat dan otomatis 24 jam",
};

export async function getBrandPublic(): Promise<PublicBrand> {
  if (!supabaseConfigured) return DEFAULT_BRAND;
  try {
    const { supabase, id } = await brandId();
    if (!id) return DEFAULT_BRAND;
    const { data } = await supabase
      .from("brands")
      .select("name, domain, logo_url, primary_color, tagline")
      .eq("id", id)
      .maybeSingle();
    const brand = (data ?? {}) as Partial<PublicBrand>;
    return {
      name: brand.name ?? DEFAULT_BRAND.name,
      domain: brand.domain ?? DEFAULT_BRAND.domain,
      logo_url: brand.logo_url ?? null,
      primary_color: brand.primary_color ?? DEFAULT_BRAND.primary_color,
      tagline: brand.tagline ?? DEFAULT_BRAND.tagline,
    };
  } catch {
    return DEFAULT_BRAND;
  }
}

async function brandId() {
  const supabase = await createClient();
  const { data } = await supabase.from("brands").select("id").eq("slug", BRAND_SLUG).eq("status", "active").maybeSingle();
  return { supabase, id: (data?.id as string | undefined) ?? null };
}

// Same UI contract as static PRODUCTS, but nominal + price + active come from
// Supabase (products + product_items), not from the bundle.
export async function getProducts(): Promise<Product[]> {
  if (!supabaseConfigured) return PRODUCTS;
  try {
    const { supabase, id } = await brandId();
    if (!id) return PRODUCTS;

    const { data: rows, error } = await supabase
      .from("products")
      .select("*")
      .eq("brand_id", id)
      .eq("active", true)
      .order("sort", { ascending: true });
    if (error || !rows?.length) return PRODUCTS;

    const { data: itemRows } = await supabase
      .from("product_items")
      .select("*")
      .eq("active", true)
      .order("position", { ascending: true });

    const byProduct = new Map<string, DbItem[]>();
    for (const item of (itemRows ?? []) as DbItem[]) {
      byProduct.set(item.product_id, [...(byProduct.get(item.product_id) ?? []), item]);
    }

    return (rows as DbProduct[]).map((p, i) => {
      const items = (byProduct.get(p.id) ?? []).map((x) => {
        const value = x.label?.trim() ? x.label : Number(x.value);
        return [value, Number(x.price)] as Item;
      });
      return {
        s: p.slug,
        n: p.name,
        pub: p.publisher ?? "",
        cat: p.category,
        unit: p.unit,
        id2: p.id2_label ?? undefined,
        idLabel: p.id_label,
        choices: p.choices?.length ? p.choices : undefined,
        choiceLabel: p.choice_label ?? undefined,
        items,
        money: p.money ? 1 : undefined,
        txt: p.txt ? 1 : undefined,
        g: G[i % G.length],
      };
    });
  } catch {
    return PRODUCTS;
  }
}

export async function getSettings(): Promise<Settings> {
  if (!supabaseConfigured) return DEFAULT_SETTINGS;
  const { supabase, id } = await brandId();
  if (!id) return DEFAULT_SETTINGS;
  const { data } = await supabase.from("settings").select("qris_image_url, qris_note").eq("brand_id", id).maybeSingle();
  return { ...DEFAULT_SETTINGS, ...(data ?? {}) };
}

type NewOrder = { s: string; item: string; price: number; uid: string; uid2: string; method: string; promo: string };

// Price is re-read from the catalog on the server: the client-sent price is ignored.
export async function createOrder(o: NewOrder): Promise<Tx | null> {
  if (!supabaseConfigured) return null;
  const products = await getProducts();
  const p = products.find((x) => x.s === o.s);
  const chosen = p?.items.find((x) => itemLabel(p, x) === o.item);
  if (!p || !chosen) return null;

  const { supabase, id } = await brandId();
  if (!id) return null;

  const { data: productRow } = await supabase
    .from("products")
    .select("id")
    .eq("brand_id", id)
    .eq("slug", p.s)
    .maybeSingle();
  if (!productRow) return null;

  const { data: itemRows } = await supabase
    .from("product_items")
    .select("id, label, value, price, position")
    .eq("product_id", productRow.id)
    .order("position", { ascending: true });

  const itemRow = (itemRows ?? []).find((x) => {
    const value = x.label?.trim() ? x.label : Number(x.value);
    return itemLabel(p, [value as number | string, Number(x.price)]) === o.item;
  });
  if (!itemRow) return null;

  const price = Number(chosen[1]);
  const discount = o.promo.trim().toUpperCase() === "AURELINA5" ? Math.min(Math.round(price * 0.05), 10000) : 0;

  const { data, error } = await supabase.rpc("create_order", {
    p_brand_slug: BRAND_SLUG,
    p_product_slug: p.s,
    p_item_id: itemRow.id,
    p_target: o.uid,
    p_target2: p.choices ? null : (o.uid2 || null),
    p_choice: p.choices ? (o.uid2 || null) : null,
    p_discount: discount,
  });

  const payload = data as { order?: DbOrder } | null;
  const row = payload?.order;
  if (error || !row) return null;

  const method = findPay(o.method) ?? findPay("qris")!;
  return {
    s: p.s,
    item: o.item,
    price: Number(row.amount),
    uid: o.uid,
    uid2: o.uid2,
    inv: row.invoice,
    method: method[0],
    methodName: method[1],
    fee: Number(row.fee),
    disc: discount,
    total: Number(row.total),
    created: new Date(row.created_at).getTime(),
    va: String(row.unique_code),
    status: row.status,
  };
}

export async function getOrderByInvoice(invoice: string): Promise<Tx | null> {
  if (!supabaseConfigured) return null;
  const { supabase } = await brandId();
  const { data, error } = await supabase.rpc("get_order", { p_invoice: invoice });
  const payload = data as
    | {
        order?: DbOrder;
        product?: { slug?: string };
        item?: { label?: string; value?: number | null };
      }
    | null;
  const r = payload?.order;
  if (error || !r) return null;

  const method = findPay("qris")!;
  return {
    s: payload?.product?.slug ?? r.product_slug,
    item: payload?.item?.label || String(payload?.item?.value ?? r.item_label),
    price: Number(r.amount),
    uid: r.target,
    uid2: r.target2 ?? r.choice ?? "",
    inv: r.invoice,
    method: method[0],
    methodName: method[1],
    fee: Number(r.fee),
    disc: 0,
    total: Number(r.total),
    created: new Date(r.created_at).getTime(),
    va: String(r.unique_code),
    status: r.status,
  };
}

// ---- admin (signed-in user session; RLS scopes to their brand) ----

export async function adminProducts(): Promise<DbProduct[]> {
  const { supabase, id } = await brandId();
  if (!id) return [];
  const { data } = await supabase.from("products").select("*").eq("brand_id", id).order("sort", { ascending: true });
  return (data ?? []) as DbProduct[];
}

export async function adminProductsWithItems(): Promise<DbProductWithItems[]> {
  const { supabase, id } = await brandId();
  if (!id) return [];

  const { data: products } = await supabase
    .from("products")
    .select("*")
    .eq("brand_id", id)
    .order("sort", { ascending: true });
  const list = (products ?? []) as DbProduct[];
  if (!list.length) return [];

  const { data: items } = await supabase
    .from("product_items")
    .select("*")
    .in(
      "product_id",
      list.map((product) => product.id),
    )
    .order("position", { ascending: true });

  const grouped = new Map<string, DbItem[]>();
  for (const item of (items ?? []) as DbItem[]) {
    const current = grouped.get(item.product_id) ?? [];
    current.push(item);
    grouped.set(item.product_id, current);
  }

  return list.map((product) => ({ ...product, items: grouped.get(product.id) ?? [] }));
}

export async function addProductItem(
  productId: string,
  input: { label: string; value: number | null; price: number },
) {
  const { supabase, id } = await brandId();
  if (!id) return false;

  const { data: product } = await supabase
    .from("products")
    .select("id")
    .eq("id", productId)
    .eq("brand_id", id)
    .maybeSingle();
  if (!product) return false;

  const { data: last } = await supabase
    .from("product_items")
    .select("position")
    .eq("product_id", productId)
    .order("position", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { error } = await supabase.from("product_items").insert({
    product_id: productId,
    label: input.label,
    value: input.value,
    price: input.price,
    position: (last?.position ?? -1) + 1,
    active: true,
  });
  return !error;
}

export async function updateProductItem(
  itemId: string,
  patch: { label?: string; value?: number | null; price?: number; active?: boolean },
) {
  const { supabase, id } = await brandId();
  if (!id) return false;

  const { data: item } = await supabase
    .from("product_items")
    .select("product_id")
    .eq("id", itemId)
    .maybeSingle();
  if (!item) return false;

  const { data: product } = await supabase
    .from("products")
    .select("id")
    .eq("id", item.product_id)
    .eq("brand_id", id)
    .maybeSingle();
  if (!product) return false;

  const { error } = await supabase.from("product_items").update(patch).eq("id", itemId);
  return !error;
}

export async function deleteProductItem(itemId: string) {
  const { supabase, id } = await brandId();
  if (!id) return false;

  const { data: item } = await supabase
    .from("product_items")
    .select("product_id")
    .eq("id", itemId)
    .maybeSingle();
  if (!item) return false;

  const { data: product } = await supabase
    .from("products")
    .select("id")
    .eq("id", item.product_id)
    .eq("brand_id", id)
    .maybeSingle();
  if (!product) return false;

  const { error } = await supabase.from("product_items").delete().eq("id", itemId);
  return !error;
}

export async function adminOrders(): Promise<DbOrder[]> {
  const { supabase, id } = await brandId();
  if (!id) return [];
  const { data } = await supabase
    .from("orders")
    .select("*")
    .eq("brand_id", id)
    .order("created_at", { ascending: false })
    .limit(200);
  return (data ?? []) as DbOrder[];
}

export async function adminSettings(): Promise<Settings> {
  return getSettings();
}

export async function setOrderStatus(orderId: string, status: "paid" | "failed", qrisRef?: string) {
  const { supabase, id } = await brandId();
  if (!id) return false;
  // .eq("status","pending") makes the transition one-way: an order cannot be claimed twice.
  const { data, error } = await supabase
    .from("orders")
    .update({ status, qris_ref: qrisRef || null })
    .eq("id", orderId)
    .eq("brand_id", id)
    .eq("status", "pending")
    .select("id");
  return !error && (data?.length ?? 0) === 1;
}

export async function updateProduct(productId: string, patch: { price?: number; active?: boolean }) {
  const { supabase, id } = await brandId();
  if (!id) return false;

  if (typeof patch.active === "boolean") {
    const { error } = await supabase.from("products").update({ active: patch.active }).eq("id", productId).eq("brand_id", id);
    if (error) return false;
  }

  if (typeof patch.price === "number") {
    const { data: items } = await supabase
      .from("product_items")
      .select("id")
      .eq("product_id", productId)
      .order("position", { ascending: true })
      .limit(1);
    const item = items?.[0];
    if (item) {
      const { error } = await supabase.from("product_items").update({ price: patch.price }).eq("id", item.id);
      if (error) return false;
    }
  }

  return true;
}

export async function saveSettings(s: Settings) {
  const { supabase, id } = await brandId();
  if (!id) return false;
  const { error } = await supabase.from("settings").upsert({ brand_id: id, ...s, updated_at: new Date().toISOString() });
  return !error;
}
