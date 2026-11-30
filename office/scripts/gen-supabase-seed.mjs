import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const catalog = JSON.parse(await readFile(join(here, "..", "catalog.json"), "utf8"));

const META = {
  pulsa: { cat: "pulsa", pub: "Telkomsel, XL, Indosat, Tri, Smartfren", money: true, txt: false },
  "paket-data": { cat: "pulsa", pub: "Semua operator", money: false, txt: true },
  "token-pln": { cat: "tagihan", pub: "PLN Prabayar", money: true, txt: false },
  ewallet: { cat: "ewallet", pub: "DANA, OVO, GoPay, ShopeePay, e-Money, Brizzi, TapCash, Flazz", money: true, txt: false },
  bpjs: { cat: "tagihan", pub: "Iuran per kelas (1/2/3)", money: false, txt: true },
  pdam: { cat: "tagihan", pub: "Air bersih · semua wilayah", money: false, txt: true },
  internet: { cat: "tagihan", pub: "IndiHome, Telkom, First Media, Biznet, CBN", money: false, txt: true },
  netflix: { cat: "streaming", pub: "Voucher streaming", money: false, txt: true },
  spotify: { cat: "streaming", pub: "Voucher streaming", money: false, txt: true },
  vidio: { cat: "streaming", pub: "Langganan streaming", money: false, txt: true },
};

const GAME_PUB = {
  "mobile-legends": "Moonton",
  "free-fire": "Garena",
  "genshin-impact": "HoYoverse",
  "pubg-mobile": "Tencent",
  valorant: "Riot Games",
  "honkai-star-rail": "HoYoverse",
  roblox: "Roblox Corp",
  "call-of-duty": "Activision",
};

const q = (value) => {
  if (value === null || value === undefined) return "null";
  return `'${String(value).replaceAll("'", "''")}'`;
};

const arr = (values) =>
  values && values.length
    ? `array[${values.map(q).join(", ")}]::text[]`
    : "array[]::text[]";

let sql = `-- Generated from office/catalog.json. Do not hand-edit prices.
-- Re-run: node office/scripts/gen-supabase-seed.mjs
`;

let productCount = 0;
let itemCount = 0;

for (const [slug, product] of Object.entries(catalog.products)) {
  const meta = META[slug] ?? {
    cat: product.kind === "game" ? "game" : "tagihan",
    pub: GAME_PUB[slug] ?? null,
    money: false,
    txt: product.kind === "tagihan" || product.kind === "voucher",
  };
  const publisher = GAME_PUB[slug] ?? meta.pub ?? null;
  const imageUrl = product.kind === "game" ? `/img/games/${slug}.webp` : null;

  const rows = product.items.map((item, index) => {
    const [first, price] = item;
    const isNumber = typeof first === "number";
    const label = isNumber ? "" : String(first);
    const value = isNumber ? String(first) : "null::numeric";
    return `(${q(label)}, ${value}, ${Number(price)}, ${index})`;
  });

  sql += `
with b as (select id from public.brands where slug = 'aurelina-digital'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
  values
    ((select id from b), ${q(slug)}, ${q(product.name)}, ${q(publisher)}, ${q(meta.cat)}, ${q(product.kind)}, ${q(product.unit ?? "")}, ${q(product.idLabel ?? "ID")}, ${q(product.id2 ?? null)}, ${q(product.choiceLabel ?? null)}, ${arr(product.choices)}, ${meta.money}, ${meta.txt}, ${q(imageUrl)}, ${productCount})
  on conflict (brand_id, slug) do update set
    name = excluded.name,
    publisher = excluded.publisher,
    category = excluded.category,
    kind = excluded.kind,
    unit = excluded.unit,
    id_label = excluded.id_label,
    id2_label = excluded.id2_label,
    choice_label = excluded.choice_label,
    choices = excluded.choices,
    money = excluded.money,
    txt = excluded.txt,
    image_url = excluded.image_url,
    sort = excluded.sort,
    active = true
  returning id
)
insert into public.product_items (product_id, label, value, price, position)
select p.id, v.label, v.value, v.price, v.pos
from p, (values
  ${rows.join(",\n  ")}
) as v(label, value, price, pos)
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;
`;

  productCount++;
  itemCount += product.items.length;
}

const out = join(here, "..", "..", "supabase", "migrations", "20261130000200_ppob_catalog_seed.sql");
await writeFile(out, sql, "utf8");
console.log(`seed sql: ${out}`);
console.log(`products: ${productCount}, items: ${itemCount}`);
