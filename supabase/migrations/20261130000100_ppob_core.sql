-- PPOB / 25-web shared core schema
-- Project: xtvahlemufnamqlpblxu (25web@samaqu.id's Project)
-- Safe to re-run: tables IF NOT EXISTS, functions CREATE OR REPLACE,
-- policies dropped before re-created, seeds upserted.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- updated_at helper
-- ---------------------------------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- core tables
-- ---------------------------------------------------------------------------
create table if not exists public.brands (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  domain text,
  status text not null default 'active' check (status in ('active', 'inactive')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.brand_admins (
  user_id uuid not null references auth.users(id) on delete cascade,
  brand_id uuid not null references public.brands(id) on delete cascade,
  role text not null default 'admin' check (role in ('admin', 'super')),
  created_at timestamptz not null default now(),
  primary key (user_id, brand_id)
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  brand_id uuid not null references public.brands(id) on delete cascade,
  slug text not null,
  name text not null,
  publisher text,
  category text not null check (category in ('pulsa', 'game', 'streaming', 'ewallet', 'tagihan')),
  kind text not null check (kind in ('nominal', 'game', 'tagihan', 'voucher')),
  unit text not null default '',
  id_label text not null default 'ID',
  id2_label text,
  choice_label text,
  choices text[] not null default '{}',
  money boolean not null default false,
  txt boolean not null default false,
  image_url text,
  active boolean not null default true,
  sort int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (brand_id, slug)
);

create table if not exists public.product_items (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  label text not null default '',
  value numeric(14, 2),
  price numeric(14, 2) not null check (price >= 0),
  position int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (product_id, position)
);

create table if not exists public.settings (
  brand_id uuid primary key references public.brands(id) on delete cascade,
  qris_image_url text not null default '/img/qris_barcode_only.png',
  qris_note text not null default 'Scan QRIS, transfer sesuai total + kode unik, lalu admin verifikasi.',
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  invoice text not null unique,
  brand_id uuid not null references public.brands(id) on delete restrict,
  product_id uuid references public.products(id) on delete set null,
  product_slug text not null,
  product_name text not null,
  item_id uuid references public.product_items(id) on delete set null,
  item_label text not null,
  target text not null,
  target2 text,
  choice text,
  amount numeric(14, 2) not null check (amount >= 0),
  fee numeric(14, 2) not null default 0 check (fee >= 0),
  unique_code int not null default 0,
  total numeric(14, 2) not null check (total >= 0),
  status text not null default 'pending' check (status in ('pending', 'paid', 'failed', 'expired')),
  payment_method text not null default 'qris',
  qris_ref text,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  paid_at timestamptz
);

create table if not exists public.order_events (
  id bigint generated always as identity primary key,
  order_id uuid not null references public.orders(id) on delete cascade,
  status text not null,
  note text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- indexes
-- ---------------------------------------------------------------------------
create index if not exists brands_slug_idx on public.brands (slug);
create index if not exists products_brand_idx on public.products (brand_id, category, sort);
create index if not exists product_items_product_idx on public.product_items (product_id, position);
create index if not exists orders_brand_status_idx on public.orders (brand_id, status, created_at desc);
create index if not exists orders_invoice_idx on public.orders (invoice);
create index if not exists order_events_order_idx on public.order_events (order_id, created_at);

-- ---------------------------------------------------------------------------
-- updated_at triggers
-- ---------------------------------------------------------------------------
drop trigger if exists brands_touch on public.brands;
create trigger brands_touch before update on public.brands
  for each row execute function public.touch_updated_at();

drop trigger if exists products_touch on public.products;
create trigger products_touch before update on public.products
  for each row execute function public.touch_updated_at();

drop trigger if exists product_items_touch on public.product_items;
create trigger product_items_touch before update on public.product_items
  for each row execute function public.touch_updated_at();

drop trigger if exists settings_touch on public.settings;
create trigger settings_touch before update on public.settings
  for each row execute function public.touch_updated_at();

drop trigger if exists orders_touch on public.orders;
create trigger orders_touch before update on public.orders
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------------
-- role helpers
-- ---------------------------------------------------------------------------
create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.brand_admins
    where user_id = auth.uid() and role = 'super'
  );
$$;

create or replace function public.is_brand_admin(p_brand_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.is_super_admin() or exists (
    select 1
    from public.brand_admins
    where user_id = auth.uid()
      and brand_id = p_brand_id
      and role in ('admin', 'super')
  );
$$;

-- ---------------------------------------------------------------------------
-- RPC: create an order from the storefront (price comes from DB, not client)
-- ---------------------------------------------------------------------------
create or replace function public.create_order(
  p_brand_slug text,
  p_product_slug text,
  p_item_id uuid,
  p_target text,
  p_target2 text default null,
  p_choice text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_brand public.brands%rowtype;
  v_product public.products%rowtype;
  v_item public.product_items%rowtype;
  v_amount numeric(14, 2);
  v_fee numeric(14, 2);
  v_unique int;
  v_total numeric(14, 2);
  v_invoice text;
  v_order public.orders%rowtype;
begin
  if p_target is null or length(trim(p_target)) < 3 then
    raise exception 'target tidak valid';
  end if;

  select * into v_brand
  from public.brands
  where slug = p_brand_slug and status = 'active'
  limit 1;
  if not found then
    raise exception 'brand tidak ditemukan';
  end if;

  select * into v_product
  from public.products
  where brand_id = v_brand.id and slug = p_product_slug and active
  limit 1;
  if not found then
    raise exception 'produk tidak ditemukan';
  end if;

  select * into v_item
  from public.product_items
  where id = p_item_id and product_id = v_product.id and active
  limit 1;
  if not found then
    raise exception 'nominal tidak ditemukan';
  end if;

  v_amount := v_item.price;
  v_fee := round(v_amount * 0.007);
  v_unique := 100 + floor(random() * 900)::int;
  v_total := v_amount + v_fee + v_unique;
  v_invoice := 'INV-' || to_char(now(), 'YYMMDD') || '-' ||
    upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));

  insert into public.orders (
    invoice, brand_id, product_id, product_slug, product_name,
    item_id, item_label, target, target2, choice,
    amount, fee, unique_code, total, status, payment_method
  ) values (
    v_invoice, v_brand.id, v_product.id, v_product.slug, v_product.name,
    v_item.id, coalesce(nullif(v_item.label, ''), v_item.value::text),
    trim(p_target), nullif(trim(p_target2), ''), nullif(trim(p_choice), ''),
    v_amount, v_fee, v_unique, v_total, 'pending', 'qris'
  )
  returning * into v_order;

  insert into public.order_events (order_id, status, note)
  values (v_order.id, 'pending', 'Order dibuat');

  return jsonb_build_object(
    'order', to_jsonb(v_order),
    'brand', jsonb_build_object('slug', v_brand.slug, 'name', v_brand.name),
    'product', jsonb_build_object('slug', v_product.slug, 'name', v_product.name, 'unit', v_product.unit, 'id_label', v_product.id_label),
    'item', jsonb_build_object('id', v_item.id, 'label', v_item.label, 'value', v_item.value)
  );
end;
$$;

-- ---------------------------------------------------------------------------
-- RPC: read one order by invoice (for invoice / cek transaksi pages)
-- ---------------------------------------------------------------------------
create or replace function public.get_order(p_invoice text)
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select jsonb_build_object(
    'order', to_jsonb(o),
    'brand', jsonb_build_object('slug', b.slug, 'name', b.name),
    'product', jsonb_build_object('slug', p.slug, 'name', p.name, 'unit', p.unit, 'id_label', p.id_label),
    'item', jsonb_build_object('id', i.id, 'label', i.label, 'value', i.value),
    'settings', jsonb_build_object('qris_image_url', s.qris_image_url, 'qris_note', s.qris_note)
  )
  from public.orders o
  join public.brands b on b.id = o.brand_id
  left join public.products p on p.id = o.product_id
  left join public.product_items i on i.id = o.item_id
  left join public.settings s on s.brand_id = o.brand_id
  where o.invoice = p_invoice
  limit 1;
$$;

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------
alter table public.brands enable row level security;
alter table public.brand_admins enable row level security;
alter table public.products enable row level security;
alter table public.product_items enable row level security;
alter table public.settings enable row level security;
alter table public.orders enable row level security;
alter table public.order_events enable row level security;

-- brands
drop policy if exists brands_public_read on public.brands;
create policy brands_public_read on public.brands
  for select using (status = 'active' or public.is_brand_admin(id) or public.is_super_admin());

drop policy if exists brands_admin_update on public.brands;
create policy brands_admin_update on public.brands
  for update using (public.is_brand_admin(id) or public.is_super_admin())
  with check (public.is_brand_admin(id) or public.is_super_admin());

drop policy if exists brands_super_insert on public.brands;
create policy brands_super_insert on public.brands
  for insert with check (public.is_super_admin());

drop policy if exists brands_super_delete on public.brands;
create policy brands_super_delete on public.brands
  for delete using (public.is_super_admin());

-- brand_admins
drop policy if exists brand_admins_read on public.brand_admins;
create policy brand_admins_read on public.brand_admins
  for select using (user_id = auth.uid() or public.is_super_admin());

drop policy if exists brand_admins_super_write on public.brand_admins;
create policy brand_admins_super_write on public.brand_admins
  for all using (public.is_super_admin())
  with check (public.is_super_admin());

-- products
drop policy if exists products_public_read on public.products;
create policy products_public_read on public.products
  for select using (active or public.is_brand_admin(brand_id) or public.is_super_admin());

drop policy if exists products_admin_write on public.products;
create policy products_admin_write on public.products
  for all using (public.is_brand_admin(brand_id) or public.is_super_admin())
  with check (public.is_brand_admin(brand_id) or public.is_super_admin());

-- product_items
drop policy if exists product_items_public_read on public.product_items;
create policy product_items_public_read on public.product_items
  for select using (
    (active and exists (
      select 1 from public.products p where p.id = product_id and p.active
    ))
    or exists (
      select 1 from public.products p
      where p.id = product_id
        and (public.is_brand_admin(p.brand_id) or public.is_super_admin())
    )
  );

drop policy if exists product_items_admin_write on public.product_items;
create policy product_items_admin_write on public.product_items
  for all using (
    exists (
      select 1 from public.products p
      where p.id = product_id
        and (public.is_brand_admin(p.brand_id) or public.is_super_admin())
    )
  )
  with check (
    exists (
      select 1 from public.products p
      where p.id = product_id
        and (public.is_brand_admin(p.brand_id) or public.is_super_admin())
    )
  );

-- settings
drop policy if exists settings_public_read on public.settings;
create policy settings_public_read on public.settings
  for select using (true);

drop policy if exists settings_admin_write on public.settings;
create policy settings_admin_write on public.settings
  for all using (public.is_brand_admin(brand_id) or public.is_super_admin())
  with check (public.is_brand_admin(brand_id) or public.is_super_admin());

-- orders: no anon read/write; storefront uses create_order/get_order RPCs
drop policy if exists orders_admin_read on public.orders;
create policy orders_admin_read on public.orders
  for select using (public.is_brand_admin(brand_id) or public.is_super_admin());

drop policy if exists orders_admin_update on public.orders;
create policy orders_admin_update on public.orders
  for update using (public.is_brand_admin(brand_id) or public.is_super_admin())
  with check (public.is_brand_admin(brand_id) or public.is_super_admin());

-- order_events
drop policy if exists order_events_admin_read on public.order_events;
create policy order_events_admin_read on public.order_events
  for select using (
    exists (
      select 1 from public.orders o
      where o.id = order_id
        and (public.is_brand_admin(o.brand_id) or public.is_super_admin())
    )
  );

drop policy if exists order_events_admin_insert on public.order_events;
create policy order_events_admin_insert on public.order_events
  for insert with check (
    exists (
      select 1 from public.orders o
      where o.id = order_id
        and (public.is_brand_admin(o.brand_id) or public.is_super_admin())
    )
  );

-- ---------------------------------------------------------------------------
-- grants
-- ---------------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select on public.brands, public.products, public.product_items, public.settings to anon, authenticated;
grant select, insert, update, delete on public.brands, public.brand_admins, public.products, public.product_items, public.settings, public.orders, public.order_events to authenticated;
grant usage, select on all sequences in schema public to authenticated;
grant execute on function public.create_order(text, text, uuid, text, text, text) to anon, authenticated;
grant execute on function public.get_order(text) to anon, authenticated;

-- ---------------------------------------------------------------------------
-- seed: brand + settings
-- ---------------------------------------------------------------------------
insert into public.brands (slug, name, domain, status)
values ('aurelina-digital', 'Aurelina Digital', null, 'active')
on conflict (slug) do update
  set name = excluded.name, status = 'active';

insert into public.settings (brand_id, qris_image_url, qris_note)
select id, '/img/qris_barcode_only.png', 'Scan QRIS, transfer sesuai total + kode unik, lalu admin verifikasi.'
from public.brands
where slug = 'aurelina-digital'
on conflict (brand_id) do update
  set qris_image_url = excluded.qris_image_url,
      qris_note = excluded.qris_note;
