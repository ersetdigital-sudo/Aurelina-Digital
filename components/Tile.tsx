import { IC, IMG, initials, type Product } from "@/lib/data";

export default function Tile({ p, className = "" }: { p: Product; className?: string }) {
  if (IMG[p.s]) {
    return (
      <div className={`tile overflow-hidden ${className}`} style={{ background: "#140d2b" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMG[p.s]} alt={p.n} className="w-full h-full object-cover" />
      </div>
    );
  }
  return (
    <div className={`tile ${className}`} style={{ background: `linear-gradient(135deg,${p.g})` }}>
      {IC[p.s] ? (
        <svg
          viewBox="0 0 24 24"
          style={{ width: "52%", height: "52%" }}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: IC[p.s] }}
        />
      ) : (
        initials(p.n)
      )}
    </div>
  );
}