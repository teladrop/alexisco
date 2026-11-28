export const instant = false;

import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/src/components/shop/product-card";
import { AnimateIn, AnimateInChild } from "@/src/components/sections/animate-in";
import { ChevronRight } from "lucide-react";
import { getDbProducts } from "@/src/lib/shop-db";
import { categories } from "@/src/data/shop/categories";

export const metadata: Metadata = {
  title: "All Products",
  description: "Browse the full Casa Haven catalog — neck pillows, rugs, home comfort, wellness and more.",
};

export default async function CatalogPage() {
  const [allProducts] = await Promise.all([
    getDbProducts(),
  ]);
  const cats = categories;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav className="flex items-center gap-1.5 text-xs text-stone-500 mb-8">
        <Link href="/shop" className="hover:text-stone-900">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-stone-900 font-medium">All Products</span>
      </nav>

      <AnimateIn>
        <div className="mb-10">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mb-2">All Products</h1>
          <p className="text-stone-500">{allProducts.length} products</p>
        </div>
      </AnimateIn>

      {/* Category filter chips */}
      <AnimateIn>
        <div className="flex flex-wrap gap-2 mb-10">
          <Link href="/shop/catalog" className="px-4 py-2 rounded-full bg-stone-900 text-sm font-semibold" style={{ color: "#ffffff" }}>All</Link>
          {cats.map((c) => (
            <Link key={c.slug} href={`/shop/catalog/${c.slug}`}
              className="px-4 py-2 rounded-full border border-stone-200 text-sm font-medium text-stone-600 hover:border-stone-900 transition-colors">
              {c.name}
            </Link>
          ))}
        </div>
      </AnimateIn>

      {/* Products grouped by category */}
      {cats.map((cat) => {
        const catProducts = allProducts.filter((p) => p.category === cat.slug);
        if (!catProducts.length) return null;
        return (
          <section key={cat.slug} className="mb-14">
            <AnimateIn>
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">{cat.name}</h2>
                <Link href={`/shop/catalog/${cat.slug}`} className="text-sm font-semibold text-stone-600 hover:text-stone-900 flex items-center gap-1">
                  View all <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </AnimateIn>
            <AnimateIn stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {catProducts.slice(0, 4).map((p) => <AnimateInChild key={p.slug}><ProductCard product={p} /></AnimateInChild>)}
            </AnimateIn>
          </section>
        );
      })}

      {allProducts.length === 0 && (
        <div className="text-center py-24 text-stone-400">
          <p className="text-lg mb-2">No products available yet.</p>
          <p className="text-sm">Check back soon.</p>
        </div>
      )}
    </div>
  );
}
