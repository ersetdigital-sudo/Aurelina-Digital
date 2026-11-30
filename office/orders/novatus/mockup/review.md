# Mockup Review — Novatus

**Verdict: APPROVE**

## Yang dicek

- 5 halaman lengkap: home, beli, checkout, bayar, sukses.
- Hierarki jelas: hero → layanan → trust → cara bayar → testimoni → FAQ → CTA.
- CTA utama (“Mulai Bayar”, “Lanjut ke Ringkasan”, “Bayar”) konsisten.
- Mobile-first: grid 2 kolom di mobile, 4 kolom di desktop.
- Palet & font konsisten: cream/ink/lime/coral, Geist + Plus Jakarta Sans.
- Flow order nyambung: pilih layanan → nominal/tagihan → ringkasan → QRIS → sukses.
- Tidak ada lorem ipsum / placeholder image.
- Semua nominal tampil di awal.

## Catatan sebelum wire

- Harga di mockup (`SVC` di `assets/main.js`) berbeda dari `office/catalog.json`.
  Perlu konfirmasi: pakai harga mockup atau katalog.
- Domain final & email admin belum ada.
- Flow masih `localStorage`; tahap wire Supabase berikutnya.
- Gambar QRIS memakai QRIS shared (`public/img/qris_barcode_only.png`).

## Konversi

Hasil Next.js: `office/orders/novatus/next/` — 5 route, build sukses.
