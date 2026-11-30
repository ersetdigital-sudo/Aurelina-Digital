import Link from "next/link";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 bg-[#fff8ef]/90 backdrop-blur border-b-2 border-[#140d2b]">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-display font-extrabold text-xl">
          <span className="w-9 h-9 rounded-xl grid place-items-center text-white border-2 border-[#140d2b]" style={{ background: "#ff5a1f" }}>
            A
          </span>
          aurelina<span className="text-[#ff5a1f]">digital</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 font-semibold text-sm">
          <Link href="/#game">Top Up Game</Link>
          <Link href="/#ppob">PPOB</Link>
          <Link href="/cek-transaksi">Cek Transaksi</Link>
          <Link href="/cek-transaksi#faq">FAQ</Link>
        </nav>
        <Link href="/cek-transaksi" className="btn btn-primary !py-2 !px-4 text-sm">
          Cek Pesanan
        </Link>
      </div>
    </header>
  );
}