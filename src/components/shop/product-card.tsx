"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Star } from "lucide-react";
import { motion } from "motion/react";
import type { Product } from "@/src/data/shop/types";
import { formatPrice } from "@/src/data/shop/products";
import { useCartStore } from "@/src/store/cart";

const badgeColour: Record<string, string> = {
  Bestseller: "bg-amber-500",
  New:        "bg-emerald-600",
  Sale:       "bg-red-600",
};

function BadgePills({ badge }: { badge?: string | null }) {
  if (!badge) return null;
  const badges = badge.split(",").map((b) => b.trim()).filter(Boolean);
  if (badges.length === 0) return null;
  return (
    <div className="absolute top-3 left-3 flex flex-col gap-1">
      {badges.map((b) => (
        <span
          key={b}
          className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${badgeColour[b] ?? "bg-stone-800"}`}
          style={{ color: "#ffffff" }}
        >
          {b}
        </span>
      ))}
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="group bg-white rounded-2xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col"
    >
      <Link href={`/shop/products/${product.slug}`} className="relative overflow-hidden aspect-square bg-stone-50 block">
        <Image
          src={product.images[0].src}
          alt={product.images[0].alt}
          fill
          className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
        />
        <BadgePills badge={product.badge} />
        {!product.inStock && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="text-sm font-semibold text-stone-500 bg-white px-3 py-1 rounded-full border border-stone-200">Out of Stock</span>
          </div>
        )}
      </Link>

      <div className="flex flex-col flex-1 p-4">
        <div className="flex items-center gap-1 mb-1.5">
          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span className="text-xs font-semibold text-stone-700">{product.rating}</span>
          <span className="text-xs text-stone-400">({product.reviewCount})</span>
        </div>
        <Link href={`/shop/products/${product.slug}`}>
          <h3 className="font-semibold text-stone-900 text-sm sm:text-base leading-snug mb-1 group-hover:text-stone-600 transition-colors line-clamp-2">{product.name}</h3>
        </Link>
        <p className="text-xs text-stone-500 line-clamp-2 mb-3 flex-1">{product.tagline}</p>
        <div className="flex items-center justify-between gap-2 mt-auto">
          <div>
            <span className="font-bold text-stone-900 text-base">{formatPrice(product.price)}</span>
            {product.comparePrice && (
              <span className="text-xs text-stone-400 line-through ml-2">{formatPrice(product.comparePrice)}</span>
            )}
          </div>
          <button
            onClick={() => addItem(product)}
            disabled={!product.inStock}
            className="p-2 rounded-xl bg-stone-900 hover:bg-stone-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ color: "#ffffff" }}
            aria-label="Add to cart"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
