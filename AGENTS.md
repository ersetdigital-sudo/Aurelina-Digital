# AI Office — Studio PPOB & Game Storefront

Kantor AI untuk memproduksi web top-up/PPOB/game per klien: **1 web = 1 repo**, admin per web, **Supabase bersama**, **QRIS sama**, katalog nominal dari satu sumber.

Dashboard visual: `/office` (baca `office/state.json`). Update state pakai `node office/scripts/state.mjs …`.

## Pipeline (urutan wajib)

```
brief → prompt (Moda.app) → mockup → convert (Next.js) → wire (Supabase) → qa → deploy → done
```

Tidak boleh lompat tahap. Setiap perpindahan tahap wajib update state + activity.

## Peran

| Agent | Nama | Tugas | Output |
|---|---|---|---|
| `coordinator` | **Raka** | Susun urutan, panggil subagent, jaga gate | state + keputusan |
| `intake-brief` | **Nadia** | Ubah orderan mentah jadi brief terkunci, tandai info kurang | `office/orders/<slug>/brief.md` |
| `moda-prompt` | **Mira** | Tulis prompt siap-tempel untuk Moda.app (pilih archetype + urutan section) | `office/orders/<slug>/moda-prompt.md` |
| `mockup-reviewer` | **Dimas** | Review mockup: responsive, hierarki, CTA, konsistensi | catatan approve/revisi |
| `html-to-next` | **Bayu** | Konversi mockup ke Next.js lewat blocks + theme tokens (bukan copy mentah) | repo Next.js |
| `backend-integrator` | **Bima** | Sambung Next.js ke Supabase via shared module: auth admin, query produk/order, QRIS, brand scoping | shared Supabase module |
| `catalog-data` | **Sari** | Sinkron produk/nominal/harga dari `office/catalog.json` | data server |
| `qa-reviewer` | **Tiara** | `tsc`, `build`, mobile, flow order → invoice → admin | laporan QA |
| `deployer` | **Arga** | Supabase env → GitHub → Vercel → domain | URL live |

Koordinator **Raka** (sesi utama) yang menyusun urutan, memanggil subagent, dan jaga gate.

Pembagian Supabase: **Bima** wiring Next.js ↔ shared module; schema/RLS/migration tetap di pusat (`supabase-admin`); **Arga** hanya env + deploy.

## State & dashboard

```bash
node office/scripts/seed.mjs                          # reset contoh 25 order
node office/scripts/state.mjs agent <id> <status> --task "..." --progress 60
node office/scripts/state.mjs order <id> <stage> --progress 66 --note "..."
node office/scripts/state.mjs activity "pesan" --agent <id>
```

Pesan dari dashboard `/office` (kolom chat): awal tiap tugas jalankan `node office/scripts/state.mjs inbox`, kerjakan isinya, balas dengan `state.mjs activity "..." --agent <id>`.
Minta persetujuan user: `node office/scripts/state.mjs ask <agent-id> "aksi"`, lalu cek `approvals` di `office/state.json` (status `allowed` / `denied`).

Status agent: `working | idle | blocked | done`.
Stage order: `brief | prompt | mockup | convert | wire | qa | deploy | done`.

## Supabase backend (live)

Project: `xtvahlemufnamqlpblxu` — “25web@samaqu.id's Project”.

- Migrations: `supabase/migrations/*.sql`; apply with `node office/scripts/apply-supabase-sql.mjs <file> xtvahlemufnamqlpblxu`.
- Tables: `brands`, `brand_admins`, `products`, `product_items`, `settings`, `orders`, `order_events`.
- Storage: bucket `brand-assets` (public read, upload hanya admin brand, maks 2MB); QRIS URL disimpan di `settings.qris_image_url`.
- RPC: `create_order(...)` (harga dari DB, fee 0.7%, kode unik, diskon) dan `get_order(text)`.
- Admin: `/admin` (Supabase Auth). Super admin brand: `admin@aurelinadigital.com` (backup: `admin@aurelina.local`).
- Env: `.env.local` hanya berisi URL + anon key + `BRAND_SLUG`; service role key tidak pernah disimpan di repo.

## Aturan keras

1. **Jangan copy HTML mockup mentah** ke Next.js. Petakan ke blocks + design tokens.
2. **Nominal & harga hanya dari `office/catalog.json`** — jangan ngarang.
3. **Jangan commit secret** (`.env.local`, service role key, token).
4. **Admin & backend shared** — jangan bikin ulang per repo.
5. **QRIS sama** untuk semua web; verifikasi manual + kode unik.
6. **1 web = 1 repo**, storefront boleh beda, core tetap.
7. Mockup = spec visual, bukan kode final.

## Definition of Done

- Brief lengkap & disetujui.
- Mockup approved.
- Next.js: `tsc` bersih, `build` sukses, responsive, flow order jalan.
- Admin: login, produk, pesanan, QRIS, pengaturan jalan.
- Deploy live + domain + redirect URL Supabase.
- Handover kredensial admin & dokumentasi.
- State order → `done`.
