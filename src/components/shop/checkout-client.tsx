"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, ShieldCheck, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import { useCartStore } from "@/src/store/cart";
import { formatPrice } from "@/src/data/shop/products";

const schema = z.object({
  firstName:  z.string().min(2, "First name required"),
  lastName:   z.string().min(2, "Last name required"),
  email:      z.string().email("Valid email required"),
  phone:      z.string().min(10, "Phone number required"),
  address:    z.string().min(5, "Delivery address required"),
  city:       z.string().min(2, "City required"),
  state:      z.string().min(2, "State required"),
});

type FormData = z.infer<typeof schema>;

const nigerianStates = ["Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno","Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","FCT — Abuja","Gombe","Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos","Nasarawa","Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto","Taraba","Yobe","Zamfara"];

// Extend window to include MonnifySDK
declare global {
  interface Window {
    MonnifySDK?: {
      initialize: (options: MonnifyOptions) => void;
    };
  }
}

interface MonnifyOptions {
  amount: number;
  currency: string;
  reference: string;
  customerFullName: string;
  customerEmail: string;
  apiKey: string;
  contractCode: string;
  paymentDescription: string;
  metadata?: Record<string, unknown>;
  onLoadStart?: () => void;
  onLoadComplete?: () => void;
  onComplete: (response: MonnifyResponse) => void;
  onClose: (data: { responseCode?: string }) => void;
}

interface MonnifyResponse {
  paymentReference: string;         // the transaction reference
  transactionReference: string;     // Monnify's own reference
  paymentStatus: "PAID" | "PENDING" | "FAILED" | "OVERPAID" | "PARTIALLY_PAID";
  amountPaid: number;
}

function loadMonnifyScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.MonnifySDK) { resolve(); return; }
    const existing = document.getElementById("monnify-sdk");
    if (existing) { existing.addEventListener("load", () => resolve()); return; }
    const script = document.createElement("script");
    script.id = "monnify-sdk";
    script.src = "https://sdk.monnify.com/plugin/monnify.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Monnify SDK"));
    document.body.appendChild(script);
  });
}

