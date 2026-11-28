"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, Search, Home } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useCartStore } from "@/src/store/cart";
import { cn } from "@/src/lib/utils";
import { categories } from "@/src/data/shop/categories";

export function ShopHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount, openCart } = useCartStore();
  const count = itemCount();
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <header className={cn(
      "fixed top-0 inset-x-0 z-50 transition-all duration-300",
      scrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-200" : "bg-white/90 backdrop-blur-sm"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between gap-4">

        {/* Logo */}
        <Link href="/shop" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-stone-900 flex items-center justify-center">
            <span className="text-white font-bold text-sm font-serif">C</span>
          </div>
          <div>
            <div className="font-serif font-bold text-stone-900 text-base leading-none">CASA HAVEN</div>
            <div className="text-[9px] text-stone-500 tracking-[0.18em] leading-none uppercase">Premium Home Store</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          <Link href="/shop" className={cn("px-3 py-2 rounded-md text-sm font-medium transition-colors", pathname === "/shop" ? "text-stone-900 font-semibold" : "text-stone-600 hover:text-stone-900 hover:bg-stone-50")}>Home</Link>
          <Link href="/shop/catalog" className={cn("px-3 py-2 rounded-md text-sm font-medium transition-colors", pathname.startsWith("/shop/catalog") ? "text-stone-900 font-semibold" : "text-stone-600 hover:text-stone-900 hover:bg-stone-50")}>All Products</Link>
          {categories.slice(0, 4).map((c) => (
            <Link key={c.slug} href={`/shop/catalog/${c.slug}`} className={cn("px-3 py-2 rounded-md text-sm font-medium transition-colors", pathname === `/shop/catalog/${c.slug}` ? "text-stone-900 font-semibold" : "text-stone-600 hover:text-stone-900 hover:bg-stone-50")}>{c.name.split(" ")[0]}</Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Link href="/" title="Back to Alexis & Co" className="hidden sm:flex items-center gap-1.5 text-xs text-stone-500 hover:text-stone-900 transition-colors px-2 py-1.5 rounded-md hover:bg-stone-50">
            <Home className="w-3.5 h-3.5" />
            <span>Alexis &amp; Co</span>
          </Link>
          <Link href="/shop/catalog" className="p-2 rounded-md text-stone-600 hover:bg-stone-50 transition-colors">
            <Search className="w-5 h-5" />
          </Link>
          <button onClick={openCart} className="relative p-2 rounded-md text-stone-600 hover:bg-stone-50 transition-colors" aria-label="Open cart">
            <ShoppingBag className="w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-stone-900 text-white text-[10px] font-bold rounded-full flex items-center justify-center min-w-[18px] min-h-[18px] px-0.5">
                {count}
              </span>
            )}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-md text-stone-600 hover:bg-stone-50 transition-colors">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-white border-t border-stone-100"
          >
            <div className="px-4 py-3 space-y-1">
              <Link href="/shop" className="block px-3 py-2.5 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-50">Home</Link>
              <Link href="/shop/catalog" className="block px-3 py-2.5 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-50">All Products</Link>
              {categories.map((c) => (
                <Link key={c.slug} href={`/shop/catalog/${c.slug}`} className="block px-3 py-2.5 rounded-lg text-sm text-stone-600 hover:bg-stone-50">{c.name}</Link>
              ))}
              <div className="pt-2 border-t border-stone-100">
                <Link href="/" className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-stone-500 hover:bg-stone-50">
                  <Home className="w-4 h-4" /> Back to Alexis &amp; Co
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
