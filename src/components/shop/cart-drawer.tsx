"use client";

import Link from "next/link";
import Image from "next/image";
import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useCartStore } from "@/src/store/cart";
import { formatPrice } from "@/src/data/shop/products";

const WHITE: React.CSSProperties = { color: "#ffffff" };
const DARK:  React.CSSProperties = { color: "#1c1917" };

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, total } = useCartStore();
  const cartTotal = total();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
            onClick={closeCart}
          />
          <motion.div
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md z-50 bg-white shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between p-5 border-b border-stone-100">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-stone-700" />
                <h2 className="font-serif text-lg font-bold text-stone-900">Your Cart</h2>
                {items.length > 0 && <span className="text-sm text-stone-500">({items.length})</span>}
              </div>
              <button onClick={closeCart} className="p-2 rounded-lg hover:bg-stone-100 transition-colors text-stone-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center px-8">
                  <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center">
                    <ShoppingBag className="w-7 h-7 text-stone-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-stone-700 mb-1">Your cart is empty</p>
                    <p className="text-sm text-stone-500">Add some beautiful pieces to get started.</p>
                  </div>
                  <button onClick={closeCart} style={WHITE} className="mt-2 px-6 py-2.5 bg-stone-900 text-sm font-semibold rounded-lg hover:bg-stone-700 transition-colors">
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="p-4 space-y-4">
                  {items.map((item) => (
                    <div key={item.product.slug} className="flex gap-4 p-3 bg-stone-50 rounded-xl">
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-stone-200">
                        <Image src={item.product.images[0].src} alt={item.product.name} fill className="object-cover object-top" sizes="80px" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-stone-900 text-sm leading-tight line-clamp-2 mb-1">{item.product.name}</h3>
                        {item.selectedVariants && Object.entries(item.selectedVariants).map(([k, v]) => (
                          <p key={k} className="text-xs text-stone-500">{k}: {v}</p>
                        ))}
                        <p className="font-bold text-stone-900 mt-1">{formatPrice(item.product.price)}</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2 bg-white border border-stone-200 rounded-lg px-2 py-1">
                            <button onClick={() => updateQuantity(item.product.slug, item.quantity - 1)} className="text-stone-500 hover:text-stone-900">
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-sm font-semibold text-stone-900 w-5 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.product.slug, item.quantity + 1)} className="text-stone-500 hover:text-stone-900">
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <button onClick={() => removeItem(item.product.slug)} className="text-stone-400 hover:text-red-500 transition-colors p-1">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-5 border-t border-stone-100 space-y-3 bg-white">
                <div className="flex justify-between items-center">
                  <span className="text-stone-600 font-medium">Subtotal</span>
                  <span className="font-bold text-stone-900 text-lg">{formatPrice(cartTotal)}</span>
                </div>
                <p className="text-xs text-stone-500">Shipping calculated at checkout</p>
                <Link href="/shop/checkout" onClick={closeCart}
                  style={WHITE}
                  className="block w-full bg-stone-900 text-center font-semibold py-3.5 rounded-xl hover:bg-stone-700 transition-colors">
                  Proceed to Checkout
                </Link>
                <Link href="/shop/cart" onClick={closeCart}
                  style={DARK}
                  className="block w-full border border-stone-200 text-center font-medium py-3 rounded-xl hover:bg-stone-50 transition-colors text-sm">
                  View Full Cart
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
