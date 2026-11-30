# Moda Prompt — TopUpin

Format: Website (mobile-first)

Tujuan: Website top up game & PPOB yang cepat, harga jelas di awal, dan pembayaran QRIS yang mudah dipercaya.

Audiens: Gamers 16–34 tahun dan pengguna kebutuhan digital harian (pulsa, paket data, token PLN, e-wallet, tagihan).

Gaya: **Bold gradient** — background off-white `#FAF7FF`, ink `#1B1B3A`, primary violet `#7C3AED`, accent cyan `#22D3EE`, highlight amber `#FBBF24`. Font display **Bricolage Grotesque** (headline besar, extrabold), body **Plus Jakarta Sans**. Radius card 24px, pill 999px, input 14px. Shadow lembut `0 24px 60px -30px rgba(27,27,58,.35)`. Gradient vivid tapi tidak norak; kartu kaca/rounded besar.

Section (urutan):
1. Hero — headline besar, subheadline, CTA “Top Up Game” + “Bayar Tagihan”, trust strip (QRIS, 24 jam, harga jelas).
2. Beli cepat — search produk + shortcut kategori (Pulsa, Paket Data, Token PLN, Game, E-Wallet, Tagihan, Streaming).
3. Katalog game — grid kartu app-icon style: Mobile Legends, Free Fire, Genshin Impact, PUBG Mobile, Valorant, Honkai: Star Rail, Roblox, Call of Duty Mobile. Tiap kartu: nama, “Mulai Rp…”, CTA.
4. Katalog PPOB — pulsa, paket data, token PLN, uang elektronik, BPJS, PDAM, internet & TV.
5. Cara order — 4 langkah: pilih produk → isi ID/tujuan → bayar QRIS → invoice & cek transaksi.
6. Fitur — harga dari katalog, QRIS semua e-wallet/m-banking, proses 24 jam, cek transaksi by invoice.
7. FAQ — 5–6 pertanyaan (proses, salah ID, pembayaran dicek admin, promo, keamanan).
8. Footer — brand, layanan, bantuan, kontak, legal.

Copy utama:
- Headline: “Top up game & bayar tagihan, satu tempat.”
- Subheadline: “Harga jelas di awal, bayar QRIS, proses cepat 24 jam.”
- CTA utama: “Top up sekarang”
- CTA sekunder: “Cek tagihan”
- Microcopy QRIS: “Transfer sesuai total + kode unik. Admin verifikasi maksimal 15 menit.”

Data: tampilkan nominal & harga persis dari `office/catalog.json` — kategori `pulsa`, `paket-data`, `token-pln`, 8 game, `ewallet`, `bpjs`, `pdam`, `internet`, `netflix`, `spotify`, `vidio`. Jangan mengarang harga.

Constraint:
- Responsive 375 / 768 / 1280, mobile-first.
- Kontras AA, CTA jelas, focus state terlihat.
- Tanpa lorem ipsum, tanpa placeholder image, tanpa gambar game beresolusi rendah.
- Jangan klaim “resmi”, “official partner”, atau afiliasi merek game.
- Gunakan app-icon style untuk game, bukan screenshot in-game.
- Nominal & harga harus mudah dipindai (grid, bukan tabel panjang).

## Alasan archetype (5 baris)

1. **Bold gradient** membedakan TopUpin dari Aurelina yang neo-brutalist.
2. Violet + cyan + amber terasa gaming tapi tetap cukup trust untuk PPOB.
3. Bricolage Grotesque memberi headline besar yang berani; Plus Jakarta Sans menjaga body tetap bersih.
4. Urutan section menyeimbangkan game (impulse) dan PPOB (kebutuhan harian).
5. Kartu rounded besar + soft shadow membuat katalog nominal cepat dipindai di mobile.
