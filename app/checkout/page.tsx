import type { Metadata } from "next";
import CheckoutClient from "./CheckoutClient";

export const metadata: Metadata = { title: "Checkout · Aurelina Digital" };

export default function Page() {
  return <CheckoutClient />;
}