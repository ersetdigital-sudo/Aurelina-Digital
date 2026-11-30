"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Tile from "@/components/Tile";
import { PAY, PRODUCTS, fee, findPay, rp, type Order, type PayMethod, type Tx } from "@/lib/data";
import { CheckIcon } from "@/components/icons";

export default function CheckoutClient() {
  const router = useRouter();
  const [o, setO] = useState<Order | null>(null);
  const [m, setM] = useState<PayMethod | null>(() => findPay("qris") ?? null);
  const [d, setD] = useState(0);
  const [promo, setPromo] = useState("");
  const [agree, setAgree] = useState(true);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("ad_order");
    if (!raw) {
      router.replace("/");
      return;
    }
    setO(JSON.parse(raw));
  }, [router]);

  const p = o ? PRODUCTS.find((x) => x.s == o.s) : undefined;
  const f = o && m ? fee(m, o.price) : 0;
  const total = o ? o.price + f - d : 0;

  const applyPromo = () => {
    if (!o) return;
    const c = promo.trim().toUpperCase();
    if (c == "AURELINA5") {
      setD(Math.min(Math.round(o.price * 0.05), 10000));
      setErr("");
    } else {
      setD(0);
      setErr("Kode promo tidak valid.");
    }
  };

  const pay = async () => {
    if (!o || !p) return;
    if (!m) return setErr("Pilih metode pembayaran dulu.");
    if (!agree) return setErr("Setujui syarat & ketentuan.");
    setErr("");
    setBusy(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...o, method: m[0], promo }),
      });
      if (res.ok) {
        const tx = (await res.json()) as Tx;
        const all = JSON.parse(localStorage.getItem("ad_tx") || "{}");
        all[tx.inv] = tx;
        localStorage.setItem("ad_tx", JSON.stringify(all));
        router.push("/invoice?id=" + tx.inv);
        return;
      }
    } catch {
      // Fall back to the local demo invoice when Supabase is not configured.
    }

    const inv = "AD" + Date.now().toString().slice(-9);
    const tx: Tx = { ...o, inv, method: m[0], methodName: m[1], fee: fee(m, o.price), disc: d, total: o.price + fee(m, o.price) - d, created: Date.now(), va: "8808" + Math.floor(1e9 + Math.random() * 9e9) };
    const all = JSON.parse(localStorage.getItem("ad_tx") || "{}");
    all[inv] = tx;
    localStorage.setItem("ad_tx", JSON.stringify(all));
    setBusy(false);
    router.push("/invoice?id=" + inv);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center gap-2 md:gap-4 text-sm font-semibold flex-wrap">
        <span className="step done">
          <CheckIcon />
        </span>
        Pilih Produk<span className="w-8 h-0.5 bg-[#140d2b]"></span>
        <span className="step now">2</span>
        Pembayaran<span className="w-8 h-0.5 bg-[#140d2b]"></span>
        <span className="step">3</span>
        Selesai
      </div>
      <h1 className="font-display font-extrabold text-3xl md:text-5xl mt-6">Pilih metode pembayaran</h1>
      <div className="mt-8 grid lg:grid-cols-[1fr_380px] gap-6 items-start">
        <div id="pays" className="space-y-6">
          {p
            ? PAY.map((g) => (
                <section key={g.g} className="card p-6">
                  <h2 className="font-display font-extrabold text-xl">{g.g}</h2>
                  <div className="mt-4 grid sm:grid-cols-2 gap-3">
                    {g.list.map((x) => (
                      <button key={x[0]} className={`opt flex justify-between items-center gap-3 ${m === x ? "active" : ""}`} data-m={x[0]} onClick={() => setM(x)}>
                        <span className="font-semibold">{x[1]}</span>
                        <span className="text-xs text-black/55 whitespace-nowrap">+{rp(fee(x, o?.price ?? 0))}</span>
                      </button>
                    ))}
                  </div>
                </section>
              ))
            : null}
        </div>
        <aside className="card p-6 lg:sticky lg:top-24">
          <h3 className="font-display font-extrabold text-xl">Detail Pesanan</h3>
          <div id="sum" className="mt-4">
            {p && o ? (
              <div className="flex gap-4 items-center">
                <div className="w-16 shrink-0">
                  <Tile p={p} className="!text-xl" />
                </div>
                <div>
                  <div className="font-bold">{p.n}</div>
                  <div className="text-sm">{o.item}</div>
                  <div className="text-xs text-black/55">
                    Tujuan: {o.uid}
                    {o.uid2 ? " (" + o.uid2 + ")" : ""}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
          <div className="border-t-2 border-dashed border-[#140d2b] my-4"></div>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt>Harga</dt>
              <dd id="hp">{o ? rp(o.price) : ""}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Biaya layanan</dt>
              <dd id="fee">{m ? rp(f) : "-"}</dd>
            </div>
            <div className="flex gap-2 pt-2">
              <input id="promo" className="input !py-2" placeholder="Kode promo" value={promo} onChange={(e) => setPromo(e.target.value)} />
              <button id="ap" className="btn btn-dark !py-2" onClick={applyPromo}>
                Pakai
              </button>
            </div>
            <div className={`flex justify-between text-[#0a8f5a] font-semibold ${d ? "" : "hidden"}`} id="discRow">
              <dt>Diskon</dt>
              <dd id="disc">{"-" + rp(d)}</dd>
            </div>
          </dl>
          <div className="flex justify-between items-end mt-4">
            <span className="font-semibold">Total bayar</span>
            <span id="tot" className="font-display font-extrabold text-3xl">
              {o ? rp(total) : ""}
            </span>
          </div>
          <label className="flex gap-2 text-xs mt-4 text-black/60">
            <input type="checkbox" id="agree" checked={agree} onChange={(e) => setAgree(e.target.checked)} /> Saya setuju dengan syarat & ketentuan Aurelina Digital.
          </label>
          <p id="err" className="text-sm text-[#ff5a1f] font-semibold mt-2">
            {err}
          </p>
          <button id="pay" className="btn btn-pink w-full mt-3" onClick={pay} disabled={busy}>
            {busy ? "Memproses…" : "Bayar Sekarang"}
          </button>
        </aside>
      </div>
    </main>
  );
}