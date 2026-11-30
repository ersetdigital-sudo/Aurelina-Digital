---
name: brief-template
description: Template and rules for writing a locked client brief in the AI Office. Use when starting a new web order.
---

# Brief Template

Create `office/orders/<slug>/brief.md`:

```md
# Brief — <Brand>

- Niche: PPOB / Game / Hybrid
- Domain:
- Target:
- Revisi: 2x

## Arah Desain
- Archetype:
- Warna: #hex, #hex
- Font:
- Referensi: url1, url2, url3

## Struktur (urutan section)
1. Hero
2. Beli cepat
3. Katalog game
4. Katalog PPOB
5. Cara order (4 langkah)
6. Fitur
7. FAQ
8. Footer

## Produk
Ambil dari `office/catalog.json`: <kategori yang dipakai>

## Aset
- Logo: (ada/belum)
- QRIS: (pakai QRIS bersama)
- Gambar game: (ada/belum)
- Copy: (ada/belum)

## Kontak
- WA:
- Email:

## Pertanyaan terbuka
- ...
```

Rules:
- Jangan mengarang data klien.
- Semua harga dari `office/catalog.json`.
- Brief dikunci sebelum masuk Moda.
