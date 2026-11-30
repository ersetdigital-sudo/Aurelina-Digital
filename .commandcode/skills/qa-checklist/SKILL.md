---
name: qa-checklist
description: Quality gate checklist before a client site is deployed. Use before marking an order as deploy/done.
---

# QA Checklist

## Build
- [ ] `npx tsc --noEmit` bersih
- [ ] `npm run build` sukses
- [ ] Tidak ada warning fatal

## Storefront
- [ ] Home, top-up, checkout, invoice, cek-transaksi terbuka
- [ ] Gambar teroptimasi (webp), tidak ada broken image
- [ ] Nominal & harga sama dengan `office/catalog.json`
- [ ] Operator/ID game sesuai format asli

## Admin
- [ ] Login jalan, non-admin ditolak
- [ ] Produk CRUD, pesanan, QRIS, pengaturan
- [ ] QRIS tampil benar

## Responsif
- [ ] 375px, 768px, 1280px tanpa overflow
- [ ] Tap target ≥ 44px
- [ ] Kontras teks AA

## Keamanan
- [ ] `.env.local` tidak ke-commit
- [ ] Service role key tidak di client
- [ ] RLS aktif (shared Supabase)

## Hasil
Tulis verdict **PASS/FAIL** + daftar perbaikan prioritas. Jangan PASS kalau build gagal.
