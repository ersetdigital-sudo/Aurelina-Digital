import type { Metadata } from "next";
import CekTransaksiClient from "./CekTransaksiClient";

export const metadata: Metadata = { title: "Cek Transaksi & Bantuan · Aurelina Digital" };

export default function Page() {
  return <CekTransaksiClient />;
}