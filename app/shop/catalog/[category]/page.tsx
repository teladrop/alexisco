export const instant = false;

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ProductCard } from "@/src/components/shop/product-card";
import { AnimateIn, AnimateInChild } from "@/src/components/sections/animate-in";
import { getDbProductsByCategory } from "@/src/lib/shop-db";
import { categories } from "@/src/data/shop/categories";

// Dynamically rendered — no static params
export async function generateMetadata({ params }: PageProps<"/shop/catalog/[category]">): Promise<Metadata> {
  const { category } = await params;
  const cat = categories.find((c) => c.slug === category);
  if (!cat) return {};
  return { title: cat.name, description: cat.description };
}

export default async function CategoryPage({ params }: PageProps<"/shop/catalog/[category]">) {
  const { category } = await params;
  const [catProducts] = await Promise.all([
    getDbProductsByCategory(category),
  ]);
  const cats = categories;

  const cat = cats.find((c) => c.slug === category);
  if (!cat) notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav className="flex items-center gap-1.5 text-xs text-stone-500 mb-8">
        <Link href="/shop" className="hover:text-stone-900">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/shop/catalog" className="hover:text-stone-900">All Products</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-stone-900 font-medium">{cat.name}</span>
      </nav>

      <AnimateIn>
        <div className="mb-10">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mb-2">{cat.name}</h1>
          <p className="text-stone-500 max-w-2xl">{cat.description}</p>
          <p className="text-sm text-stone-400 mt-2">{catProducts.length} product{catProducts.length !== 1 ? "s" : ""}</p>
        </div>
      </AnimateIn>

      {/* Category filter chips */}
      <AnimateIn>
        <div className="flex flex-wrap gap-2 mb-10">
          <Link href="/shop/catalog" className="px-4 py-2 rounded-full border border-stone-200 text-sm font-medium text-stone-600 hover:bg-stone-900 hover:border-stone-900 transition-colors" style={{}}>All</Link>
          {cats.map((c) => (
            <Link key={c.slug} href={`/shop/catalog/${c.slug}`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                c.slug === category
                  ? "bg-stone-900 border border-stone-900"
                  : "border border-stone-200 text-stone-600 hover:border-stone-900"
              }`}
              style={c.slug === category ? { color: "#ffffff" } : {}}>
              {c.name}
            </Link>
          ))}
        </div>
      </AnimateIn>

      {catProducts.length === 0 ? (
        <div className="text-center py-24 text-stone-400">
          <p className="text-lg mb-4">No products in this category yet.</p>
          <Link href="/shop/catalog" className="text-sm text-stone-600 underline">Browse all products</Link>
        </div>
      ) : (
        <AnimateIn stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {catProducts.map((p) => <AnimateInChild key={p.slug}><ProductCard product={p} /></AnimateInChild>)}
        </AnimateIn>
      )}
    </div>
  );
}
