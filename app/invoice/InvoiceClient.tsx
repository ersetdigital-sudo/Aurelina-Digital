"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PRODUCTS, rp, type Tx } from "@/lib/data";
import { CheckIcon, PartyIcon } from "@/components/icons";

export default function InvoiceClient({ id, qris }: { id: string; qris: string }) {
  const [loaded, setLoaded] = useState(false);
  const [tx, setTx] = useState<Tx | null>(null);
  const [copied, setCopied] = useState(false);
  const [simText, setSimText] = useState("Saya sudah bayar");
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    let alive = true;
    let timer: ReturnType<typeof setTimeout>;
    const read = () => JSON.parse(localStorage.getItem("ad_tx") || "{}");
    const load = async () => {
      const cached: Tx | undefined = read()[id];
      if (cached && alive) {
        setTx(cached);
        setLoaded(true);
      }

      let next = cached;
      try {
        const res = await fetch(`/api/orders/${encodeURIComponent(id)}`, { cache: "no-store" });
        if (res.ok) {
          const server = (await res.json()) as Tx;
          const saved = read();
          const local: Tx | undefined = saved[server.inv];
          // The admin's verdict comes from the server; while it is still unpaid, keep the buyer's own confirmation.
          next = local ? { ...local, status: server.status === "pending" && local.status === "confirmed" ? "confirmed" : server.status } : server;
          saved[server.inv] = next;
          localStorage.setItem("ad_tx", JSON.stringify(saved));
        }
      } catch {
        // Offline / Supabase not configured: keep what this device has.
      }

      if (!alive) return;
      setTx(next ?? null);
      setLoaded(true);
      if (next && !["paid", "failed", "expired"].includes(next.status ?? "")) timer = setTimeout(load, 15000);
    };
    load();
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [id]);

  const paid = tx?.status == "paid";
  // Database "pending" means unpaid, so the buyer's own confirmation needs a separate marker.
  const pending = tx?.status == "confirmed";
  const closed = tx?.status == "failed" || tx?.status == "expired";

  useEffect(() => {
    if (!tx || paid || pending) return;
    const i = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(i);
  }, [tx, paid, pending]);

  if (!loaded) return <main className="max-w-3xl mx-auto px-4 py-8"><div id="box" className="mt-6"></div></main>;

  if (!tx) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-8">
        <div id="box" className="mt-6">
          <div className="card p-8 text-center">
            <h1 className="font-display font-extrabold text-3xl">Invoice tidak ditemukan</h1>
            <p className="mt-2 text-black/60">Periksa kembali nomor invoice kamu.</p>
            <Link href="/cek-transaksi" className="btn btn-primary mt-6">
              Cek Transaksi
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const p = PRODUCTS.find((x) => x.s == tx.s)!;
  const deadline = tx.created + 3600e3;
  const r = Math.max(0, deadline - now);
  const cd = `${String(Math.floor(r / 60000)).padStart(2, "0")}:${String(Math.floor(r / 1000) % 60).padStart(2, "0")}`;

  let payBox: React.ReactNode = null;
  if (!paid) {
    if (tx.method == "qris") {
      payBox = (
        <div className="text-center">
          <div className="font-semibold">Scan QRIS dengan e-wallet / m-banking apa pun</div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={qris} alt="QRIS" width={288} height={288} className="mx-auto mt-4 w-60 h-60 object-contain bg-white border-2 border-[#140d2b] rounded-xl p-2" />
          <p className="text-sm text-black/60 mt-3">Pastikan nominal sesuai total tagihan.</p>
        </div>
      );
    } else if (["dana", "ovo", "gopay", "shopeepay"].includes(tx.method)) {
      payBox = (
        <div className="text-center">
          <div className="font-semibold">Kamu akan diarahkan ke aplikasi {tx.methodName}</div>
          <button className="btn btn-primary mt-4">Buka {tx.methodName}</button>
        </div>
      );
    } else if (["alfamart", "indomaret"].includes(tx.method)) {
      payBox = (
        <div>
          <div className="text-sm text-black/60">Kode pembayaran {tx.methodName}</div>
          <div className="font-display font-extrabold text-3xl tracking-wider mt-1">{tx.va.slice(-12)}</div>
          <p className="text-sm mt-2 text-black/60">Tunjukkan kode ini ke kasir.</p>
        </div>
      );
    } else {
      payBox = (
        <div>
          <div className="text-sm text-black/60">Nomor {tx.methodName}</div>
          <div className="flex items-center gap-3 flex-wrap mt-1">
            <div className="font-display font-extrabold text-3xl tracking-wider">{tx.va}</div>
            <button
              className="chip"
              onClick={() => {
                navigator.clipboard.writeText(tx.va);
                setCopied(true);
              }}
            >
              {copied ? "Tersalin" : "Salin"}
            </button>
          </div>
          <details className="mt-4 border-2 border-[#140d2b] rounded-xl p-4">
            <summary className="font-semibold">Cara bayar via m-banking ▾</summary>
            <ol className="list-decimal ml-5 mt-2 text-sm space-y-1">
              <li>Buka aplikasi m-banking, pilih Transfer › Virtual Account.</li>
              <li>Masukkan nomor VA di atas.</li>
              <li>Pastikan nominal sesuai lalu konfirmasi dengan PIN.</li>
            </ol>
          </details>
        </div>
      );
    }
  }

  const sim = () => {
    setSimText("Mengirim konfirmasi…");
    setTimeout(() => {
      const updated = { ...tx, status: "confirmed" };
      const all = JSON.parse(localStorage.getItem("ad_tx") || "{}");
      all[id] = updated;
      localStorage.setItem("ad_tx", JSON.stringify(all));
      setTx(updated);
      setSimText("Saya sudah bayar");
    }, 1200);
  };

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center gap-2 md:gap-4 text-sm font-semibold flex-wrap">
        <span className="step done">
          <CheckIcon />
        </span>
        Pilih Produk<span className="w-8 h-0.5 bg-[#140d2b]"></span>
        <span className="step done">
          <CheckIcon />
        </span>
        Pembayaran<span className="w-8 h-0.5 bg-[#140d2b]"></span>
        <span id="st3" className={`step ${paid ? "done" : "now"}`}>
          {paid ? <CheckIcon /> : "3"}
        </span>
        Selesai
      </div>
      <div id="box" className="mt-6">
        <div className="card overflow-hidden">
          <div className={`p-6 md:p-8 ${paid ? "bg-[#0a8f5a]" : pending ? "bg-[#ff5a1f]" : "grad-hero"} text-white`}>
            <div className="text-sm font-semibold opacity-90">Invoice #{tx.inv}</div>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl mt-1">
              {paid ? (
                <>
                  Pembayaran berhasil! <PartyIcon />
                </>
              ) : pending ? (
                "Terima kasih!"
              ) : (
                closed ? "Pesanan sudah ditutup" : "Menunggu pembayaran"
              )}
            </h1>
            <p className="mt-2 opacity-90">
              {paid ? `${tx.item} sudah dikirim ke ${tx.uid}.` : pending ? "Pembayaran kamu akan dicek terlebih dahulu oleh admin." : <>Selesaikan sebelum <b id="cd">{cd}</b></>}
            </p>
          </div>
          <div className="p-6 md:p-8 space-y-6">
            <div className="flex justify-between items-end">
              <span className="font-semibold">Total bayar</span>
              <span className="font-display font-extrabold text-3xl">{rp(tx.total)}</span>
            </div>
            {paid || pending || closed ? null : <div className="bg-[#fff8ef] border-2 border-[#140d2b] rounded-2xl p-5">{payBox}</div>}
            {pending ? (
              <div className="bg-[#fff8ef] border-2 border-[#140d2b] rounded-2xl p-5 text-center">
                <div className="font-display font-extrabold text-lg">Terima kasih, konfirmasi kamu sudah kami terima.</div>
                <p className="text-sm text-black/60 mt-1">Pembayaran sedang dicek oleh admin (maksimal 15 menit). Cek status berkala di halaman Cek Transaksi.</p>
              </div>
            ) : null}
            <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <div>
                <dt className="text-black/55">Produk</dt>
                <dd className="font-semibold">
                  {p.n} · {tx.item}
                </dd>
              </div>
              <div>
                <dt className="text-black/55">Tujuan</dt>
                <dd className="font-semibold">
                  {tx.uid}
                  {tx.uid2 ? " (" + tx.uid2 + ")" : ""}
                </dd>
              </div>
              <div>
                <dt className="text-black/55">Metode</dt>
                <dd className="font-semibold">{tx.methodName}</dd>
              </div>
              <div>
                <dt className="text-black/55">Status</dt>
                <dd className={`font-semibold ${paid ? "text-[#0a8f5a]" : "text-[#ff5a1f]"}`}>{paid ? "SUKSES" : pending ? "MENUNGGU VERIFIKASI" : "BELUM DIBAYAR"}</dd>
              </div>
              <div>
                <dt className="text-black/55">Harga</dt>
                <dd>{rp(tx.price)}</dd>
              </div>
              <div>
                <dt className="text-black/55">Biaya layanan{tx.disc ? " / diskon" : ""}</dt>
                <dd>
                  {rp(tx.fee)}
                  {tx.disc ? " / -" + rp(tx.disc) : ""}
                </dd>
              </div>
              <div>
                <dt className="text-black/55">Tanggal</dt>
                <dd>{new Date(tx.created).toLocaleString("id-ID")}</dd>
              </div>
            </dl>
            <div className="flex flex-wrap gap-3">
              {paid ? (
                <>
                  <Link href="/" className="btn btn-primary">
                    Top up lagi
                  </Link>
                  <button className="btn bg-white" onClick={() => window.print()}>
                    Unduh bukti
                  </button>
                </>
              ) : pending ? (
                <>
                  <Link href="/cek-transaksi" className="btn btn-primary">
                    Cek Status
                  </Link>
                  <Link href="/" className="btn bg-white">
                    Beranda
                  </Link>
                </>
              ) : (
                <>
                  <button id="sim" className="btn btn-pink" onClick={sim}>
                    {simText}
                  </button>
                  <Link href="/" className="btn bg-white">
                    Batalkan
                  </Link>
                </>
              )}
            </div>
            {paid ? null : (
              <p className="text-xs text-black/50">
                Simpan nomor invoice untuk cek status di halaman{" "}
                <Link className="underline" href="/cek-transaksi">
                  Cek Transaksi
                </Link>
                .
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}