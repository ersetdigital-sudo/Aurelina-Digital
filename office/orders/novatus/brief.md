# Brief — Novatus

- Order: ORD-26
- Niche: Hybrid (PPOB + game)
- Domain: **novatus** (final domain belum ditentukan)
- Target: pengguna 18–40, mobile-first, pembayaran tagihan + top-up harian
- Revisi: 2x

## Arah Desain (dari mockup yang sudah ada)

Mockup sumber: `office/orders/novatus/mockup/` (index, beli, bayar, checkout, sukses).

- Archetype: **Bold editorial** — cream + ink, aksen lime & coral, tipografi besar
- Warna:
  - Cream: `#F6F4EE`
  - Ink: `#14140F`
  - Lime: `#C6F432`
  - Coral: `#FF5B37`
  - Line: `#E4E1D8`
  - Muted: `#6B6A63`
- Font:
  - Display: **Geist**
  - Body: **Plus Jakarta Sans**
- Radius: card 24px, panel besar 32–36px
- Gaya: border tipis, kartu putih/cream, blok warna besar, hard contrast, animasi marquee & float

## Struktur Halaman

1. **Home** — hero + quick buy, ticker, grid layanan, kenapa Novatus, cara bayar, testimoni, FAQ, CTA cashback, footer.
2. **Beli** — tab 10 layanan, form nomor/ID, cek tagihan, pilih nominal, ringkasan.
3. **Checkout** — ringkasan pesanan + QRIS.
4. **Bayar** — QRIS + instruksi pembayaran.
5. **Sukses** — status transaksi & invoice.

## Produk

Mockup memakai `SVC` (pulsa, data, pln, plnpasca, bpjs, pdam, ewallet, game, internet, tv). Saat convert:
- Pertahankan kategori & label mockup.
- Harga/nominal akhir **disamakan ke `office/catalog.json`** (atau konfirmasi kalau mockup yang dipakai).
- QRIS hanya metode pembayaran.

## Aset

- Mockup HTML lengkap: `office/orders/novatus/mockup/`
- Font: `office/orders/novatus/mockup/fonts/`
- QRIS: shared (statis)
- Logo: SVG inline di mockup (kotak ink + simbol lime)

## Pertanyaan terbuka

1. Domain final?
2. Email admin untuk Supabase Auth?
3. Harga mockup atau katalog yang dipakai? (default: katalog)
4. Nomor WA/CS untuk footer?
5. Apakah brand “Novatus” sudah final?

## Checklist siap convert

- [x] Mockup lengkap 5 halaman
- [x] Theme tokens
- [x] Struktur & copy
- [x] Aset font/logo
- [ ] Domain
- [ ] Admin email
- [ ] Konfirmasi harga
