-- Generated from office/catalog.json. Do not hand-edit prices.
-- Re-run: node office/scripts/gen-supabase-seed.mjs

with b as (select id from public.brands where slug = 'aurelina-digital'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
  values
    ((select id from b), 'pulsa', 'Pulsa All Operator', 'Telkomsel, XL, Indosat, Tri, Smartfren', 'pulsa', 'nominal', 'Pulsa', 'Nomor HP', null, null, array[]::text[], true, false, null, 0)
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
  ('', 5000, 7000, 0),
  ('', 10000, 12000, 1),
  ('', 15000, 16500, 2),
  ('', 20000, 21500, 3),
  ('', 25000, 26500, 4),
  ('', 30000, 31500, 5),
  ('', 35000, 37000, 6),
  ('', 40000, 41500, 7),
  ('', 50000, 51500, 8),
  ('', 75000, 77000, 9),
  ('', 100000, 101500, 10),
  ('', 150000, 152000, 11),
  ('', 200000, 202000, 12),
  ('', 300000, 302500, 13)
) as v(label, value, price, pos)
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;

with b as (select id from public.brands where slug = 'aurelina-digital'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
  values
    ((select id from b), 'paket-data', 'Paket Data', 'Semua operator', 'pulsa', 'nominal', 'Kuota', 'Nomor HP', null, null, array[]::text[], false, true, null, 1)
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
  ('1GB / 1 hari', null::numeric, 6000, 0),
  ('2GB / 1 hari', null::numeric, 9000, 1),
  ('3GB / 1 hari', null::numeric, 11000, 2),
  ('5GB / 1 hari', null::numeric, 15000, 3),
  ('10GB / 1 hari', null::numeric, 22000, 4),
  ('1GB / 7 hari', null::numeric, 10000, 5),
  ('2GB / 7 hari', null::numeric, 14000, 6),
  ('3GB / 7 hari', null::numeric, 18000, 7),
  ('5GB / 7 hari', null::numeric, 22000, 8),
  ('10GB / 7 hari', null::numeric, 38000, 9),
  ('1GB / 30 hari', null::numeric, 14000, 10),
  ('2GB / 30 hari', null::numeric, 19000, 11),
  ('3GB / 30 hari', null::numeric, 23000, 12),
  ('5GB / 30 hari', null::numeric, 30000, 13),
  ('10GB / 30 hari', null::numeric, 48000, 14),
  ('15GB / 30 hari', null::numeric, 62000, 15),
  ('20GB / 30 hari', null::numeric, 70000, 16),
  ('25GB / 30 hari', null::numeric, 80000, 17),
  ('30GB / 30 hari', null::numeric, 90000, 18),
  ('50GB / 30 hari', null::numeric, 120000, 19),
  ('75GB / 30 hari', null::numeric, 160000, 20),
  ('100GB / 30 hari', null::numeric, 200000, 21)
) as v(label, value, price, pos)
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;

with b as (select id from public.brands where slug = 'aurelina-digital'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
  values
    ((select id from b), 'token-pln', 'Token PLN', 'PLN Prabayar', 'tagihan', 'nominal', 'Token', 'No. Meter / ID Pelanggan', null, null, array[]::text[], true, false, null, 2)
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
  ('', 5000, 7500, 0),
  ('', 10000, 12500, 1),
  ('', 15000, 17500, 2),
  ('', 20000, 22500, 3),
  ('', 25000, 27500, 4),
  ('', 50000, 52500, 5),
  ('', 100000, 103000, 6),
  ('', 200000, 203000, 7),
  ('', 500000, 503500, 8),
  ('', 1000000, 1003500, 9)
) as v(label, value, price, pos)
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;

