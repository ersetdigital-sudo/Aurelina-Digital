import type { Metadata } from "next";
import InvoiceClient from "./InvoiceClient";
import { getSettings } from "@/lib/queries";

type Props = { searchParams: Promise<{ id?: string }> };

export const metadata: Metadata = { title: "Invoice · Aurelina Digital" };

export default async function Page({ searchParams }: Props) {
  const { id } = await searchParams;
  const { qris_image_url } = await getSettings();
  return <InvoiceClient id={id || ""} qris={qris_image_url || "/img/qris_barcode_only.png"} />;
}