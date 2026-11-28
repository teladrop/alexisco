export const instant = false;

import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { CheckCircle2, Package, ArrowRight } from "lucide-react";

export const metadata: Metadata = { title: "Order Confirmed | Casa Haven" };

function OrderSuccessContent({ paymentRef }: { paymentRef?: string }) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <div className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-8">
        <CheckCircle2 className="w-12 h-12 text-emerald-600" />
      </div>

      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mb-4">Order Confirmed!</h1>
      <p className="text-stone-600 text-lg mb-3">
        Thank you for shopping with Casa Haven. Your payment was successful and your order is now being processed.
      </p>

      {paymentRef && (
        <div className="inline-block bg-stone-50 border border-stone-200 rounded-2xl px-6 py-4 my-6">
          <p className="text-xs text-stone-500 font-medium uppercase tracking-wider mb-1">Payment Reference</p>
          <p className="font-mono font-bold text-stone-900 text-lg">{paymentRef}</p>
          <p className="text-xs text-stone-400 mt-1">Keep this for your records</p>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 mt-6 text-left">
        <h2 className="font-serif text-lg font-bold text-stone-900 mb-4">What Happens Next</h2>
        <div className="space-y-4">
          {[
            { icon: CheckCircle2, title: "Order Confirmed",  desc: "We have received and confirmed your payment." },
            { icon: Package,      title: "Order Processing", desc: "Your items will be packed and prepared for dispatch within 1–2 business days." },
            { icon: ArrowRight,   title: "Delivery",         desc: "Your order will be delivered to your address. You will be contacted with delivery updates." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex gap-4 items-start">
              <div className="w-9 h-9 rounded-full bg-stone-100 flex items-center justify-center shrink-0 mt-0.5">
                <Icon className="w-4 h-4 text-stone-600" />
              </div>
              <div>
                <p className="font-semibold text-stone-900 text-sm">{title}</p>
                <p className="text-sm text-stone-500">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
        <Link
          href="/shop/catalog"
          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-stone-900 font-semibold rounded-xl hover:bg-stone-700 transition-colors"
          style={{ color: "#ffffff" }}
        >
          Continue Shopping <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/shop"
          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border-2 border-stone-200 font-semibold rounded-xl hover:bg-stone-50 transition-colors"
          style={{ color: "#44403c" }}
        >
          Back to Store
        </Link>
      </div>
    </div>
  );
}

async function OrderSuccessResolver({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const params = await searchParams;
  return <OrderSuccessContent paymentRef={params.ref} />;
}

export default function OrderSuccessPage({ searchParams }: PageProps<"/shop/order-success">) {
  return (
    <Suspense fallback={
      <div className="py-24 text-center text-stone-400">
        <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-4 animate-pulse">
          <CheckCircle2 className="w-8 h-8 text-stone-300" />
        </div>
        <p>Loading your order confirmation…</p>
      </div>
    }>
      <OrderSuccessResolver searchParams={searchParams as Promise<Record<string, string>>} />
    </Suspense>
  );
}
