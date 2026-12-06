export const instant = false;

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Star, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { ProductImageCarousel } from "@/src/components/shop/product-image-carousel";
import { AddToCartSection } from "@/src/components/shop/add-to-cart-section";
import { ProductCard } from "@/src/components/shop/product-card";
import { AnimateIn } from "@/src/components/sections/animate-in";
import { getDbProductBySlug, getDbProducts } from "@/src/lib/shop-db";
import { categories } from "@/src/data/shop/categories";

// Pages are dynamically rendered — no static params needed
export async function generateMetadata({ params }: PageProps<"/shop/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getDbProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.tagline,
    openGraph: { images: product.images[0] ? [{ url: product.images[0].src }] : [] },
  };
}

export default async function ProductPage({ params }: PageProps<"/shop/products/[slug]">) {
  const { slug } = await params;
  const [product, allProducts] = await Promise.all([
    getDbProductBySlug(slug),
    getDbProducts(),
  ]);
  const cats = categories;
  if (!product) notFound();

  const cat     = cats.find((c) => c.slug === product.category);
  const related = allProducts.filter((p) => product.related.includes(p.slug)).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-stone-500 mb-8 flex-wrap">
        <Link href="/shop" className="hover:text-stone-900">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/shop/catalog" className="hover:text-stone-900">Products</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        {cat && <Link href={`/shop/catalog/${cat.slug}`} className="hover:text-stone-900">{cat.name}</Link>}
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-stone-900 font-medium line-clamp-1">{product.name}</span>
      </nav>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-16">
        <AnimateIn>
          <ProductImageCarousel images={product.images} />
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <div>
            {product.badge && (
              <div className="flex flex-wrap gap-2 mb-4">
                {product.badge.split(",").map((b) => b.trim()).filter(Boolean).map((b) => (
                  <span key={b} className={`inline-block text-xs font-bold px-3 py-1 rounded-full ${
                    b === "Bestseller" ? "bg-amber-100 text-amber-700"
                    : b === "New"     ? "bg-emerald-100 text-emerald-700"
                    :                   "bg-red-100 text-red-700"
                  }`}>{b}</span>
                ))}
              </div>
            )}
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mb-2 leading-tight">{product.name}</h1>
            <p className="text-stone-500 text-base mb-4">{product.tagline}</p>

            <div className="flex items-center gap-2 mb-6">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? "text-amber-400 fill-amber-400" : "text-stone-200 fill-stone-200"}`} />
                ))}
              </div>
              <span className="text-sm font-semibold text-stone-700">{product.rating}</span>
              <span className="text-sm text-stone-400">({product.reviewCount} reviews)</span>
            </div>

            <p className="text-stone-600 leading-relaxed mb-6 text-sm sm:text-base">{product.description}</p>

            <AddToCartSection product={product} />

            <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-stone-100">
              {[
                { icon: Truck,       label: "Nationwide Delivery" },
                { icon: RotateCcw,   label: "30-Day Returns" },
                { icon: ShieldCheck, label: "Secure Checkout" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 text-center">
                  <Icon className="w-5 h-5 text-stone-500" />
                  <span className="text-xs text-stone-500 font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimateIn>
      </div>

      {/* Features + Specs */}
      {product.specs && product.specs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 items-start">
          <AnimateIn>
            <div className="bg-stone-50 rounded-2xl p-6 sm:p-8">
              <h2 className="font-serif text-xl font-bold text-stone-900 mb-5">Features</h2>
              <ul className="space-y-3">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-stone-600">
                    <div className="w-5 h-5 rounded-full bg-stone-200 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-stone-700" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <div className="bg-stone-50 rounded-2xl p-6 sm:p-8">
              <h2 className="font-serif text-xl font-bold text-stone-900 mb-5">Specifications</h2>
              <dl className="space-y-3">
                {product.specs.map(({ label, value }) => (
                  <div key={label} className="flex justify-between gap-4 text-sm border-b border-stone-200 pb-3 last:border-0 last:pb-0">
                    <dt className="text-stone-500 font-medium">{label}</dt>
                    <dd className="text-stone-900 font-semibold text-right">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </AnimateIn>
        </div>
      ) : (
        <AnimateIn>
          <div className="bg-stone-50 rounded-2xl p-6 sm:p-8 mb-10 max-w-2xl">
            <h2 className="font-serif text-xl font-bold text-stone-900 mb-5">Features</h2>
            <ul className="space-y-3">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-stone-600">
                  <div className="w-5 h-5 rounded-full bg-stone-200 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-stone-700" />
                  </div>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </AnimateIn>
      )}

      {/* Related products */}
      {related.length > 0 && (
        <section>
          <AnimateIn>
            <h2 className="font-serif text-2xl font-bold text-stone-900 mb-8">You May Also Like</h2>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
