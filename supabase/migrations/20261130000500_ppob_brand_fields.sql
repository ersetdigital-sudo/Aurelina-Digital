-- Brand identity for the per-web admin login/dashboard.
alter table public.brands add column if not exists logo_url text;
alter table public.brands add column if not exists primary_color text not null default '#ff5a1f';
alter table public.brands add column if not exists tagline text;

update public.brands
set domain = coalesce(domain, 'aurelinadigital.com'),
    primary_color = coalesce(nullif(primary_color, ''), '#ff5a1f'),
    tagline = coalesce(tagline, 'Top up game & PPOB, cepat dan otomatis 24 jam')
where slug = 'aurelina-digital';
