-- Add promo discount to create_order and a QRIS reconciliation index.

create unique index if not exists orders_brand_qris_ref_idx
  on public.orders (brand_id, qris_ref)
  where qris_ref is not null;

drop function if exists public.create_order(text, text, uuid, text, text, text);

create or replace function public.create_order(
  p_brand_slug text,
  p_product_slug text,
  p_item_id uuid,
  p_target text,
  p_target2 text default null,
  p_choice text default null,
  p_discount numeric default 0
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
  v_discount numeric(14, 2);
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
  v_discount := greatest(coalesce(p_discount, 0), 0);
  v_unique := 100 + floor(random() * 900)::int;
  v_total := greatest(v_amount + v_fee + v_unique - v_discount, 0);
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

grant execute on function public.create_order(text, text, uuid, text, text, text, numeric) to anon, authenticated;