export function CheckoutClient() {
  const { items, total, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [sdkReady, setSdkReady] = useState(false);
  const router = useRouter();
  const cartTotal  = total();
  const delivery   = cartTotal > 50000 ? 0 : 2500;
  const grandTotal = cartTotal + delivery;

  // Pre-load the SDK as soon as the checkout page mounts
  useEffect(() => {
    loadMonnifyScript()
      .then(() => setSdkReady(true))
      .catch((err) => console.error("[Monnify] SDK load error:", err));
  }, []);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    if (items.length === 0) { toast.error("Your cart is empty."); return; }
    setLoading(true);

    try {
      // Ensure SDK is loaded
      if (!window.MonnifySDK) {
        await loadMonnifyScript();
      }
      if (!window.MonnifySDK) {
        throw new Error("Monnify SDK unavailable");
      }

      // Unique reference per transaction
      const reference = `ALEXIS-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

      window.MonnifySDK.initialize({
        amount:             grandTotal,
        currency:           "NGN",
        reference,
        customerFullName:   `${data.firstName} ${data.lastName}`,
        customerEmail:      data.email,
        apiKey:             process.env.NEXT_PUBLIC_MONNIFY_API_KEY ?? "",
        contractCode:       process.env.NEXT_PUBLIC_MONNIFY_CONTRACT_CODE ?? "",
        paymentDescription: `Order from Alexis & Co`,
        metadata: {
          phone:    data.phone,
          address:  data.address,
          city:     data.city,
          state:    data.state,
        },

        onComplete: async (response) => {
          if (response.paymentStatus !== "PAID") {
            toast.error("Payment was not completed. Please try again.");
            setLoading(false);
            return;
          }

          try {
            await fetch("/api/shop/verify-payment", {
              method:  "POST",
              headers: { "Content-Type": "application/json" },
              body:    JSON.stringify({
                transactionReference: response.transactionReference,
                paymentReference:     response.paymentReference,
                orderData:            data,
                items,
                total:                grandTotal,
              }),
            });
          } catch (err) {
            console.error("[checkout] Verification request failed:", err);
          }

          clearCart();
          router.push(`/shop/order-success?ref=${response.paymentReference}`);
        },

        onClose: (closeData) => {
          if (closeData?.responseCode !== "PAID") {
            setLoading(false);
            toast("Payment cancelled.");
          }
        },
      });
    } catch (err) {
      console.error(err);
      toast.error("Failed to initialise payment. Please try again.");
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <p className="text-stone-500 mb-6">Your cart is empty.</p>
        <Link href="/shop/catalog" className="px-8 py-3.5 bg-stone-900 font-semibold rounded-xl hover:bg-stone-700 transition-colors" style={{ color: "#ffffff" }}>Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <Link href="/shop/cart" className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-stone-900 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" /> Back to Cart
        </Link>
        <h1 className="font-serif text-3xl font-bold text-stone-900">Checkout</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Contact */}
            <div className="bg-white rounded-2xl border border-stone-100 p-6 shadow-sm">
              <h2 className="font-serif text-lg font-bold text-stone-900 mb-5">Contact Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="First Name" error={errors.firstName?.message}>
                  <input {...register("firstName")} placeholder="First name" className="w-full h-11 px-4 rounded-xl border border-stone-200 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-stone-900" />
                </Field>
                <Field label="Last Name" error={errors.lastName?.message}>
                  <input {...register("lastName")} placeholder="Last name" className="w-full h-11 px-4 rounded-xl border border-stone-200 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-stone-900" />
                </Field>
                <Field label="Email" error={errors.email?.message}>
                  <input {...register("email")} type="email" placeholder="your@email.com" className="w-full h-11 px-4 rounded-xl border border-stone-200 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-stone-900" />
                </Field>
                <Field label="Phone" error={errors.phone?.message}>
                  <input {...register("phone")} type="tel" placeholder="080 0000 0000" className="w-full h-11 px-4 rounded-xl border border-stone-200 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-stone-900" />
                </Field>
              </div>
            </div>

            {/* Delivery */}
            <div className="bg-white rounded-2xl border border-stone-100 p-6 shadow-sm">
              <h2 className="font-serif text-lg font-bold text-stone-900 mb-5">Delivery Address</h2>
              <div className="space-y-4">
                <Field label="Street Address" error={errors.address?.message}>
                  <input {...register("address")} placeholder="House number, street name" className="w-full h-11 px-4 rounded-xl border border-stone-200 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-stone-900" />
                </Field>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="City" error={errors.city?.message}>
                    <input {...register("city")} placeholder="City" className="w-full h-11 px-4 rounded-xl border border-stone-200 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-stone-900" />
                  </Field>
                  <Field label="State" error={errors.state?.message}>
                    <select {...register("state")} className="w-full h-11 px-4 rounded-xl border border-stone-200 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-stone-900 bg-white">
                      <option value="">Select state</option>
                      {nigerianStates.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </Field>
                </div>
              </div>
            </div>
          </div>

          {/* Summary + Pay */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 sticky top-24 space-y-5">
              <h2 className="font-serif text-lg font-bold text-stone-900">Order Summary</h2>

              {/* Items */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.product.slug} className="flex gap-3 items-center">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-stone-100 shrink-0">
                      <Image src={item.product.images[0].src} alt={item.product.name} fill className="object-cover" sizes="48px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-stone-800 line-clamp-1">{item.product.name}</p>
                      <p className="text-xs text-stone-500">×{item.quantity}</p>
                    </div>
                    <p className="text-sm font-bold text-stone-900 shrink-0">{formatPrice(item.product.price * item.quantity)}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-stone-100 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-stone-600"><span>Subtotal</span><span className="font-semibold text-stone-900">{formatPrice(cartTotal)}</span></div>
                <div className="flex justify-between text-stone-600"><span>Delivery</span><span className={`font-semibold ${delivery === 0 ? "text-emerald-600" : "text-stone-900"}`}>{delivery === 0 ? "Free" : formatPrice(delivery)}</span></div>
                <div className="flex justify-between pt-2 border-t border-stone-100">
                  <span className="font-bold text-stone-900">Total</span>
                  <span className="font-bold text-stone-900 text-lg">{formatPrice(grandTotal)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{ color: "#ffffff" }}
                className="w-full flex items-center justify-center gap-2 py-4 bg-stone-900 font-bold rounded-xl hover:bg-stone-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed text-base"
              >
                {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Processing...</> : <>Pay {formatPrice(grandTotal)}</>}
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-stone-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Secured by Monnify — 256-bit SSL</span>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-stone-700">{label}</label>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