with b as (select id from public.brands where slug = 'aurelina-digital'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
  values
    ((select id from b), 'mobile-legends', 'Mobile Legends', 'Moonton', 'game', 'game', 'Diamonds', 'User ID', 'Zone ID', null, array[]::text[], false, false, '/img/games/mobile-legends.webp', 3)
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
  ('', 86, 19800, 0),
  ('', 172, 39500, 1),
  ('', 257, 58900, 2),
  ('', 344, 78500, 3),
  ('', 514, 114000, 4),
  ('', 706, 157000, 5),
  ('', 1412, 312000, 6),
  ('', 2195, 480000, 7),
  ('', 2909, 635000, 8),
  ('', 3532, 770000, 9)
) as v(label, value, price, pos)
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;

with b as (select id from public.brands where slug = 'aurelina-digital'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
  values
    ((select id from b), 'free-fire', 'Free Fire', 'Garena', 'game', 'game', 'Diamonds', 'Player ID', null, null, array[]::text[], false, false, '/img/games/free-fire.webp', 4)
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
  ('', 70, 9500, 0),
  ('', 140, 18900, 1),
  ('', 355, 47000, 2),
  ('', 720, 94000, 3),
  ('', 1450, 186000, 4),
  ('', 2180, 279000, 5),
  ('', 3640, 465000, 6),
  ('', 7290, 930000, 7)
) as v(label, value, price, pos)
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;

with b as (select id from public.brands where slug = 'aurelina-digital'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
  values
    ((select id from b), 'genshin-impact', 'Genshin Impact', 'HoYoverse', 'game', 'game', 'Genesis Crystals', 'UID', 'Server', null, array[]::text[], false, false, '/img/games/genshin-impact.webp', 5)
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
  ('', 60, 15900, 0),
  ('', 300, 75000, 1),
  ('', 330, 79000, 2),
  ('', 980, 225000, 3),
  ('', 1090, 249000, 4),
  ('', 1980, 430000, 5),
  ('', 2240, 479000, 6),
  ('', 3280, 690000, 7),
  ('', 3880, 799000, 8),
  ('', 6480, 1300000, 9),
  ('', 8080, 1599000, 10)
) as v(label, value, price, pos)
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;

with b as (select id from public.brands where slug = 'aurelina-digital'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
  values
    ((select id from b), 'pubg-mobile', 'PUBG Mobile', 'Tencent', 'game', 'game', 'UC', 'Player ID', null, null, array[]::text[], false, false, '/img/games/pubg-mobile.webp', 6)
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
  ('', 60, 14500, 0),
  ('', 325, 72000, 1),
  ('', 660, 143000, 2),
  ('', 1800, 355000, 3),
  ('', 3850, 710000, 4),
  ('', 8100, 1420000, 5),
  ('', 16200, 2750000, 6)
) as v(label, value, price, pos)
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;

with b as (select id from public.brands where slug = 'aurelina-digital'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
  values
    ((select id from b), 'valorant', 'Valorant', 'Riot Games', 'game', 'game', 'VP', 'Riot ID', null, null, array[]::text[], false, false, '/img/games/valorant.webp', 7)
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
  ('', 125, 15000, 0),
  ('', 420, 48000, 1),
  ('', 475, 55000, 2),
  ('', 1000, 110000, 3),
  ('', 2050, 220000, 4),
  ('', 3650, 385000, 5),
  ('', 5350, 550000, 6),
  ('', 11000, 1100000, 7)
) as v(label, value, price, pos)
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;

with b as (select id from public.brands where slug = 'aurelina-digital'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
  values
    ((select id from b), 'honkai-star-rail', 'Honkai: Star Rail', 'HoYoverse', 'game', 'game', 'Oneiric Shard', 'UID', 'Server', null, array[]::text[], false, false, '/img/games/honkai-star-rail.webp', 8)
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
  ('', 60, 15900, 0),
  ('', 300, 75000, 1),
  ('', 330, 79000, 2),
  ('', 980, 225000, 3),
  ('', 1090, 249000, 4),
  ('', 1980, 430000, 5),
  ('', 2240, 479000, 6),
  ('', 3280, 690000, 7),
  ('', 3880, 799000, 8),
  ('', 6480, 1300000, 9)
) as v(label, value, price, pos)
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;

