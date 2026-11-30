"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Tile from "@/components/Tile";
import { PRODUCTS, rp, type Tx } from "@/lib/data";

const F: [string, string][] = [
  ["Berapa lama proses top up?", "Rata-rata 5 detik setelah pembayaran terkonfirmasi. Pada jam sibuk maksimal 5 menit."],
  ["Metode pembayaran apa saja yang tersedia?", "Saat ini pembayaran melalui QRIS (bisa pakai semua e-wallet & m-banking)."],
  ["Saya salah input User ID, bagaimana?", "Transaksi yang sudah sukses ke ID yang salah tidak dapat dibatalkan. Segera hubungi CS dengan nomor invoice untuk dibantu pengecekan."],
  ["Pembayaran sudah, tapi item belum masuk?", "Cek status di halaman ini. Jika status sukses tetapi belum masuk dalam 15 menit, hubungi CS kami via WhatsApp."],
  ["Apakah ada promo?", "Gunakan kode AURELINA5 untuk diskon 5% (maks Rp10.000) di halaman checkout."],
  ["Apakah aman?", "Semua pembayaran diproses lewat payment gateway resmi berlisensi Bank Indonesia. Kami tidak pernah meminta password akun game kamu."],
];

export default function CekTransaksiClient() {
  const router = useRouter();
  const [inv, setInv] = useState("");
  const [msg, setMsg] = useState("");
  const [list, setList] = useState<Tx[]>([]);

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem("ad_tx") || "{}");
    setList(Object.values<Tx>(all).sort((a, b) => b.created - a.created));
  }, []);

  const check = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = inv.trim().toUpperCase();
    if (!v) return;
    setMsg("");

    const all = JSON.parse(localStorage.getItem("ad_tx") || "{}");
    if (all[v]) {
      router.push("/invoice?id=" + v);
      return;
    }

    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(v)}`, { cache: "no-store" });
      if (res.ok) {
        router.push("/invoice?id=" + v);
        return;
      }
    } catch {
      // Fall through to the not-found message.
    }

    setMsg("Invoice tidak ditemukan. Periksa kembali nomornya.");
  };

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <section className="card text-white" style={{ background: "#1b3fe0" }}>
        <h1 className="font-display font-extrabold text-3xl md:text-5xl">Cek status transaksi</h1>
        <p className="mt-2 text-white/90">Masukkan nomor invoice yang kamu terima setelah checkout.</p>
        <form id="f" className="mt-6 flex flex-col sm:flex-row gap-3" onSubmit={check}>
          <input id="inv" className="input text-[#140d2b]" placeholder="Contoh: AD123456789" value={inv} onChange={(e) => setInv(e.target.value)} />
          <button className="btn btn-primary text-[#140d2b]">Cek Sekarang</button>
        </form>
        <p id="msg" className="mt-3 font-semibold">
          {msg}
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display font-extrabold text-2xl">Riwayat di perangkat ini</h2>
        <div id="hist" className="mt-4 space-y-3">
          {list.length ? (
            list.map((t) => {
              const p = PRODUCTS.find((x) => x.s == t.s)!;
              return (
                <Link key={t.inv} href={`/invoice?id=${t.inv}`} className="card p-4 flex items-center gap-4">
                  <div className="w-12 shrink-0">
                    <Tile p={p} className="!text-base" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold truncate">
                      {p.n} · {t.item}
                    </div>
                    <div className="text-xs text-black/55">
                      #{t.inv} · {new Date(t.created).toLocaleDateString("id-ID")}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">{rp(t.total)}</div>
                    <div className={`text-xs font-bold ${t.status == "paid" ? "text-[#0a8f5a]" : "text-[#ff5a1f]"}`}>{t.status == "paid" ? "SUKSES" : t.status == "pending" ? "DI CEK" : "MENUNGGU"}</div>
                  </div>
                </Link>
              );
            })
          ) : (
            <div className="card p-6 text-center text-black/60">
              Belum ada transaksi.{" "}
              <Link href="/" className="underline font-semibold text-[#ff5a1f]">
                Mulai top up
              </Link>
            </div>
          )}
        </div>
      </section>

      <section id="faq" className="mt-14">
        <h2 className="font-display font-extrabold text-3xl md:text-4xl">Pertanyaan umum</h2>
        <div className="mt-6 space-y-3" id="faqs">
          {F.map((f) => (
            <details key={f[0]} className="card p-5">
              <summary className="font-bold flex justify-between gap-4">
                {f[0]}
                <span>＋</span>
              </summary>
              <p className="mt-3 text-black/70">{f[1]}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="kontak" className="mt-14 grid md:grid-cols-3 gap-5">
        <div className="card p-6 text-white" style={{ background: "#0a8f5a" }}>
          <div className="font-display font-extrabold text-xl">WhatsApp</div>
          <p className="text-sm mt-1 opacity-90">Respon cepat, 24 jam.</p>
          <a href="#" className="btn bg-white text-[#140d2b] mt-4 !py-2">
            Chat CS
          </a>
        </div>
        <div className="card p-6 text-white" style={{ background: "#1b3fe0" }}>
          <div className="font-display font-extrabold text-xl">Email</div>
          <p className="text-sm mt-1 opacity-90">support@aurelinadigital.com</p>
          <a href="mailto:support@aurelinadigital.com" className="btn bg-white text-[#140d2b] mt-4 !py-2">
            Kirim Email
          </a>
        </div>
        <div className="card p-6 text-white" style={{ background: "#ff5a1f" }}>
          <div className="font-display font-extrabold text-xl">Jam operasional</div>
          <p className="text-sm mt-1 opacity-90">Sistem otomatis 24/7. CS manusia 08.00–23.00 WIB.</p>
        </div>
      </section>
    </main>
  );
}