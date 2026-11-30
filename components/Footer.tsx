import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 bg-[#140d2b] text-white">
      <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8 md:grid-cols-4 text-sm">
        <div className="md:col-span-2">
          <div className="font-display font-extrabold text-2xl">
            aurelina<span className="text-[#ff5a1f]">digital</span>
          </div>
          <p className="mt-3 text-white/70 max-w-sm">Top up game & bayar kebutuhan digital dalam hitungan detik. Proses otomatis 24 jam, harga bersahabat.</p>
        </div>
        <div>
          <div className="font-bold mb-3">Layanan</div>
          <ul className="space-y-2 text-white/70">
            <li>
              <Link href="/#game">Top Up Game</Link>
            </li>
            <li>
              <Link href="/#ppob">Pulsa & Data</Link>
            </li>
            <li>
              <Link href="/#ppob">Token PLN</Link>
            </li>
            <li>
              <Link href="/#ppob">Voucher Streaming</Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="font-bold mb-3">Bantuan</div>
          <ul className="space-y-2 text-white/70">
            <li>
              <Link href="/cek-transaksi">Cek Transaksi</Link>
            </li>
            <li>
              <Link href="/cek-transaksi#faq">FAQ</Link>
            </li>
            <li>
              <Link href="/cek-transaksi#kontak">Hubungi Kami</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">© 2026 aurelinadigital.com · Semua merek dagang milik pemiliknya masing-masing.</div>
    </footer>
  );
}