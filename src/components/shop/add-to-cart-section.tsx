"use client";

import { useMemo, useState } from "react";
import { ShoppingBag, Minus, Plus, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { Product, ProductVariant } from "@/src/data/shop/types";
import { formatPrice } from "@/src/data/shop/products";
import { useCartStore } from "@/src/store/cart";

// ── Colour helpers ────────────────────────────────────────────────────────────
const COLOUR_MAP: Record<string, string> = {
  white:"#ffffff", black:"#111111", grey:"#9ca3af", gray:"#9ca3af",
  "light grey":"#d1d5db", "dark grey":"#4b5563", silver:"#c0c0c0",
  charcoal:"#374151", beige:"#d2b48c", cream:"#fffdd0", ivory:"#fffff0",
  oatmeal:"#d6cfc2", sand:"#c2b280", taupe:"#b39c88", natural:"#e8dcc8",
  red:"#ef4444", "dark red":"#991b1b", pink:"#f9a8d4", blush:"#f4a0b0",
  "blush pink":"#f4a0b0", rose:"#fb7185", coral:"#f97316", orange:"#f97316",
  rust:"#b45309", amber:"#f59e0b", mustard:"#ca8a04", yellow:"#facc15",
  gold:"#d4af37", green:"#22c55e", "dark green":"#15803d", olive:"#84844a",
  sage:"#9cac8b", mint:"#a7f3d0", emerald:"#10b981", teal:"#14b8a6",
  blue:"#3b82f6", "navy blue":"#1e3a8a", navy:"#1e3a8a", "royal blue":"#2563eb",
  "light blue":"#93c5fd", "sky blue":"#7dd3fc", "dark blue":"#1e40af",
  purple:"#a855f7", violet:"#8b5cf6", lavender:"#c4b5fd", lilac:"#c084fc",
  brown:"#92400e", chocolate:"#6b3a2a", caramel:"#b5651d", tan:"#d2b48c",
  "storm grey":"#4b5563", "charcoal grey":"#374151", "natural linen":"#e8dcc8",
  "amethyst purple":"#a78bfa", "emerald green":"#10b981",
};

function getHex(opt: ProductVariant, isColour: boolean): string | null {
  if (opt.hex) return opt.hex;
  if (isColour) return COLOUR_MAP[opt.label.toLowerCase().trim()] ?? null;
  return null;
}

function isLight(hex: string): boolean {
  const h = hex.replace("#", "");
  if (h.length < 6) return false;
  const r = parseInt(h.slice(0,2),16), g = parseInt(h.slice(2,4),16), b = parseInt(h.slice(4,6),16);
  return (r*299 + g*587 + b*114)/1000 > 180;
}

function isColourGroup(label: string): boolean {
  return /colou?r/i.test(label);
}

// ── Normalise variants ────────────────────────────────────────────────────────
// Handles the bad data shape where each colour was saved as its own group.
// Merges all groups with the same label, deduplicates options by hex+label,
// and assigns a stable unique key to every option.
interface NormOption extends ProductVariant { _key: string }
interface NormVariant { label: string; options: NormOption[] }

function normalise(raw: Product["variants"]): NormVariant[] {
  // 1. Merge groups with the same label
  const map = new Map<string, ProductVariant[]>();
  for (const v of raw ?? []) {
    if (!map.has(v.label)) map.set(v.label, []);
    map.get(v.label)!.push(...v.options);
  }

  return Array.from(map.entries()).map(([label, options]) => {
    // 2. Deduplicate by hex+label (remove exact duplicates)
    const seen = new Set<string>();
    const deduped: NormOption[] = [];
    options.forEach((o, i) => {
      const sig = `${o.hex ?? ""}_${o.label}`;
      if (!seen.has(sig)) {
        seen.add(sig);
        deduped.push({ ...o, _key: `${label}-${i}-${sig}` });
      }
    });
    return { label, options: deduped };
  });
}

// ── Component ─────────────────────────────────────────────────────────────────
export function AddToCartSection({ product }: { product: Product }) {
  const variants = useMemo(() => normalise(product.variants), [product.variants]);

  // Selection keyed by variant label → selected option _key
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded]       = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  // Build human-readable selectedVariants for the cart (label → option label)
  function buildCartVariants(): Record<string, string> {
    const result: Record<string, string> = {};
    for (const v of variants) {
      const key = selected[v.label];
      if (key) {
        const opt = v.options.find(o => o._key === key);
        if (opt) result[v.label] = opt.label;
      }
    }
    return result;
  }

  function handleAdd() {
    addItem(product, quantity, buildCartVariants());
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  const saving = product.comparePrice ? product.comparePrice - product.price : 0;

  return (
    <div className="space-y-6">

      {/* Price */}
      <div>
        <div className="flex items-baseline gap-3">
          <span className="font-bold text-stone-900 text-3xl">{formatPrice(product.price)}</span>
          {product.comparePrice && (
            <span className="text-lg text-stone-400 line-through">{formatPrice(product.comparePrice)}</span>
          )}
        </div>
        {saving > 0 && (
          <p className="text-sm text-emerald-600 font-semibold mt-1">You save {formatPrice(saving)}</p>
        )}
      </div>

      {/* Variants */}
      {variants.map((variant) => {
        const isColour = isColourGroup(variant.label);
        const selKey   = selected[variant.label];
        const selOpt   = variant.options.find(o => o._key === selKey);

        return (
          <div key={variant.label}>
            {/* Header */}
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <p className="text-sm font-semibold text-stone-700">
                {variant.label}
              </p>
              {selOpt && (() => {
                const hex = getHex(selOpt, isColour);
                return (
                  <>
                    <span
                      className="text-sm font-semibold"
                      style={{ color: hex ? (isLight(hex) ? "#374151" : hex) : "#6b7280" }}
                    >
                      — {selOpt.label}
                    </span>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      selOpt.stock === 0
                        ? "bg-red-50 text-red-600"
                        : selOpt.stock <= 5
                        ? "bg-amber-50 text-amber-700"
                        : "bg-emerald-50 text-emerald-700"
                    }`}>
                      {selOpt.stock === 0 ? "Out of stock" : selOpt.stock <= 5 ? `Only ${selOpt.stock} left` : `${selOpt.stock} in stock`}
                    </span>
                  </>
                );
              })()}
            </div>

            {/* Options — horizontal */}
            <div className="flex flex-row flex-wrap gap-3">
              {variant.options.map((opt) => {
                const isSelected = opt._key === selKey;
                const hex        = getHex(opt, isColour);
                const outOfStock = opt.stock === 0;

                if (hex) {
                  const light = isLight(hex);
                  return (
                    <button
                      key={opt._key}
                      type="button"
                      disabled={outOfStock}
                      onClick={() =>
                        setSelected(s => ({
                          ...s,
                          // clicking the already-selected one deselects it
                          [variant.label]: isSelected ? "" : opt._key,
                        }))
                      }
                      title={opt.label}
                      className={`group flex flex-col items-center gap-1.5 focus-visible:outline-none ${outOfStock ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}`}
                    >
                      <div
                        className={`w-9 h-9 rounded-full border-2 transition-all relative ${
                          isSelected
                            ? light
                              ? "border-stone-700 scale-110 shadow-md"
                              : "border-stone-900 scale-110 shadow-md"
                            : light
                              ? "border-stone-300 hover:border-stone-500"
                              : "border-transparent hover:border-stone-400"
                        } ${!outOfStock ? "group-hover:scale-105" : ""}`}
                        style={{ backgroundColor: hex }}
                      >
                        {isSelected && (
                          <span
                            className="absolute inset-0 flex items-center justify-center rounded-full"
                            style={{ color: light ? "#111" : "#fff" }}
                          >
                            <Check className="w-4 h-4" strokeWidth={3} />
                          </span>
                        )}
                        {outOfStock && (
                          <span className="absolute inset-0 flex items-center justify-center rounded-full overflow-hidden">
                            <div className="w-full h-px bg-stone-500 rotate-45" />
                          </span>
                        )}
                      </div>
                      <span
                        className="text-[11px] font-medium leading-none"
                        style={{ color: isLight(hex) ? "#374151" : hex }}
                      >
                        {opt.label}
                      </span>
                    </button>
                  );
                }

                // Text/size button
                return (
                  <button
                    key={opt._key}
                    type="button"
                    disabled={outOfStock}
                    onClick={() =>
                      setSelected(s => ({
                        ...s,
                        [variant.label]: isSelected ? "" : opt._key,
                      }))
                    }
                    className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all whitespace-nowrap focus-visible:outline-none ${
                      outOfStock
                        ? "border-stone-200 cursor-not-allowed line-through opacity-40"
                        : isSelected
                        ? "border-stone-900 bg-stone-900 text-white"
                        : "border-stone-200 text-stone-700 hover:border-stone-900"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Quantity */}
      {(() => {
        // Find the lowest stock across all selected variants
        const stockLimits = variants
          .map(v => {
            const key = selected[v.label];
            const opt = v.options.find(o => o._key === key);
            return opt ? opt.stock : Infinity;
          })
          .filter(s => s !== Infinity);
        const maxQty = stockLimits.length > 0 ? Math.min(...stockLimits) : Infinity;
        const isOutOfStock = maxQty === 0;

        return (
          <div>
            <p className="text-sm font-semibold text-stone-700 mb-2.5">Quantity</p>
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-stone-200 rounded-xl overflow-hidden">
                <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 text-stone-500 hover:bg-stone-50 transition-colors">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-5 py-3 font-bold text-stone-900 text-base min-w-[3rem] text-center border-x border-stone-200">{quantity}</span>
                <button type="button" onClick={() => setQuantity(q => maxQty !== Infinity ? Math.min(q + 1, maxQty) : q + 1)} className="px-4 py-3 text-stone-500 hover:bg-stone-50 transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              {isOutOfStock ? (
                <span className="text-sm font-semibold text-red-500">Out of stock</span>
              ) : maxQty !== Infinity ? (
                <span className={`text-sm font-semibold ${maxQty <= 5 ? "text-amber-600" : "text-emerald-600"}`}>
                  {maxQty <= 5 ? `Only ${maxQty} left` : `${maxQty} in stock`}
                </span>
              ) : (
                <span className="text-sm text-stone-500">{product.inStock ? "In stock" : "Out of stock"}</span>
              )}
            </div>
          </div>
        );
      })()}

      {/* Add to Cart */}
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={handleAdd}
        disabled={!product.inStock}
        className="w-full flex items-center justify-center gap-2 py-4 px-8 bg-stone-900 font-bold rounded-xl hover:bg-stone-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed text-base"
        style={{ color: "#ffffff" }}
      >
        <AnimatePresence mode="wait">
          {added ? (
            <motion.span key="added" initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }} className="flex items-center gap-2">
              <Check className="w-5 h-5" /> Added to Cart
            </motion.span>
          ) : (
            <motion.span key="add" initial={{ opacity:0, y:-8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }} className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" /> Add to Cart
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {quantity > 1 && (
        <p className="text-sm text-stone-500">Subtotal: <strong className="text-stone-900">{formatPrice(product.price * quantity)}</strong></p>
      )}
    </div>
  );
}
