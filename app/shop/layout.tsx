import type { Metadata } from "next";
import { ShopHeader } from "@/src/components/shop/shop-header";
import { ShopFooter } from "@/src/components/shop/shop-footer";
import { CartDrawer } from "@/src/components/shop/cart-drawer";

export const metadata: Metadata = {
  title: { default: "Casa Haven | Premium Home Store", template: "%s | Casa Haven" },
  description: "Premium home essentials — neck pillows, rugs, comfort accessories and more. Shop Casa Haven.",
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50 font-sans">
      <ShopHeader />
      <CartDrawer />
      <main className="flex-1 pt-16">{children}</main>
      <ShopFooter />
    </div>
  );
}
