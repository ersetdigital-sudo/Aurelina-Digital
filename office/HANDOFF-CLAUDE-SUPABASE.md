# Handoff — Bima / Supabase wiring

## Status: DONE (30 Nov 2026)

- Project: `xtvahlemufnamqlpblxu` — “25web@samaqu.id's Project” (ap-southeast-1).
- Migrations (already applied):
  - `supabase/migrations/20261130000100_ppob_core.sql` — tables, RLS, RPCs, grants, brand + settings seed.
  - `supabase/migrations/20261130000200_ppob_catalog_seed.sql` — 18 products / 158 product_items from `office/catalog.json`.
  - `20261130000300_ppob_order_discount.sql` — promo discount + QRIS unique index.
  - `20261130000400_ppob_order_label.sql` — item label formatting.
- Tables: `brands`, `brand_admins`, `products`, `product_items`, `settings`, `orders`, `order_events`.
- Storage: public bucket `brand-assets`; QRIS upload from `/admin/pengaturan` (PNG/JPG/WebP, max 2MB), saved to `settings.qris_image_url`.
- RPC: `create_order(...)` (server-side price, fee 0.7%, unique code, discount) and `get_order(text)`.
- Admin: `admin@aurelinadigital.com` (brand domain, role super); backup `admin@aurelina.local`. Password given separately.
- App wiring: `lib/supabase/*`, `lib/queries.ts`, `app/api/orders`, `app/api/orders/[invoice]`, topup uses `getProducts()`, checkout creates order via API, invoice/cek-transaksi read by invoice, `/admin` pages.
- Env: `.env.local` has URL + anon key + brand slug; `.gitignore` added. Service role key is NOT stored in the repo.

Do not recreate the schema. If you need a change, add a new migration and apply it with `office/scripts/apply-supabase-sql.mjs`.

## Project

- Folder: `C:\Users\DELL\Downloads\aurelina-digital`
- Stack: Next.js 16, React 19, Tailwind 4, TypeScript.
- Business: top-up / PPOB / game storefronts. **1 web = 1 repo**; 25 client repos share **one Supabase project** and **one static QRIS**.
- Current repo is still a front-end demo:
  - no `app/admin/`,
  - no `lib/supabase/`,
  - product/order data is static in `lib/data.ts`,
  - QRIS image: `public/img/qris_barcode_only.png`.
- Dev server: `http://localhost:3001` (port 3000 is another project).

## Who does what

| Agent | Name | Responsibility |
|---|---|---|
| `html-to-next` | Bayu | Visual conversion only (blocks + theme tokens) |
| **`backend-integrator`** | **Bima** | **Next.js ↔ Supabase wiring (this task)** |
| `supabase-admin` | central/you | Schema, migrations, RLS, seed brand/admin |
| `deployer` | Arga | Env vars, GitHub, Vercel, auth redirect URL |
| `qa-reviewer` | Tiara | Build, responsive, admin flow, secret check |

Bima must **not** redesign the UI or author production migrations. If the schema
is missing, propose the required tables/columns to `supabase-admin`; only add a
migration file for review if asked.

## Goal

Create one reusable Supabase module (shared by all 25 repos) and use it to wire
this repo end-to-end:

1. Supabase client/server helpers.
2. Admin authentication + protected `/admin`.
3. Brand-scoped reads for products and orders.
4. Order creation + invoice read.
5. QRIS settings (static image + unique code + manual verification).
6. `.env.example` and a reuse guide for the other 24 repos.

## Deliverables

```
lib/supabase/client.ts       # browser client, anon key only
lib/supabase/server.ts       # server client, cookies/session
middleware.ts                # refresh session for /admin
lib/auth.ts                  # login/logout, role + brand checks
lib/queries.ts               # products, orders, settings, brand
app/admin/login/page.tsx     # Supabase Auth email/password
app/admin/(protected)/...    # dashboard, products, orders, QRIS settings
.env.example                 # env names only, no real secrets
```

Keep the existing storefront UI (`app/topup`, `app/checkout`, `app/invoice`,
`app/cek-transaksi`, `lib/data.ts`) working. Replace static data access with
server queries behind the same UI contract, and keep a fallback if env is absent.

## Data contract (proposal — confirm with supabase-admin)

- `brands` — `id`, `slug`, `name`, `domain`, `status`.
- `brand_admins` — `user_id`, `brand_id`, `role` (`admin` / `super`).
- `products` — `id`, `brand_id`, `category`, `name`, `kind`, `id_label`,
  `nominal`, `price`, `active`.
- `orders` — `id`, `brand_id`, `product_id`, `target`, `amount`, `unique_code`,
  `status` (`pending` / `paid` / `failed`), `qris_ref`, `created_at`.
- `settings` — `brand_id`, `qris_image_url`, `qris_note`, `updated_at`.
- RLS: every row is scoped by `brand_id`; `is_brand_admin(brand_id)` and
  `is_super_admin()`.

Catalog source of truth for product names/prices is still
`office/catalog.json`; seeding into `products` must not invent prices.

## Admin flow

- Login: Supabase Auth email/password.
- `/admin` protected by middleware + server-side role check.
- Admin can read/update only their brand's products, orders, QRIS settings.
- Order status: manual verification (`pending` → `paid` / `failed`).
- Shared QRIS: each order gets a unique code; admin reconciliation must not
  allow double-claiming the same transfer.

## Hard rules

- `SUPABASE_SERVICE_ROLE_KEY` is server-only. Never put it in the browser,
  client components, `NEXT_PUBLIC_*`, or a commit.
- Browser uses `NEXT_PUBLIC_SUPABASE_ANON_KEY` + RLS.
- No cross-brand reads. Test with a user from another brand.
- Do not change visual blocks/tokens; only data plumbing.
- Keep the module identical across the 25 repos; per-repo difference is env
  (`BRAND_SLUG`, `SITE_URL`) and theme/config only.

## Acceptance criteria

- `/admin/login` works; wrong-brand user cannot see another brand's orders.
- Product list comes from Supabase; create order writes a brand-scoped row;
  invoice reads it back.
- QRIS settings load and can be updated by the brand admin.
- `npx tsc --noEmit` and `npm run build` pass.
- No secret in client bundle; `.env.local` stays gitignored.
- A short `README`/section explains how to reuse the module for the other 24.

## Commands

```bash
# dev
npm run dev -- -p 3001        # or the existing dev server on 3001

# typecheck / build
npx tsc --noEmit
npm run build

# office status heartbeat
node office/scripts/state.mjs agent backend-integrator working --task "Wire Supabase" --progress 10
node office/scripts/state.mjs agent backend-integrator idle --progress 100
```

## Key paths

```
app/topup/ app/checkout/ app/invoice/ app/cek-transaksi/
lib/data.ts
public/img/qris_barcode_only.png
office/catalog.json
office/state.json
.commandcode/agents/backend-integrator.md   # Bima
office/HANDOFF-CLAUDE-SUPABASE.md           # this file
```
