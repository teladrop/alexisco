import type { Metadata } from "next";
import { ShopCartClient } from "@/src/components/shop/shop-cart-client";

export const metadata: Metadata = { title: "Your Cart" };

export default function CartPage() {
  return <ShopCartClient />;
}