with b as (select id from public.brands where slug = 'aurelina-digital'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
  values
    ((select id from b), 'roblox', 'Roblox', 'Roblox Corp', 'game', 'game', 'Robux', 'Username', null, null, array[]::text[], false, false, '/img/games/roblox.webp', 9)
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
  ('', 80, 15000, 0),
  ('', 400, 72000, 1),
  ('', 800, 145000, 2),
  ('', 1700, 290000, 3),
  ('', 4500, 750000, 4),
  ('', 10000, 1650000, 5)
) as v(label, value, price, pos)
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;

with b as (select id from public.brands where slug = 'aurelina-digital'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
  values
    ((select id from b), 'call-of-duty', 'Call of Duty Mobile', 'Activision', 'game', 'game', 'CP', 'Player ID', null, null, array[]::text[], false, false, '/img/games/call-of-duty.webp', 10)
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
  ('', 31, 5000, 0),
  ('', 63, 10000, 1),
  ('', 128, 20000, 2),
  ('', 321, 50000, 3),
  ('', 645, 100000, 4),
  ('', 1280, 190000, 5),
  ('', 3210, 470000, 6)
) as v(label, value, price, pos)
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;

with b as (select id from public.brands where slug = 'aurelina-digital'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
  values
    ((select id from b), 'ewallet', 'Uang Elektronik', 'DANA, OVO, GoPay, ShopeePay, e-Money, Brizzi, TapCash, Flazz', 'ewallet', 'nominal', 'Saldo', 'Nomor HP / Nomor Kartu', null, 'Pilih layanan', array['DANA', 'OVO', 'GoPay', 'ShopeePay', 'e-Money Mandiri', 'Brizzi BRI', 'TapCash BNI', 'Flazz BCA']::text[], true, false, null, 11)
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
  ('', 20000, 21500, 0),
  ('', 50000, 51500, 1),
  ('', 100000, 101500, 2),
  ('', 200000, 201500, 3),
  ('', 500000, 501500, 4)
) as v(label, value, price, pos)
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;

with b as (select id from public.brands where slug = 'aurelina-digital'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
  values
    ((select id from b), 'bpjs', 'BPJS Kesehatan', 'Iuran per kelas (1/2/3)', 'tagihan', 'tagihan', 'Tagihan', 'No. VA / Kartu Peserta', null, null, array[]::text[], false, true, null, 12)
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
  ('Kelas 1 · 1 bulan', null::numeric, 152500, 0),
  ('Kelas 1 · 3 bulan', null::numeric, 457500, 1),
  ('Kelas 2 · 1 bulan', null::numeric, 102500, 2),
  ('Kelas 2 · 3 bulan', null::numeric, 307500, 3),
  ('Kelas 3 · 1 bulan', null::numeric, 37500, 4),
  ('Kelas 3 · 3 bulan', null::numeric, 112500, 5)
) as v(label, value, price, pos)
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;

with b as (select id from public.brands where slug = 'aurelina-digital'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
  values
    ((select id from b), 'pdam', 'PDAM', 'Air bersih · semua wilayah', 'tagihan', 'tagihan', 'Tagihan', 'ID Pelanggan', null, 'Pilih wilayah PDAM', array['PDAM Jakarta', 'PDAM Bandung', 'PDAM Surabaya', 'PDAM Semarang', 'PDAM Yogyakarta', 'PDAM Medan', 'PDAM Palembang', 'PDAM Makassar', 'PDAM Denpasar', 'PDAM Malang']::text[], false, true, null, 13)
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
  ('Cek & bayar tagihan (estimasi)', null::numeric, 87500, 0)
) as v(label, value, price, pos)
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;

