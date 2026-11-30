# Convert Plan — Novatus (HTML → Next.js)

Source: `office/orders/novatus/mockup/` (Moda.app export).
Rule: jangan copy HTML mentah; petakan ke komponen + token.

## Page mapping

| Mockup | Next.js route | Komponen |
|---|---|---|
| `pages/index.html` | `/` | `HomeHero`, `QuickBuy`, `Ticker`, `ServiceGrid`, `WhyNovatus`, `Steps`, `Testimonials`, `Faq`, `CashbackCta` |
| `pages/beli/index.html` | `/beli` | `BuyForm`, `ServiceTabs`, `AmountGrid`, `BillCheck`, `OrderSummary` |
| `pages/checkout/index.html` | `/checkout` | `CheckoutSummary`, `QrisPanel` |
| `pages/bayar/index.html` | `/bayar` | `PaymentPanel`, `QrisInstruction` |
| `pages/sukses/index.html` | `/sukses` | `SuccessPanel`, `InvoiceDetails` |

## Shared components

- `SiteHeader` — logo Novatus, nav, CTA “Bayar Sekarang”.
- `SiteFooter` — brand, tagline, copyright.
- `Steps` — 4 langkah (Pilih Produk → Ringkasan → Pembayaran → Selesai).
- `Money` — format `Rp`.
- `ServiceIcon` — 10 ikon dari `main.js`.

## Data

- `lib/novatus-data.ts` — port `SVC`, `PAY`, `ICON` dari `mockup/assets/main.js`.
- Saat wiring: ganti sumber nominal/harga ke Supabase (`products` + `product_items`), harga mengikuti `office/catalog.json`.
- Flow sementara: `localStorage` (`bn_order`) seperti mockup, lalu ganti ke `/api/orders` + RPC Supabase pada tahap wire.

## Design tokens

Gunakan `theme.json`:
- Cream `#F6F4EE`, ink `#14140F`, lime `#C6F432`, coral `#FF5B37`.
- Display Geist, body Plus Jakarta Sans.
- Radius card 24, panel 32, hero 36.

## Supabase wiring (stage berikutnya)

- Brand slug: `novatus`.
- Tambah brand `novatus` + admin di Supabase.
- `create_order` / `get_order` shared RPC.
- QRIS dari `settings.qris_image_url`.
- Admin `/admin` reuse shared shell; brand name dari tabel `brands`.

## Acceptance

- 5 route render, responsive 375/768/1280.
- Flow: home → beli → checkout → bayar → sukses.
- Tidak ada link mati / placeholder image.
- `npx tsc --noEmit` + `npm run build`.
- Harga final sesuai katalog (atau konfirmasi klien).
