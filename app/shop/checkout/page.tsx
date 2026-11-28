import type { Metadata } from "next";
import { CheckoutClient } from "@/src/components/shop/checkout-client";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return <CheckoutClient />;
}
