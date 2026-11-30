"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { createItem, removeItem, saveItem, toggleItem } from "@/app/admin/actions";
import type { DbItem, DbProductWithItems } from "@/lib/queries";
import { useToast } from "./ToastProvider";

const onlyDigits = (value: string) => value.replace(/\D/g, "");
const formatRupiah = (digits: string) => (digits ? `Rp${Number(digits).toLocaleString("id-ID")}` : "");

function labelPlaceholder(product: DbProductWithItems, value: string | null) {
  const nominal = value ? formatRupiah(value) : "";

  if (product.slug === "pulsa") {
    return nominal ? `Pulsa ${nominal}` : "Contoh: Pulsa Rp10.000";
  }
  if (product.slug === "token-pln") {
    return nominal ? `Token ${nominal}` : "Contoh: Token Rp100.000";
  }
  if (product.slug === "ewallet") {
    return nominal ? `Saldo ${nominal}` : "Contoh: Saldo Rp50.000";
  }
  if (product.category === "game") {
    return "Contoh: 86 Diamonds";
  }
  if (product.category === "tagihan") {
    return "Contoh: Tagihan November 2026";
  }
  return "Contoh: 10 GB / 30 hari";
}

function displayLabel(product: DbProductWithItems, label: string, value: string) {
  if (label.trim()) return label.trim();
  if (product.slug === "pulsa") return value ? `Pulsa ${formatRupiah(value)}` : "Pulsa";
  if (product.slug === "token-pln") return value ? `Token ${formatRupiah(value)}` : "Token PLN";
  if (product.slug === "ewallet") return value ? `Saldo ${formatRupiah(value)}` : "Saldo e-wallet";
  if (product.category === "tagihan") return "Tagihan";
  return value ? formatRupiah(value) : "—";
}

function RupiahInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <input
      inputMode="numeric"
      value={value}
      onChange={(event) => onChange(onlyDigits(event.target.value))}
      placeholder={placeholder}
    />
  );
}

function PriceRow({ item, product }: { item: DbItem; product: DbProductWithItems }) {
  const toast = useToast();
  const [pending, startTransition] = useTransition();
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState({
    label: item.label ?? "",
    value: item.value == null ? "" : String(item.value),
    price: String(item.price),
  });
  const [label, setLabel] = useState(saved.label);
  const [value, setValue] = useState(saved.value);
  const [price, setPrice] = useState(saved.price);
  const [active, setActive] = useState(item.active);
  const [removed, setRemoved] = useState(false);

  if (removed) return null;

  const save = () => {
    const previous = saved;
    const next = { label, value, price };
    setSaved(next);
    setEditing(false);

    startTransition(async () => {
      const result = await saveItem(item.id, next);
      if (result.ok) {
        toast.success(result.message);
        return;
      }

      setSaved(previous);
      setLabel(previous.label);
      setValue(previous.value);
      setPrice(previous.price);
      setEditing(true);
      toast.error(result.message);
    });
  };

  const cancel = () => {
    setLabel(saved.label);
    setValue(saved.value);
    setPrice(saved.price);
    setEditing(false);
  };

  const toggle = () => {
    const next = !active;
    setActive(next);
    startTransition(async () => {
      const result = await toggleItem(item.id, next);
      if (result.ok) {
        toast.success(result.message);
        return;
      }

      setActive(!next);
      toast.error(result.message);
    });
  };

  const remove = () => {
    if (!window.confirm("Hapus nominal ini?")) return;
    setRemoved(true);
    startTransition(async () => {
      const result = await removeItem(item.id);
      if (result.ok) {
        toast.success(result.message);
        return;
      }

      setRemoved(false);
      toast.error(result.message);
    });
  };

  if (!editing) {
    return (
      <div className={`adm-price-row adm-price-row-view ${active ? "" : "is-off"}`}>
        <div className="adm-price-view">
          <span>Label</span>
          <b>{displayLabel(product, saved.label, saved.value)}</b>
        </div>
        <div className="adm-price-view">
          <span>Nominal</span>
          <b>{saved.value ? formatRupiah(saved.value) : "—"}</b>
        </div>
        <div className="adm-price-view">
          <span>Harga jual</span>
          <b>{formatRupiah(saved.price)}</b>
        </div>
        <div className="adm-price-actions">
          <button type="button" className="adm-btn adm-btn-sm" onClick={() => setEditing(true)} disabled={pending}>
            <Pencil size={15} />
            Edit
          </button>
          <button type="button" className="adm-btn adm-btn-out adm-btn-sm" onClick={toggle} disabled={pending}>
            {active ? "Nonaktifkan" : "Aktifkan"}
          </button>
          <button
            type="button"
            className="adm-btn adm-btn-out adm-btn-sm adm-danger"
            onClick={remove}
            disabled={pending}
          >
            <Trash2 size={15} />
            Hapus
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`adm-price-row ${active ? "" : "is-off"}`}>
      <label className="adm-price-field">
        <span>Label</span>
        <input
          value={label}
          onChange={(event) => setLabel(event.target.value)}
          placeholder={labelPlaceholder(product, value || null)}
        />
      </label>
      <label className="adm-price-field">
        <span>Nominal</span>
        <RupiahInput value={value} onChange={setValue} placeholder="Opsional" />
        <small className="adm-price-preview">{formatRupiah(value) || "—"}</small>
      </label>
      <label className="adm-price-field">
        <span>Harga jual</span>
        <RupiahInput value={price} onChange={setPrice} placeholder="0" />
        <small className="adm-price-preview">{formatRupiah(price) || "—"}</small>
      </label>
      <div className="adm-price-actions">
        <button type="button" className="adm-btn adm-btn-sm" onClick={save} disabled={pending}>
          {pending ? <Loader2 size={15} className="adm-spin" /> : <Check size={15} />}
          {pending ? "Menyimpan..." : "Simpan"}
        </button>
        <button type="button" className="adm-btn adm-btn-out adm-btn-sm" onClick={cancel} disabled={pending}>
          <X size={15} />
          Batal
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
              product.items.map((item) => <PriceRow key={item.id} item={item} product={product} />)
            )}
          </div>

          <div className="adm-price-add">
            <label className="adm-price-field">
              <span>Label baru</span>
              <input
                value={label}
                onChange={(event) => setLabel(event.target.value)}
                placeholder={labelPlaceholder(product, value || null)}
              />
            </label>
            <label className="adm-price-field">
              <span>Nominal</span>
              <RupiahInput value={value} onChange={setValue} placeholder="Contoh: 10000" />
              <small className="adm-price-preview">{formatRupiah(value) || "—"}</small>
            </label>
            <label className="adm-price-field">
              <span>Harga jual</span>
              <RupiahInput value={price} onChange={setPrice} placeholder="Contoh: 11500" />
              <small className="adm-price-preview">{formatRupiah(price) || "—"}</small>
            </label>
            <button type="button" className="adm-btn adm-btn-sm" onClick={add} disabled={pending}>
              {pending ? <Loader2 size={15} className="adm-spin" /> : <Plus size={16} />}
              {pending ? "Menambah..." : "Tambah nominal"}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
