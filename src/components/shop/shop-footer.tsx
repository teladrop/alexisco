import Link from "next/link";
import { categories } from "@/src/data/shop/categories";

export function ShopFooter() {
  return (
    <footer className="bg-stone-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/alexisco/casalogo.png"
                alt="Casa Haven"
                className="h-12 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="text-stone-400 text-sm leading-relaxed mb-5">
              Curated home essentials for a more comfortable, beautiful and organised life.
            </p>
            <Link href="/" className="text-xs text-stone-500 hover:text-white transition-colors">
              ← Back to Alexis &amp; Co
            </Link>
          </div>
          <div>
            <h3 className="font-semibold text-white text-sm uppercase tracking-wide mb-4">Shop</h3>
            <ul className="space-y-2.5">
              <li><Link href="/shop/catalog" className="text-stone-400 text-sm hover:text-white transition-colors">All Products</Link></li>
              {categories.map((c) => (
                <li key={c.slug}><Link href={`/shop/catalog/${c.slug}`} className="text-stone-400 text-sm hover:text-white transition-colors">{c.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white text-sm uppercase tracking-wide mb-4">Help</h3>
            <ul className="space-y-2.5">
              {["Shipping & Delivery", "Returns & Refunds", "Order Tracking", "Size Guide", "Contact Us"].map((l) => (
                <li key={l}><span className="text-stone-400 text-sm">{l}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white text-sm uppercase tracking-wide mb-4">Info</h3>
            <ul className="space-y-2.5">
              <li><span className="text-stone-400 text-sm">Secure checkout via Flutterwave</span></li>
              <li><span className="text-stone-400 text-sm">Nigeria-wide delivery</span></li>
              <li><Link href="/privacy-policy" className="text-stone-400 text-sm hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="text-stone-400 text-sm hover:text-white transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-stone-500 text-xs">© 2025 Casa Haven. All rights reserved.</p>
          <p className="text-stone-500 text-xs">Payments secured by Flutterwave</p>
        </div>
      </div>
    </footer>
  );
}
