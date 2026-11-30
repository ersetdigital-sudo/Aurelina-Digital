---
name: moda-website-prompt
description: Write a ready-to-paste Moda.app website prompt per client, with a distinct archetype so every site looks different.
---

# Moda Website Prompt

## Archetypes (pilih 1 per klien, jangan sama)
1. **Neo-brutalist** — border tebal, hard shadow, warna kontras (hitam/lime/orange).
2. **Dark gaming neon** — dark navy, glow, gradient, kartu kaca.
3. **Clean editorial** — putih, banyak ruang, tipografi besar, garis tipis.
4. **Bold gradient** — gradient vivid, blob, kartu rounded besar.
5. **Retro arcade** — pixel/8-bit vibe, warna punchy, grid.
6. **Corporate minimal** — biru/netral, rapi, trust badges.
7. **Playful pop** — warna pastel cerah, bentuk blob, ilustrasi.
8. **Glass/Neo-fintech** — glassmorphism, blur, gradient halus.

## Struktur prompt Moda
```
Format: Website (mobile-first)
Tujuan: <...>
Audiens: <...>
Gaya: <archetype>, palet #hex/#hex, font <...>, radius <...>, shadow <...>
Section (urutan): Hero → Beli cepat → Katalog game → Katalog PPOB →
Cara order 4 langkah → Fitur → FAQ → Footer
Copy: headline "...", sub "...", CTA "..."
Data: tampilkan nominal & harga dari katalog (kategori: ...)
Constraint: responsive 375/768/1280, kontras AA, CTA jelas, tanpa lorem,
tanpa placeholder image, tanpa klaim "resmi" merek game.
```

Rules:
- Simpan sebagai `office/orders/<slug>/moda-prompt.md`.
- Sertakan 5 baris alasan pemilihan archetype.
- Jangan pakai aset berhak cipta seolah milik sendiri.
