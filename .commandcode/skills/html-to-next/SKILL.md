---
name: html-to-next
description: Rules for converting an approved HTML mockup into the Next.js storefront using blocks and design tokens.
---

# HTML → Next.js

## Wajib
1. Ekstrak token: `--color-primary`, `--color-accent`, `--radius`, `--shadow`, `--font`, spacing.
2. Petakan tiap section ke block + variant. Jangan copy HTML mentah.
3. Simpan konfigurasi di `site.config.ts` (brand, tokens, section order).
4. Produk & harga dari `office/catalog.json` — bukan hardcode baru.
5. Admin + Supabase dari shared module; jangan duplikasi.

## Block library
- Hero (split / centered / full-image)
- Marquee (single / double)
- SearchBar
- ProductGrid (game / ppulsa / filter)
- Steps (3 / 4)
- Features (grid 2 / 4)
- FAQ (accordion)
- CTA
- Nav / Footer

## Checklist
- [ ] Tidak ada `innerHTML` dari mockup
- [ ] Semua warna via token
- [ ] Mobile-first, tidak ada overflow
- [ ] `npx tsc --noEmit` bersih
- [ ] `npm run build` sukses
- [ ] Flow order → invoice jalan

Jika elemen mockup tidak bisa dipetakan ke block, **tambah variant** di core, jangan hack per halaman.
