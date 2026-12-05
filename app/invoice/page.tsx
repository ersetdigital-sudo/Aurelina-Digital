import type { Metadata } from "next";
import InvoiceClient from "./InvoiceClient";

type Props = { searchParams: Promise<{ id?: string }> };

export const metadata: Metadata = { title: "Invoice · Aurelina Digital" };

export default async function Page({ searchParams }: Props) {
  const { id } = await searchParams;
  return <InvoiceClient id={id || ""} qris="/img/qris_barcode_only.png" />;
}