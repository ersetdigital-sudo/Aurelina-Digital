import { Package } from "lucide-react";
import { adminProductsWithItems } from "@/lib/queries";
import { PageHero } from "@/components/admin/PageHero";
import { ProductEditor } from "@/components/admin/ProductEditor";
import { ProductToggle } from "@/components/admin/ProductToggle";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await adminProductsWithItems();
  const active = products.filter((product) => product.active).length;
  const nominalCount = products.reduce((sum, product) => sum + product.items.length, 0);

  return (
    <div className="adm-page">
      <PageHero
        icon={Package}
        title="Produk & Harga"
        subtitle="Atur layanan, harga, dan nominal langsung dari sini"
        actions={<span className="adm-label">{active} aktif · {products.length} produk · {nominalCount} nominal</span>}
      />

      <div className="adm-grid adm-grid-2">
        {products.map((product) => (
          <div key={product.id} className="adm-card">
            <div className="adm-flex" style={{ alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
              <div>
                <b>{product.name}</b>
                <div className="adm-label" style={{ marginTop: 4 }}>
                  {product.category} · {product.slug}
                </div>
              </div>
              <span className={product.active ? "adm-mini-badge" : "adm-mini-badge is-off"}>
                {product.active ? "Aktif" : "Nonaktif"}
              </span>
            </div>

            <div style={{ marginTop: 14, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
              <ProductToggle id={product.id} active={product.active} />
              <span className="adm-label">{product.items.length} nominal</span>
            </div>

            <ProductEditor product={product} />
          </div>
        ))}
      </div>

      {products.length === 0 ? <p className="adm-hint">Belum ada produk untuk brand ini.</p> : null}

      <p className="adm-hint" style={{ marginTop: 20 }}>
        Perubahan harga dan nominal langsung disimpan ke Supabase dan dipakai storefront. Hapus nominal yang sudah tidak dipakai.
      </p>
    </div>
  );
}
