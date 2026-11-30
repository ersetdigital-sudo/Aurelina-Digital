"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { signOut } from "@/lib/auth";
import {
  addProductItem,
  deleteProductItem,
  setOrderStatus,
  updateProduct,
  updateProductItem,
} from "@/lib/queries";

type ItemInput = { label: string; value: string; price: string };
type ParsedItem = { label: string; value: number | null; price: number } | { error: string };

function parseItemInput(input: ItemInput): ParsedItem {
  const priceDigits = input.price.replace(/\D/g, "");
  const price = priceDigits === "" ? NaN : Number(priceDigits);
  if (!Number.isFinite(price) || price < 0) {
    return { error: "Harga jual tidak valid." };
  }

  const valueDigits = input.value.replace(/\D/g, "");
  const value = valueDigits === "" ? null : Number(valueDigits);
  if (value !== null && (!Number.isFinite(value) || value < 0)) {
    return { error: "Nominal tidak valid." };
  }

  return { label: input.label.trim(), value, price };
}

export async function logoutAction() {
  await signOut();
  redirect("/admin/login");
}

export async function markOrder(id: string, status: "paid" | "failed"): Promise<{ ok: boolean; message: string }> {
  if (!id) return { ok: false, message: "Pesanan tidak valid." };

  const ok = await setOrderStatus(id, status);
  if (!ok) return { ok: false, message: "Gagal memperbarui pesanan." };

  revalidatePath("/admin");
  revalidatePath("/admin/transaksi");
  return {
    ok: true,
    message: status === "paid" ? "Pesanan ditandai lunas." : "Pesanan ditandai gagal.",
  };
}

export async function toggleProduct(id: string, active: boolean): Promise<{ ok: boolean; message: string }> {
  if (!id) return { ok: false, message: "Produk tidak valid." };

  const ok = await updateProduct(id, { active });
  if (!ok) return { ok: false, message: "Gagal memperbarui produk." };

  revalidatePath("/admin/produk");
  revalidatePath("/");
  return {
    ok: true,
    message: active ? "Produk diaktifkan." : "Produk dinonaktifkan.",
  };
}

export async function saveItem(id: string, input: ItemInput): Promise<{ ok: boolean; message: string }> {
  if (!id) return { ok: false, message: "Nominal tidak valid." };

  const parsed = parseItemInput(input);
  if ("error" in parsed) return { ok: false, message: parsed.error };

  const ok = await updateProductItem(id, parsed);
  if (!ok) return { ok: false, message: "Gagal menyimpan nominal." };

  revalidatePath("/admin/produk");
  revalidatePath("/");
  return { ok: true, message: "Nominal diperbarui." };
}

export async function createItem(productId: string, input: ItemInput): Promise<{ ok: boolean; message: string }> {
  if (!productId) return { ok: false, message: "Produk tidak valid." };

  const parsed = parseItemInput(input);
  if ("error" in parsed) return { ok: false, message: parsed.error };

  const ok = await addProductItem(productId, parsed);
  if (!ok) return { ok: false, message: "Gagal menambah nominal." };

  revalidatePath("/admin/produk");
  revalidatePath("/");
  return { ok: true, message: "Nominal ditambahkan." };
}

export async function removeItem(id: string): Promise<{ ok: boolean; message: string }> {
  if (!id) return { ok: false, message: "Nominal tidak valid." };

  const ok = await deleteProductItem(id);
  if (!ok) return { ok: false, message: "Gagal menghapus nominal." };

  revalidatePath("/admin/produk");
  revalidatePath("/");
  return { ok: true, message: "Nominal dihapus." };
}

export async function toggleItem(id: string, active: boolean): Promise<{ ok: boolean; message: string }> {
  if (!id) return { ok: false, message: "Nominal tidak valid." };

  const ok = await updateProductItem(id, { active });
  if (!ok) return { ok: false, message: "Gagal memperbarui status nominal." };

  revalidatePath("/admin/produk");
  revalidatePath("/");
  return {
    ok: true,
    message: active ? "Nominal diaktifkan." : "Nominal dinonaktifkan.",
  };
}