with b as (select id from public.brands where slug = 'aurelina-digital'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
  values
    ((select id from b), 'internet', 'Internet & TV', 'IndiHome, Telkom, First Media, Biznet, CBN', 'tagihan', 'tagihan', 'Tagihan', 'ID Pelanggan / No. Internet', null, 'Pilih penyedia', array['IndiHome', 'Telkom', 'First Media', 'Biznet Home', 'CBN', 'MyRepublic']::text[], false, true, null, 14)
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
  ('Cek & bayar tagihan (estimasi)', null::numeric, 345000, 0)
) as v(label, value, price, pos)
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;

with b as (select id from public.brands where slug = 'aurelina-digital'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
  values
    ((select id from b), 'netflix', 'Netflix', 'Voucher streaming', 'streaming', 'voucher', 'Voucher', 'Email penerima', null, null, array[]::text[], false, true, null, 15)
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
  ('Mobile 1 bulan', null::numeric, 54000, 0),
  ('Mobile 3 bulan', null::numeric, 155000, 1),
  ('Mobile 6 bulan', null::numeric, 305000, 2),
  ('Mobile 12 bulan', null::numeric, 600000, 3),
  ('Basic 1 bulan', null::numeric, 65000, 4),
  ('Basic 3 bulan', null::numeric, 188000, 5),
  ('Basic 6 bulan', null::numeric, 370000, 6),
  ('Basic 12 bulan', null::numeric, 725000, 7),
  ('Standard 1 bulan', null::numeric, 120000, 8),
  ('Standard 3 bulan', null::numeric, 348000, 9),
  ('Standard 6 bulan', null::numeric, 685000, 10),
  ('Standard 12 bulan', null::numeric, 1350000, 11),
  ('Premium 1 bulan', null::numeric, 186000, 12),
  ('Premium 3 bulan', null::numeric, 540000, 13),
  ('Premium 6 bulan', null::numeric, 1060000, 14),
  ('Premium 12 bulan', null::numeric, 2090000, 15)
) as v(label, value, price, pos)
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;

with b as (select id from public.brands where slug = 'aurelina-digital'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
  values
    ((select id from b), 'spotify', 'Spotify Premium', 'Voucher streaming', 'streaming', 'voucher', 'Voucher', 'Email penerima', null, null, array[]::text[], false, true, null, 16)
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
  ('Individual 1 bulan', null::numeric, 54990, 0),
  ('Individual 3 bulan', null::numeric, 160000, 1),
  ('Individual 6 bulan', null::numeric, 315000, 2),
  ('Individual 12 bulan', null::numeric, 620000, 3),
  ('Duo 1 bulan', null::numeric, 71990, 4),
  ('Duo 3 bulan', null::numeric, 210000, 5),
  ('Duo 6 bulan', null::numeric, 415000, 6),
  ('Duo 12 bulan', null::numeric, 820000, 7),
  ('Family 1 bulan', null::numeric, 86990, 8),
  ('Family 3 bulan', null::numeric, 255000, 9),
  ('Family 6 bulan', null::numeric, 505000, 10),
  ('Family 12 bulan', null::numeric, 1000000, 11)
) as v(label, value, price, pos)
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;

with b as (select id from public.brands where slug = 'aurelina-digital'),
p as (
  insert into public.products
    (brand_id, slug, name, publisher, category, kind, unit, id_label, id2_label, choice_label, choices, money, txt, image_url, sort)
  values
    ((select id from b), 'vidio', 'Vidio', 'Langganan streaming', 'streaming', 'voucher', 'Voucher', 'Email / No. HP Vidio', null, null, array[]::text[], false, true, null, 17)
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
  ('Platinum 30 hari', null::numeric, 50000, 0),
  ('Platinum Extra 30 hari', null::numeric, 63500, 1),
  ('Ultimate All Screen 30 hari', null::numeric, 193000, 2),
  ('Platinum 1 tahun', null::numeric, 322000, 3)
) as v(label, value, price, pos)
on conflict (product_id, position) do update set
  label = excluded.label,
  value = excluded.value,
  price = excluded.price,
  active = true;
