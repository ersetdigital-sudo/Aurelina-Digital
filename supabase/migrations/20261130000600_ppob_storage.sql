-- Public brand assets (QRIS/logo). Uploads are restricted to brand admins
-- by folder name: <brand_id>/<file>.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'brand-assets',
  'brand-assets',
  true,
  2097152,
  array['image/png', 'image/jpeg', 'image/webp']
)
on conflict (id) do update
  set public = true,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists brand_assets_public_read on storage.objects;
create policy brand_assets_public_read on storage.objects
  for select using (bucket_id = 'brand-assets');

drop policy if exists brand_assets_admin_insert on storage.objects;
create policy brand_assets_admin_insert on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'brand-assets'
    and (storage.foldername(name))[1] ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    and public.is_brand_admin(((storage.foldername(name))[1])::uuid)
  );

drop policy if exists brand_assets_admin_update on storage.objects;
create policy brand_assets_admin_update on storage.objects
  for update to authenticated
  using (
    bucket_id = 'brand-assets'
    and (storage.foldername(name))[1] ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    and public.is_brand_admin(((storage.foldername(name))[1])::uuid)
  )
  with check (
    bucket_id = 'brand-assets'
    and (storage.foldername(name))[1] ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    and public.is_brand_admin(((storage.foldername(name))[1])::uuid)
  );

drop policy if exists brand_assets_admin_delete on storage.objects;
create policy brand_assets_admin_delete on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'brand-assets'
    and (storage.foldername(name))[1] ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    and public.is_brand_admin(((storage.foldername(name))[1])::uuid)
  );
