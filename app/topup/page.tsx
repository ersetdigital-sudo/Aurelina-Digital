import type { Metadata } from "next";
import { getProducts } from "@/lib/queries";
import TopUpClient from "./TopUpClient";

type Props = { searchParams: Promise<{ p?: string }> };

async function pick(p?: string) {
  const products = await getProducts();
  return products.find((x) => x.s == p) || products[0];
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { p } = await searchParams;
  const product = await pick(p);
  return { title: `Top Up ${product.n} · Aurelina Digital` };
}

export default async function Page({ searchParams }: Props) {
  const { p } = await searchParams;
  const product = await pick(p);
  return <TopUpClient p={product} />;
}