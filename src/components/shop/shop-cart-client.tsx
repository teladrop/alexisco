"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, ArrowRight } from "lucide-react";
import { useCartStore } from "@/src/store/cart";
import { formatPrice } from "@/src/data/shop/products";

export function ShopCartClient() {
  const { items, removeItem, updateQuantity, total } = useCartStore();
  const cartTotal = total();
  const delivery = cartTotal > 50000 ? 0 : 2500;

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-9 h-9 text-stone-400" />
        </div>
        <h1 className="font-serif text-2xl font-bold text-stone-900 mb-3">Your cart is empty</h1>
        <p className="text-stone-500 mb-8">Add some beautiful pieces to get started.</p>
        <Link href="/shop/catalog" className="inline-flex items-center gap-2 px-8 py-3.5 bg-stone-900 font-semibold rounded-xl hover:bg-stone-700 transition-colors" style={{ color: "#ffffff" }}>
          Continue Shopping <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <Link href="/shop/catalog" className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-stone-900 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" /> Continue Shopping
        </Link>
        <h1 className="font-serif text-3xl font-bold text-stone-900">Your Cart</h1>
        <p className="text-stone-500 mt-1">{items.length} item{items.length !== 1 ? "s" : ""}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.product.slug} className="flex gap-5 p-5 bg-white rounded-2xl border border-stone-100 shadow-sm">
              <Link href={`/shop/products/${item.product.slug}`} className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-stone-100">
                <Image src={item.product.images[0].src} alt={item.product.name} fill className="object-cover" sizes="112px" />
              </Link>
              <div className="flex-1 min-w-0">
                <Link href={`/shop/products/${item.product.slug}`}>
                  <h3 className="font-semibold text-stone-900 leading-snug hover:text-stone-600 transition-colors line-clamp-2">{item.product.name}</h3>
                </Link>
                {item.selectedVariants && Object.entries(item.selectedVariants).map(([k, v]) => (
                  <p key={k} className="text-xs text-stone-500 mt-0.5">{k}: {v}</p>
                ))}
                <p className="font-bold text-stone-900 mt-2">{formatPrice(item.product.price)}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden">
                    <button onClick={() => updateQuantity(item.product.slug, item.quantity - 1)} className="px-3 py-2 text-stone-500 hover:bg-stone-50 transition-colors">
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-4 py-2 font-semibold text-stone-900 text-sm border-x border-stone-200 min-w-[2.5rem] text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product.slug, item.quantity + 1)} className="px-3 py-2 text-stone-500 hover:bg-stone-50 transition-colors">
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <button onClick={() => removeItem(item.product.slug)} className="p-2 text-stone-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="text-right hidden sm:block shrink-0">
                <p className="font-bold text-stone-900 text-lg">{formatPrice(item.product.price * item.quantity)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 sticky top-24">
            <h2 className="font-serif text-xl font-bold text-stone-900 mb-5">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-900">{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Delivery</span>
                <span className={`font-semibold ${delivery === 0 ? "text-emerald-600" : "text-stone-900"}`}>
                  {delivery === 0 ? "Free" : formatPrice(delivery)}
                </span>
              </div>
              {delivery > 0 && (
                <p className="text-xs text-stone-400">Free delivery on orders over {formatPrice(50000)}</p>
              )}
              <div className="border-t border-stone-100 pt-3 flex justify-between">
                <span className="font-bold text-stone-900 text-base">Total</span>
                <span className="font-bold text-stone-900 text-xl">{formatPrice(cartTotal + delivery)}</span>
              </div>
            </div>
            <Link href="/shop/checkout" className="mt-6 block w-full py-4 bg-stone-900 text-center font-bold rounded-xl hover:bg-stone-700 transition-colors text-base" style={{ color: "#ffffff" }}>
              Proceed to Checkout
            </Link>
            <p className="text-xs text-stone-400 text-center mt-3">Secure payment via Paystack</p>
          </div>
        </div>
      </div>
    </div>
  );
}
