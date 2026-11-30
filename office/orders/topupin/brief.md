# Brief — TopUpin

- Order: ORD-03
- Niche: Hybrid (game + PPOB)
- Domain: **belum ditentukan** (pertanyaan)
- Target: 16–34 tahun, mobile-first, gamers + kebutuhan digital harian
- Revisi: 2x

## Arah Desain (usulan, belum dikunci klien)

- Archetype: **Bold gradient**
- Warna:
  - Background: `#FAF7FF`
  - Ink: `#1B1B3A`
  - Primary: `#7C3AED` (violet)
  - Accent: `#22D3EE` (cyan)
  - Highlight: `#FBBF24` (amber)
- Font:
  - Display: **Bricolage Grotesque**
  - Body: **Plus Jakarta Sans**
- Radius: card `24px`, pill `999px`, input `14px`
- Shadow: `0 24px 60px -30px rgba(27,27,58,.35)`
- Referensi gaya (bukan aset): codashop.com, unipin.com, tokopedia.com/top-up

## Struktur (urutan section)

1. Hero — headline + CTA ganda (Top Up Game / Bayar Tagihan)
2. Beli cepat — pencarian produk + shortcut kategori
3. Katalog game — grid app-icon style (8 game dari katalog)
4. Katalog PPOB — pulsa, paket data, token PLN, e-wallet, tagihan, streaming
5. Cara order — 4 langkah (pilih produk → isi ID → bayar QRIS → invoice)
6. Fitur — harga jelas, QRIS, proses 24 jam, cek transaksi
7. FAQ
8. Footer — kontak, kebijakan, legal

## Produk

Ambil dari `office/catalog.json`:

- `pulsa` (14 nominal), `paket-data` (22), `token-pln` (10)
- Game: `mobile-legends`, `free-fire`, `genshin-impact`, `pubg-mobile`, `valorant`, `honkai-star-rail`, `roblox`, `call-of-duty`
- `ewallet` (DANA/OVO/GoPay/ShopeePay/e-Money/Brizzi/TapCash/Flazz)
- `bpjs`, `pdam`, `internet`
- Streaming: `netflix`, `spotify`, `vidio`

Harga & nominal **wajib** dari `office/catalog.json`; jangan ngarang.

## Aset

- Logo: **belum ada** (pertanyaan)
- QRIS: pakai QRIS bersama (statis, verifikasi manual)
- Gambar game: gunakan artwork yang sudah ada di `public/img/games/` dengan gaya app-icon; jangan klaim “resmi”
- Copy: draft headline disiapkan di `moda-prompt.md`
- Foto/ilustrasi tambahan: **belum ada**

## Kontak

- WA: **belum ada** (pertanyaan)
- Email: **belum ada** (pertanyaan)
- Admin email untuk Supabase Auth: **belum ada** (pertanyaan)

## Pertanyaan terbuka

1. Domain final apa?
2. Logo/wordmark sudah ada?
3. Nomor WA CS dan email admin?
4. Email admin untuk login `/admin`?
5. Apakah artwork game yang ada boleh dipakai, atau harus app-icon safe?
6. Konfirmasi QRIS shared untuk semua web?
7. Ada legal entity / alamat untuk footer?

## Checklist siap Moda

- [x] Niche
- [x] Archetype + palet + font
- [x] Urutan section
- [x] Katalog produk
- [x] Draft copy
- [ ] Domain
- [ ] Logo
- [ ] Kontak
- [ ] Admin email

**Status:** Brief v1 — arah desain siap; data klien yang belum ada ditandai pertanyaan. Mockup Moda boleh jalan dengan asumsi ini, tapi convert/deploy menunggu jawaban di atas.
