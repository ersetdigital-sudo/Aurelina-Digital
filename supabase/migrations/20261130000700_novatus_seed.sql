-- Novatus brand + catalog.
-- Copies the shared catalog into the Novatus brand, then adds the categories
-- the Novatus mockup needs (PLN pascabayar, TV kabel, generic game voucher).

insert into public.brands (slug, name, domain, status, primary_color, tagline)
values ('novatus', 'Novatus', 'novatus.vercel.app', 'active', '#C6F432', 'Bayar tagihan & isi ulang, lebih hemat')
on conflict (slug) do update
  set name = excluded.name,
      domain = excluded.domain,
      status = 'active',
      primary_color = excluded.primary_color,
      tagline = excluded.tagline;

insert into public.settings (brand_id, qris_image_url, qris_note)
select id, '/img/qris_barcode_only.png', 'Scan QRIS, transfer sesuai total + kode unik, lalu admin verifikasi.'
from public.brands
where slug = 'novatus'
on conflict (brand_id) do update
  set qris_image_url = excluded.qris_image_url,
      qris_note = excluded.qris_note;

with src as (select id from public.brands where slug = 'aurelina-digital'),
dst as (select id from public.brands where slug = 'novatus')
insert into public.products
  (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
select dst.id, p.slug, p.name, p.publisher, p.category, p.kind, p.unit, p.id_label, p.id2_label,
       p.choice_label, p.choices, p.money, p.txt, p.image_url, p.sort
from public.products p, src, dst
where p.brand_id = src.id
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
  active = true;

with src as (select id from public.brands where slug = 'aurelina-digital'),
dst as (select id from public.brands where slug = 'novatus')
insert into public.product_items (product_id, label, value, price, position, active)
select np.id, i.label, i.value, i.price, i.position, true
from public.product_items i
join public.products op on op.id = i.product_id
join public.products np on np.slug = op.slug
join src on src.id = op.brand_id
join dst on dst.id = np.brand_id
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;

-- PLN pascabayar
with b as (select id from public.brands where slug = 'novatus'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, txt, sort)
  values
    ((select id from b), 'plnpasca', 'Tagihan PLN', 'PLN Pascabayar', 'tagihan', 'tagihan', 'Tagihan', 'ID Pelanggan', true, 20)
  on conflict (brand_id, slug) do update set name = excluded.name, active = true
  returning id
)
insert into public.product_items (product_id, label, value, price, position)
select p.id, 'Tagihan November 2026', null::numeric, 487350, 0 from p
on conflict (product_id, position) do update set label = excluded.label, price = excluded.price, active = true;

-- TV kabel
with b as (select id from public.brands where slug = 'novatus'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, txt, sort)
  values
    ((select id from b), 'tv', 'TV Kabel', 'Transvision / K-Vision', 'tagihan', 'tagihan', 'Tagihan', 'Nomor Pelanggan', true, 21)
  on conflict (brand_id, slug) do update set name = excluded.name, active = true
  returning id
)
insert into public.product_items (product_id, label, value, price, position)
select p.id, 'Tagihan Desember 2026', null::numeric, 189000, 0 from p
on conflict (product_id, position) do update set label = excluded.label, price = excluded.price, active = true;

-- Generic game voucher (mockup-style)
with b as (select id from public.brands where slug = 'novatus'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, choice_label, choices, money, txt, sort)
  values
    ((select id from b), 'game', 'Voucher Game', 'Mobile Legends, Free Fire, PUBG, Genshin', 'game', 'game', 'Item',
     'User ID (Zone ID)', 'Pilih game',
     array['Mobile Legends','Free Fire','PUBG Mobile','Genshin Impact']::text[], false, false, 22)
  on conflict (brand_id, slug) do update set name = excluded.name, choices = excluded.choices, active = true
  returning id
)
insert into public.product_items (product_id, label, value, price, position)
select p.id, v.label, null::numeric, v.price, v.pos
from p, (values
  ('86 Diamonds', 22000, 0),
  ('172 Diamonds', 44000, 1),
  ('257 Diamonds', 65000, 2),
  ('514 Diamonds', 129000, 3),
  ('Weekly Pass', 28500, 4),
  ('Starlight', 149000, 5)
) as v(label, price, pos)
on conflict (product_id, position) do update set label = excluded.label, price = excluded.price, active = true;
