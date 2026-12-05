"use client";

import { useMemo, useState } from "react";
import { ShoppingBag, Minus, Plus, Check, Zap } from "lucide-react";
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

interface NormOption extends ProductVariant { _key: string }
interface NormVariant { label: string; options: NormOption[] }

function normalise(raw: Product["variants"]): NormVariant[] {
  const map = new Map<string, ProductVariant[]>();
  for (const v of raw ?? []) {
    if (!map.has(v.label)) map.set(v.label, []);
    map.get(v.label)!.push(...v.options);
  }
  return Array.from(map.entries()).map(([label, options]) => {
    const seen = new Set<string>();
    const deduped: NormOption[] = [];
    options.forEach((o, i) => {
      const sig = `${o.hex ?? ""}_${o.label}`;
      if (!seen.has(sig)) { seen.add(sig); deduped.push({ ...o, _key: `${label}-${i}-${sig}` }); }
    });
    return { label, options: deduped };
  });
}

export function AddToCartSection({ product }: { product: Product }) {
  const variants = useMemo(() => normalise(product.variants), [product.variants]);
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded]       = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  function buildCartVariants(): Record<string, string> {
    const result: Record<string, string> = {};
    for (const v of variants) {
      const key = selected[v.label];
      if (key) { const opt = v.options.find(o => o._key === key); if (opt) result[v.label] = opt.label; }
    }
    return result;
  }

  function handleAdd() {
    addItem(product, quantity, buildCartVariants());
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  const saving  = product.comparePrice ? product.comparePrice - product.price : 0;
  const savePct = product.comparePrice ? Math.round((saving / product.comparePrice) * 100) : 0;

  // Compute max qty from selected variants
  const stockLimits = variants
    .map(v => { const key = selected[v.label]; const opt = v.options.find(o => o._key === key); return opt ? opt.stock : Infinity; })
    .filter(s => s !== Infinity);
  const maxQty      = stockLimits.length > 0 ? Math.min(...stockLimits) : Infinity;
  const isOutOfStock = maxQty === 0;
  const isLowStock   = maxQty !== Infinity && maxQty > 0 && maxQty <= 5;

  return (
    <div className="space-y-5">

      {/* ── Price ── */}
      <div className="flex items-end gap-3 flex-wrap">
        <span className="font-bold text-stone-900 text-4xl leading-none">{formatPrice(product.price)}</span>
        {product.comparePrice && (
          <div className="flex items-center gap-2 pb-1">
            <span className="text-lg text-stone-400 line-through">{formatPrice(product.comparePrice)}</span>
            <span className="text-xs font-bold bg-red-500 text-white px-2 py-0.5 rounded-full">{savePct}% OFF</span>
          </div>
        )}
      </div>
      {saving > 0 && (
        <div className="flex items-center gap-1.5 -mt-2">
          <Zap className="w-3.5 h-3.5 text-emerald-600" />
          <p className="text-sm text-emerald-600 font-semibold">You save {formatPrice(saving)}</p>
        </div>
      )}

      {/* ── Low stock urgency ── */}
      {isLowStock && (
        <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
          </span>
          <span className="text-sm font-semibold text-amber-700">Only {maxQty} left in stock — order soon</span>
        </div>
      )}

      {/* ── Variants ── */}
      {variants.length > 0 && (
        <div className="rounded-2xl border border-stone-100 bg-stone-50/60 divide-y divide-stone-100 overflow-hidden">
          {variants.map((variant) => {
            const isColour = isColourGroup(variant.label);
            const selKey   = selected[variant.label];
            const selOpt   = variant.options.find(o => o._key === selKey);

            return (
              <div key={variant.label} className="px-4 py-4">
                {/* Label row */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-bold text-stone-800 uppercase tracking-wide">{variant.label}</span>
                  {selOpt && (
                    <span className="text-sm font-semibold text-stone-600">{selOpt.label}</span>
                  )}
                </div>

                {/* Options */}
                <div className="flex flex-row flex-wrap gap-2.5">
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
                          onClick={() => setSelected(s => ({ ...s, [variant.label]: isSelected ? "" : opt._key }))}
                          title={opt.label}
                          className={`group relative focus-visible:outline-none ${outOfStock ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}`}
                        >
                          <div
                            className={`w-10 h-10 rounded-full transition-all duration-150 relative flex items-center justify-center ${
                              isSelected
                                ? "ring-2 ring-offset-2 ring-stone-800 scale-110 shadow-md"
                                : "ring-1 ring-stone-300 hover:ring-stone-500 hover:scale-105"
                            }`}
                            style={{ backgroundColor: hex }}
                          >
                            {isSelected && (
                              <Check className="w-4 h-4 drop-shadow" style={{ color: light ? "#111" : "#fff" }} strokeWidth={3} />
                            )}
                            {outOfStock && (
                              <div className="absolute inset-0 flex items-center justify-center rounded-full overflow-hidden">
                                <div className="w-full h-px bg-stone-500/70 rotate-45" />
                              </div>
                            )}
                          </div>
                          <span className="block text-center text-[10px] font-medium text-stone-500 mt-1 leading-none max-w-[40px] truncate">
                            {opt.label}
                          </span>
                        </button>
                      );
                    }

                    // Text / size pill
                    return (
                      <button
                        key={opt._key}
                        type="button"
                        disabled={outOfStock}
                        onClick={() => setSelected(s => ({ ...s, [variant.label]: isSelected ? "" : opt._key }))}
                        className={`h-10 px-4 rounded-xl text-sm font-semibold border-2 transition-all duration-150 whitespace-nowrap focus-visible:outline-none ${
                          outOfStock
                            ? "border-stone-200 text-stone-300 cursor-not-allowed line-through"
                            : isSelected
                            ? "border-stone-900 bg-stone-900 text-white shadow-sm"
                            : "border-stone-200 bg-white text-stone-700 hover:border-stone-400"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {/* Per-option stock badge */}
                {selOpt && selOpt.stock > 0 && selOpt.stock <= 5 && (
                  <p className="mt-2 text-xs font-semibold text-amber-600">Only {selOpt.stock} left in this option</p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ── Quantity + CTA row ── */}
      <div className="flex items-stretch gap-3">
        {/* Qty stepper */}
        <div className="flex items-center rounded-xl border-2 border-stone-200 overflow-hidden shrink-0">
          <button
            type="button"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-11 flex items-center justify-center text-stone-500 hover:bg-stone-100 hover:text-stone-900 transition-colors h-full"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="w-10 text-center font-bold text-stone-900 text-base">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity(q => maxQty !== Infinity ? Math.min(q + 1, maxQty) : q + 1)}
            className="w-11 flex items-center justify-center text-stone-500 hover:bg-stone-100 hover:text-stone-900 transition-colors h-full"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Add to cart */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleAdd}
          disabled={!product.inStock || isOutOfStock}
          className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-stone-900 font-bold rounded-xl hover:bg-stone-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed text-base"
          style={{ color: "#ffffff" }}
        >
          <AnimatePresence mode="wait">
            {added ? (
              <motion.span key="added" initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }} className="flex items-center gap-2">
                <Check className="w-5 h-5" /> Added to Cart
              </motion.span>
            ) : (
              <motion.span key="add" initial={{ opacity:0, y:-8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }} className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                {isOutOfStock ? "Out of Stock" : `Add to Cart${quantity > 1 ? ` — ${formatPrice(product.price * quantity)}` : ""}`}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

    </div>
  );
}
