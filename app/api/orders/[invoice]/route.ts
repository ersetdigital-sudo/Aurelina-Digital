import { NextResponse } from "next/server";
import { getOrderByInvoice } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ invoice: string }> }) {
  const { invoice } = await params;
  const tx = await getOrderByInvoice(invoice);
  if (!tx) {
    return NextResponse.json({ error: "invoice tidak ditemukan" }, { status: 404 });
  }
  return NextResponse.json(tx);
}
