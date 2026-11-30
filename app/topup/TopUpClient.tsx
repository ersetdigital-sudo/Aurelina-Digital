"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Tile from "@/components/Tile";
import { detectOperator, itemLabel, rp, type Item, type Product } from "@/lib/data";
import { BoltIcon, LockIcon } from "@/components/icons";

export default function TopUpClient({ p }: { p: Product }) {
  const router = useRouter();
  const [sel, setSel] = useState<Item | null>(null);
  const [uid, setUid] = useState("");
  const [uid2, setUid2] = useState("");
  const [choice, setChoice] = useState("");
  const [err, setErr] = useState("");

  const isGame = p.cat == "game";
  const isNomorHP = p.cat == "pulsa";
  const operator = isNomorHP ? detectOperator(uid) : null;
  const extra = p.choices ? choice : uid2;
  const target = uid ? uid + (extra ? ` (${extra})` : "") : "-";

  const go = () => {
    const u = uid.trim();
    const u2 = p.choices ? choice : uid2.trim();
    if (p.choices && !choice) return setErr("Pilih layanan dulu ya.");
    if (!u || (p.id2 && !u2)) return setErr("Lengkapi data tujuan dulu ya.");
    if (!sel) return setErr("Pilih nominal terlebih dahulu.");
    localStorage.setItem("ad_order", JSON.stringify({ s: p.s, item: itemLabel(p, sel), price: sel[1], uid: u, uid2: u2 }));
    router.push("/checkout");
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div id="head" className="card p-5 md:p-7 flex items-center gap-5 text-white" style={{ background: "#1b3fe0" }}>
        <div className="w-20 md:w-28 shrink-0">
          <Tile p={p} className="!text-3xl shadow-[4px_4px_0_#140d2b]" />
        </div>
        <div>
          <Link href="/" className="text-sm text-white/80">
            ← Beranda
          </Link>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl">{p.n}</h1>
          <p className="text-white/85">
            {p.pub} · Proses otomatis <BoltIcon />
          </p>
        </div>
      </div>

      <div className="mt-8 grid lg:grid-cols-[1fr_360px] gap-6 items-start">
        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="font-display font-extrabold text-xl flex items-center gap-3">
              <span className="step now">1</span>
              <span id="idTitle">{"Masukkan " + (p.idLabel || "User ID")}</span>
            </h2>
            <div id="idFields" className="mt-4 grid sm:grid-cols-2 gap-3">
              <input id="uid" className={`input ${p.id2 ? "" : "sm:col-span-2"}`} placeholder={isNomorHP ? "08xxxxxxxxxx" : p.idLabel || "User ID"} value={uid} onChange={(e) => setUid(e.target.value)} />
              {p.id2 ? <input id="uid2" className="input" placeholder={p.id2} value={uid2} onChange={(e) => setUid2(e.target.value)} /> : null}
            </div>
            {p.choices ? (
              <div className="mt-3">
                <div className="text-xs font-semibold text-black/55 mb-2">{p.choiceLabel || "Pilih layanan"}</div>
                <div className="flex flex-wrap gap-2">
                  {p.choices.map((c) => (
                    <button key={c} type="button" className={`chip ${choice === c ? "active" : ""}`} onClick={() => setChoice(c)}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
            {isNomorHP ? (
              <div id="opDetect" className="text-sm mt-3 font-semibold">
                {operator ? (
                  <span className="inline-flex items-center gap-1.5 text-[#0a8f5a]">
                    <span className="w-2 h-2 rounded-full bg-[#0a8f5a]"></span> Operator terdeteksi: {operator}
                  </span>
                ) : uid ? (
                  <span className="text-[#ff5a1f]">Operator belum dikenali, cek kembali nomor HP.</span>
                ) : (
                  <span className="text-black/55 font-normal">Operator akan terdeteksi otomatis dari nomor HP.</span>
                )}
              </div>
            ) : null}
            <p id="idHint" className="text-xs mt-3 text-black/55">
              {isGame ? "Lengkapi data akun sesuai format aslinya. Salah ID tidak bisa dibatalkan." : p.cat == "ewallet" ? "Masukkan nomor HP (e-wallet) atau nomor kartu (e-money) yang benar." : p.s == "pdam" ? "Nominal final mengikuti tagihan PDAM wilayahmu." : p.s == "bpjs" ? "Nominal final mengikuti tagihan BPJS (kelas & jumlah peserta)." : p.s == "internet" ? "Nominal final mengikuti tagihan penyedia internet." : "Pastikan data tujuan sudah benar sebelum membayar."}
            </p>
          </section>

          <section className="card p-6">
            <h2 className="font-display font-extrabold text-xl flex items-center gap-3">
              <span className="step now">2</span>Pilih Nominal
            </h2>
            <div id="items" className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-3">
              {p.items.map((it, i) => (
                <button key={i} className={`opt ${sel === it ? "active" : ""}`} onClick={() => setSel(it)}>
                  <div className="font-bold">{itemLabel(p, it)}</div>
                  <div className="text-sm text-[#ff5a1f] font-semibold mt-1">{rp(it[1])}</div>
                </button>
              ))}
            </div>
          </section>
        </div>

        <aside className="card p-6 lg:sticky lg:top-24">
          <h3 className="font-display font-extrabold text-xl">Ringkasan</h3>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-black/55">Produk</dt>
              <dd id="sP" className="font-semibold text-right">
                {p.n}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-black/55">Item</dt>
              <dd id="sI" className="font-semibold text-right">
                {sel ? itemLabel(p, sel) : "-"}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-black/55">Tujuan</dt>
              <dd id="sT" className="font-semibold text-right">
                {target}
              </dd>
            </div>
            {isNomorHP ? (
              <div className="flex justify-between">
                <dt className="text-black/55">Operator</dt>
                <dd id="sO" className="font-semibold text-right">
                  {operator || (uid ? "Tidak dikenali" : "-")}
                </dd>
              </div>
            ) : null}
          </dl>
          <div className="border-t-2 border-dashed border-[#140d2b] my-4"></div>
          <div className="flex justify-between items-end">
            <span className="font-semibold">Harga</span>
            <span id="sH" className="font-display font-extrabold text-2xl">
              {sel ? rp(sel[1]) : "Rp0"}
            </span>
          </div>
          <p id="err" className="text-sm text-[#ff5a1f] font-semibold mt-3">
            {err}
          </p>
          <button id="go" className="btn btn-pink w-full mt-4" onClick={go}>
            Lanjut ke Pembayaran →
          </button>
          <p className="text-xs text-black/50 mt-3 text-center">
            <span className="inline-flex items-center gap-1">
              <LockIcon /> Transaksi aman & terenkripsi
            </span>
          </p>
        </aside>
      </div>
    </main>
  );
}