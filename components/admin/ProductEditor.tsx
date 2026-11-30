"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Plus, Save, Trash2 } from "lucide-react";
import { createItem, removeItem, saveItem, toggleItem } from "@/app/admin/actions";
import type { DbItem, DbProductWithItems } from "@/lib/queries";
import { useToast } from "./ToastProvider";

function PriceRow({ item }: { item: DbItem }) {
  const router = useRouter();
  const toast = useToast();
  const [pending, startTransition] = useTransition();
  const [label, setLabel] = useState(item.label ?? "");
  const [value, setValue] = useState(item.value == null ? "" : String(item.value));
  const [price, setPrice] = useState(String(item.price));

  const save = () => {
    startTransition(async () => {
      const result = await saveItem(item.id, { label, value, price });
      if (result.ok) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  const toggle = () => {
    startTransition(async () => {
      const result = await toggleItem(item.id, !item.active);
      if (result.ok) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  const remove = () => {
    if (!window.confirm("Hapus nominal ini?")) return;
    startTransition(async () => {
      const result = await removeItem(item.id);
      if (result.ok) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  return (
    <div className={`adm-price-row ${item.active ? "" : "is-off"}`}>
      <label className="adm-price-field">
        <span>Label</span>
        <input value={label} onChange={(event) => setLabel(event.target.value)} placeholder="10 GB / Rp10.000" />
      </label>
      <label className="adm-price-field">
        <span>Nominal</span>
        <input
          value={value}
          inputMode="numeric"
          onChange={(event) => setValue(event.target.value)}
          placeholder="Opsional"
        />
      </label>
      <label className="adm-price-field">
        <span>Harga jual</span>
        <input
          value={price}
          inputMode="numeric"
          onChange={(event) => setPrice(event.target.value)}
          placeholder="11500"
        />
      </label>
      <div className="adm-price-actions">
        <button type="button" className="adm-btn adm-btn-sm" onClick={save} disabled={pending}>
          <Save size={15} />
          {pending ? "Menyimpan..." : "Simpan"}
        </button>
        <button type="button" className="adm-btn adm-btn-out adm-btn-sm" onClick={toggle} disabled={pending}>
          {item.active ? "Nonaktifkan" : "Aktifkan"}
        </button>
        <button type="button" className="adm-btn adm-btn-out adm-btn-sm adm-danger" onClick={remove} disabled={pending}>
          <Trash2 size={15} />
          Hapus
        </button>
      </div>
    </div>
  );
}

export function ProductEditor({ product }: { product: DbProductWithItems }) {
  const router = useRouter();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const [label, setLabel] = useState("");
  const [value, setValue] = useState("");
  const [price, setPrice] = useState("");

  const add = () => {
    if (!label.trim() && !value.trim()) {
      toast.error("Isi label atau nominal dulu.");
      return;
    }
    startTransition(async () => {
      const result = await createItem(product.id, { label, value, price });
      if (result.ok) {
        toast.success(result.message);
        setLabel("");
        setValue("");
        setPrice("");
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  return (
    <div className="adm-price-editor">
      <button type="button" className="adm-btn adm-btn-out adm-btn-sm" onClick={() => setOpen((current) => !current)}>
        <ChevronDown size={15} style={{ transform: open ? "rotate(180deg)" : undefined }} />
        {open ? "Tutup nominal" : `Kelola nominal (${product.items.length})`}
      </button>

      {open ? (
        <div className="adm-price-body">
          <div className="adm-price-list">
            {product.items.length === 0 ? (
              <p className="adm-hint">Belum ada nominal. Tambahkan di bawah.</p>
            ) : (
              product.items.map((item) => <PriceRow key={item.id} item={item} />)
            )}
          </div>

          <div className="adm-price-add">
            <label className="adm-price-field">
              <span>Label baru</span>
              <input value={label} onChange={(event) => setLabel(event.target.value)} placeholder="Contoh: 10 GB" />
            </label>
            <label className="adm-price-field">
              <span>Nominal</span>
              <input
                value={value}
                inputMode="numeric"
                onChange={(event) => setValue(event.target.value)}
                placeholder="Contoh: 10000"
              />
            </label>
            <label className="adm-price-field">
              <span>Harga jual</span>
              <input
                value={price}
                inputMode="numeric"
                onChange={(event) => setPrice(event.target.value)}
                placeholder="Contoh: 11500"
              />
            </label>
            <button type="button" className="adm-btn adm-btn-sm" onClick={add} disabled={pending}>
              <Plus size={16} />
              {pending ? "Menambah..." : "Tambah nominal"}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
