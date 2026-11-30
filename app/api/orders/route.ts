import { NextResponse } from "next/server";
import { createOrder } from "@/lib/queries";

export const dynamic = "force-dynamic";

type Body = {
  s?: string;
  item?: string;
  price?: number;
  uid?: string;
  uid2?: string;
  method?: string;
  promo?: string;
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "body tidak valid" }, { status: 400 });
  }

  if (!body.s || !body.item || !body.uid || !body.method) {
    return NextResponse.json({ error: "data pesanan kurang" }, { status: 400 });
  }

  const tx = await createOrder({
    s: body.s,
    item: body.item,
    price: Number(body.price ?? 0),
    uid: body.uid,
    uid2: body.uid2 ?? "",
    method: body.method,
    promo: body.promo ?? "",
  });

  if (!tx) {
    return NextResponse.json({ error: "gagal membuat pesanan" }, { status: 400 });
  }

  return NextResponse.json(tx);
}
