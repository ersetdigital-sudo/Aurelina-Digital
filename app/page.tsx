"use client";

import { useState } from "react";
import Link from "next/link";
import Tile from "@/components/Tile";
import { PRODUCTS, rp, type Product } from "@/lib/data";
import { BoltIcon, Bolt55Icon, Chat55Icon, Shield55Icon, SparkIcon, Tag55Icon, FlameIcon, GreenCheckIcon, GemIcon } from "@/components/icons";

const CATS: [string, string][] = [
  ["all", "Semua"],
  ["pulsa", "Pulsa & Data"],
  ["tagihan", "Tagihan & PLN"],
  ["ewallet", "E-Wallet"],
  ["streaming", "Streaming"],
];

function GameCard({ p }: { p: Product }) {
  return (
    <Link href={`/topup?p=${p.s}`} className="card !rounded-2xl !shadow-[3px_3px_0_#140d2b] p-2 block" data-n={p.n.toLowerCase()}>
      <div className="tile overflow-hidden" style={{ background: "#140d2b" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/img/games/${p.s}.webp`} alt="" loading="eager" decoding="async" width={320} height={320} className="gimg w-full h-full object-cover scale-[1.18] transition-transform duration-300" />
      </div>
      <div className="mt-2 font-bold text-sm leading-tight truncate">{p.n}</div>
      <div className="text-[11px] text-black/55 truncate">{p.pub}</div>
      <div className="text-xs mt-1 font-semibold text-[#ff5a1f]">Mulai {rp(Math.min(...p.items.map((i) => i[1])))}</div>
    </Link>
  );
}

function PpobCard({ p }: { p: Product }) {
  return (
    <Link href={`/topup?p=${p.s}`} className="card !rounded-2xl !shadow-[3px_3px_0_#140d2b] p-3 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 h-full" data-n={p.n.toLowerCase()}>
      <Tile p={p} className="w-10 sm:w-11 shrink-0 !rounded-xl" />
      <div className="min-w-0 w-full">
        <div className="font-bold text-[13px] sm:text-sm leading-tight line-clamp-2 sm:truncate">{p.n}</div>
        <div className="text-[11px] sm:text-xs text-black/55 truncate">{p.pub}</div>
        <div className="text-[11px] font-semibold text-[#ff5a1f] mt-0.5 whitespace-nowrap">Mulai {rp(Math.min(...p.items.map((i) => i[1])))}</div>
      </div>
    </Link>
  );
}

export default function Home() {
  const [q, setQ] = useState("");
  const [cur, setCur] = useState("all");

  const match = (p: Product) => p.n.toLowerCase().includes(q.toLowerCase());
  const games = PRODUCTS.filter((p) => p.cat == "game").filter(match);
  const ppob = PRODUCTS.filter((p) => p.cat != "game" && (cur == "all" || p.cat == cur)).filter(match);

  return (
    <>
      <section className="px-4 pt-5">
        <div className="max-w-6xl mx-auto relative rounded-[28px] border-2 border-[#140d2b] shadow-[6px_6px_0_#140d2b] bg-[#140d2b] text-white overflow-hidden">
          <div className="hidden md:block absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[#1b3fe0]"></div>
          <div className="hidden md:block absolute right-40 -bottom-16 w-40 h-40 rounded-full bg-[#ff5a1f]"></div>
          <div className="relative grid md:grid-cols-[1.15fr_1fr] gap-6 md:gap-8 items-center p-5 sm:p-10 md:p-12">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#c6f432]">
                <span className="w-2 h-2 rounded-full bg-[#c6f432] animate-pulse"></span>Server online · 24/7
              </div>
              <h1 className="font-extrabold text-[2rem] leading-[1.15] sm:text-5xl sm:leading-[1.1] md:text-[3.4rem] mt-4 tracking-[-0.01em]">
                Top up game<br />& bayar tagihan<br />
                <span className="inline-block bg-[#ff5a1f] text-white px-3 mt-2 rounded-xl border-2 border-white -rotate-1">5 detik beres.</span>
              </h1>
              <p className="mt-5 text-white/90 text-[15px] sm:text-[17px] leading-relaxed max-w-md">Diamond, UC, pulsa, token PLN, e-wallet sampai voucher streaming. Bayar praktis pakai QRIS.</p>
              <div className="mt-6 grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
                <a href="#game" className="btn btn-primary text-[#140d2b] justify-center !px-3 sm:!px-6 text-sm sm:text-base whitespace-nowrap">
                  Top Up Sekarang →
                </a>
                <a href="#ppob" className="btn bg-white text-[#140d2b] justify-center !px-3 sm:!px-6 text-sm sm:text-base whitespace-nowrap">
                  Bayar PPOB
                </a>
              </div>
              <div className="mt-6 grid grid-cols-3 sm:flex sm:gap-8 border-t border-white/15 pt-4 text-[11px] sm:text-xs text-white/60">
                <div>
                  <b className="block text-white font-display text-lg sm:text-xl">100+</b>game
                </div>
                <div>
                  <b className="block text-white font-display text-lg sm:text-xl">QRIS</b>semua e-wallet
                </div>
                <div>
                  <b className="block text-white font-display text-lg sm:text-xl">24/7</b>otomatis
                </div>
              </div>
            </div>
            <div className="relative px-6 sm:px-0">
              <div className="mx-auto w-[230px] sm:w-[270px] rotate-[3deg] bg-[#fff8ef] border-[3px] border-[#140d2b] rounded-[34px] p-2.5 shadow-[8px_8px_0_#1b3fe0]">
                <div className="bg-white border-2 border-[#140d2b] rounded-[26px] overflow-hidden text-[#140d2b]">
                  <div className="bg-[#1b3fe0] text-white px-4 pt-3 pb-4">
                    <div className="flex justify-between text-[10px] font-bold opacity-80">
                      <span>09:41</span>
                      <span>aurelina</span>
                    </div>
                    <div className="mt-3 text-[11px] opacity-80">Top up</div>
                    <div className="font-display font-extrabold text-lg leading-tight">Mobile Legends</div>
                  </div>
                  <div className="p-3 space-y-2">
                    <div className="text-[10px] font-bold text-black/50">PILIH NOMINAL</div>
                    <div className="grid grid-cols-2 gap-1.5 text-[11px] font-bold">
                      <div className="border-2 border-[#140d2b]/15 rounded-lg p-1.5">
                        86 <GemIcon />
                        <br />
                        <span className="text-[#ff5a1f]">Rp24.900</span>
                      </div>
                      <div className="border-2 border-[#140d2b] bg-[#c6f432] rounded-lg p-1.5">
                        706 <GemIcon />
                        <br />
                        <span>Rp189.000</span>
                      </div>
                      <div className="border-2 border-[#140d2b]/15 rounded-lg p-1.5">
                        172 <GemIcon />
                        <br />
                        <span className="text-[#ff5a1f]">Rp48.500</span>
                      </div>
                      <div className="border-2 border-[#140d2b]/15 rounded-lg p-1.5">
                        344 <GemIcon />
                        <br />
                        <span className="text-[#ff5a1f]">Rp95.000</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between border-2 border-[#140d2b]/15 rounded-lg px-2 py-1.5 text-[11px] font-bold">
                      <span>Bayar</span>
                      <span className="bg-[#140d2b] text-white rounded px-1.5">QRIS</span>
                    </div>
                    <div className="bg-[#ff5a1f] text-white text-center font-bold text-xs rounded-xl border-2 border-[#140d2b] py-2">Bayar Rp189.000</div>
                  </div>
                </div>
              </div>
              <div className="relative w-fit mx-auto mt-6 sm:mt-0 sm:mx-0 sm:absolute sm:left-0 sm:bottom-8 bg-white text-[#140d2b] border-2 border-[#140d2b] rounded-2xl shadow-[4px_4px_0_#ff5a1f] px-3 py-2 -rotate-3">
                <div className="text-[11px] font-semibold text-black/55">Baru saja</div>
                <div className="font-bold text-sm">
                  706 Diamonds masuk <GreenCheckIcon />
                </div>
              </div>
              <div className="absolute right-2 top-2 bg-[#c6f432] text-[#140d2b] border-2 border-[#140d2b] rounded-full px-3 py-1.5 rotate-6 font-display font-extrabold text-sm">PROMO s.d. 15%</div>
            </div>
          </div>
        </div>
      </section>

      <div className="relative mt-10 mb-4 h-[92px] overflow-hidden">
        <div className="absolute inset-x-[-5%] top-4 rotate-[-2deg] bg-[#140d2b] text-white border-y-2 border-[#140d2b] py-2.5 font-display font-extrabold text-sm sm:text-base overflow-hidden">
          <div className="marquee">
            {Array.from({ length: 2 }).map((_, k) => (
              <MarqueeRow key={k} items={["MOBILE LEGENDS", "FREE FIRE", "GENSHIN IMPACT", "PULSA & DATA", "TOKEN PLN", "DANA · OVO · GOPAY", "PUBG MOBILE", "VALORANT", "NETFLIX", "BPJS"]} spark="text-[#ff5a1f]" />
            ))}
          </div>
        </div>
        <div className="absolute inset-x-[-5%] top-12 rotate-[1.5deg] bg-[#c6f432] text-[#140d2b] border-y-2 border-[#140d2b] py-2.5 font-display font-extrabold text-sm sm:text-base overflow-hidden">
          <div className="marquee mq-rev">
            {Array.from({ length: 4 }).map((_, k) => (
              <MarqueeRow key={k} items={["OTOMATIS 24 JAM", "PEMBAYARAN AMAN", "HARGA BERSAHABAT", "CS RESPONSIF", "PROMO AURELINA5"]} spark="text-[#140d2b]" />
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4">
        <div className="mt-10">
          <input id="q" className="input text-lg" placeholder="Cari game atau layanan, contoh: Mobile Legends, Token PLN…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>

        <section id="game" className="mt-12">
          <div className="flex items-end justify-between">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl inline-flex items-center gap-2">
              Top Up Game <FlameIcon />
            </h2>
            <span className="text-sm font-semibold text-[#ff5a1f]">Terpopuler minggu ini</span>
          </div>
          <div id="games" className="mt-6 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-8 gap-3 md:gap-4">
            {games.map((p) => (
              <GameCard key={p.s} p={p} />
            ))}
          </div>
        </section>

        <section id="ppob" className="mt-16">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl">PPOB & Kebutuhan Digital</h2>
          <div id="chips" className="mt-5 flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button key={c[0]} className={`chip ${c[0] == cur ? "active" : ""}`} onClick={() => setCur(c[0])}>
                {c[1]}
              </button>
            ))}
          </div>
          <div id="ppobList" className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {ppob.map((p) => (
              <PpobCard key={p.s} p={p} />
            ))}
          </div>
        </section>

        <section className="mt-20">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-center">Cara top up, cuma 4 langkah</h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="card p-6">
              <div className="tile w-12 !text-xl" style={{ background: "#ff5a1f" }}>
                1
              </div>
              <h3 className="font-bold mt-4 text-lg">Pilih produk</h3>
              <p className="text-sm mt-1 text-black/60">Game, pulsa, token, atau tagihan.</p>
            </div>
            <div className="card p-6">
              <div className="tile w-12 !text-xl" style={{ background: "#ff5a1f" }}>
                2
              </div>
              <h3 className="font-bold mt-4 text-lg">Isi ID & nominal</h3>
              <p className="text-sm mt-1 text-black/60">Masukkan User ID atau nomor tujuan.</p>
            </div>
            <div className="card p-6">
              <div className="tile w-12 !text-xl" style={{ background: "#1b3fe0" }}>
                3
              </div>
              <h3 className="font-bold mt-4 text-lg">Bayar</h3>
              <p className="text-sm mt-1 text-black/60">QRIS, e-wallet, VA, atau retail.</p>
            </div>
            <div className="card p-6">
              <div className="tile w-12 !text-xl" style={{ background: "#0a8f5a" }}>
                4
              </div>
              <h3 className="font-bold mt-4 text-lg">Langsung masuk</h3>
              <p className="text-sm mt-1 text-black/60">Rata-rata 5 detik setelah bayar.</p>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl">Kenapa top up di Aurelina?</h2>
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="card !rounded-2xl !shadow-[3px_3px_0_#140d2b] p-4">
              <div className="tile w-10 !rounded-xl" style={{ background: "#ff5a1f" }}>
                <Bolt55Icon />
              </div>
              <h3 className="font-bold mt-3 text-sm sm:text-base">Proses 5 detik</h3>
              <p className="text-xs sm:text-sm mt-1 text-black/60">Sistem otomatis 24/7, item langsung masuk ke akun.</p>
            </div>
            <div className="card !rounded-2xl !shadow-[3px_3px_0_#140d2b] p-4">
              <div className="tile w-10 !rounded-xl" style={{ background: "#1b3fe0" }}>
                <Tag55Icon />
              </div>
              <h3 className="font-bold mt-3 text-sm sm:text-base">Harga bersahabat</h3>
              <p className="text-xs sm:text-sm mt-1 text-black/60">Harga langsung dari distributor, ada promo tiap minggu.</p>
            </div>
            <div className="card !rounded-2xl !shadow-[3px_3px_0_#140d2b] p-4">
              <div className="tile w-10 !rounded-xl" style={{ background: "#0a8f5a" }}>
                <Shield55Icon />
              </div>
              <h3 className="font-bold mt-3 text-sm sm:text-base">Pembayaran aman</h3>
              <p className="text-xs sm:text-sm mt-1 text-black/60">QRIS, e-wallet, dan VA resmi. Data kamu nggak disimpan.</p>
            </div>
            <div className="card !rounded-2xl !shadow-[3px_3px_0_#140d2b] p-4">
              <div className="tile w-10 !rounded-xl" style={{ background: "#e8b100" }}>
                <Chat55Icon />
              </div>
              <h3 className="font-bold mt-3 text-sm sm:text-base">CS siap bantu</h3>
              <p className="text-xs sm:text-sm mt-1 text-black/60">Ada kendala? Tim kami siap bantu lewat WhatsApp.</p>
            </div>
          </div>
        </section>

        <section id="faq" className="mt-16 grid lg:grid-cols-[1fr_2fr] gap-6">
          <div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl">Pertanyaan yang sering ditanya</h2>
            <p className="mt-2 text-sm text-black/60">Belum ketemu jawabannya? Chat CS kami kapan aja.</p>
          </div>
          <div className="space-y-2.5">
            {[
              ["Berapa lama proses top up?", "Biasanya 5 detik setelah pembayaran terkonfirmasi. Saat server game sibuk, maksimal 5 menit."],
              ["Metode pembayaran apa saja?", "Saat ini pembayaran melalui QRIS (semua e-wallet & m-banking)."],
              ["Salah input User ID, gimana?", "Pastikan ID dan Zone ID sudah benar sebelum bayar. Kalau terlanjur salah, hubungi CS dengan nomor invoice kamu."],
              ["Gimana cara cek status pesanan?", "Buka menu Cek Transaksi lalu masukkan nomor invoice."],
              ["Apakah ada kode promo?", "Ada! Pakai kode AURELINA5 untuk diskon 5% (maks Rp10.000)."],
            ].map((f) => (
              <details key={f[0]} className="card !rounded-2xl !shadow-[3px_3px_0_#140d2b] px-4 py-3 group">
                <summary className="font-bold text-sm sm:text-base cursor-pointer list-none flex justify-between gap-3">
                  {f[0]}
                  <span className="text-[#ff5a1f] group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-2 text-sm text-black/65">{f[1]}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

function MarqueeRow({ items, spark }: { items: string[]; spark: string }) {
  return (
    <>
      {items.flatMap((t, i) => [
        <span key={`t${i}`}>{t}</span>,
        <span key={`s${i}`} className={spark}>
          <SparkIcon />
        </span>,
      ])}
    </>
  );
}