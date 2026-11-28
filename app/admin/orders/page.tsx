export const instant = false;

import { createServiceClient } from "@/src/lib/supabase/server";
import type { ShopOrderRow } from "@/src/lib/supabase/types";
import { ShoppingBag, MapPin, Phone, Mail } from "lucide-react";
import { StatusBadge, AdminPageHeader } from "@/src/components/admin/admin-ui";
import { AdminStatusAction } from "@/src/components/admin/admin-status-action";

interface CartItem {
  quantity: number;
  selectedVariants?: Record<string, string>;
  product: {
    name: string;
    slug: string;
    price: number;
    images: { src: string; alt: string }[];
  };
}

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG", { minimumFractionDigits: 2 });
}

function OrderItems({ items }: { items: CartItem[] }) {
  if (!items.length) return <p className="text-xs text-[#64748B] italic">No items recorded.</p>;
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 items-start">
          {/* Thumbnail */}
          {item.product.images?.[0]?.src && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.product.images[0].src}
              alt={item.product.name}
              className="w-12 h-12 rounded-lg object-cover border border-[#EAF4FC] shrink-0"
            />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[#14243D] leading-tight">{item.product.name}</p>
            {/* Variants */}
            {item.selectedVariants && Object.keys(item.selectedVariants).length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-1">
                {Object.entries(item.selectedVariants).map(([k, v]) => (
                  <span key={k} className="text-[11px] px-2 py-0.5 bg-[#EAF4FC] text-[#082C63] rounded-full font-medium">
                    {k}: {v}
                  </span>
                ))}
              </div>
            )}
            {/* Qty + price */}
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-[#64748B]">Qty: <strong className="text-[#14243D]">{item.quantity}</strong></span>
              <span className="text-xs text-[#64748B]">×</span>
              <span className="text-xs text-[#64748B]">{fmt(item.product.price)}</span>
              <span className="text-xs font-bold text-[#082C63] ml-auto">{fmt(item.product.price * item.quantity)}</span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default async function OrdersPage() {
  const sb = createServiceClient();
  const { data } = await (sb.from("shop_orders" as never) as ReturnType<typeof sb.from>)
    .select("*").order("created_at", { ascending: false });
  const orders = (data ?? []) as ShopOrderRow[];
  const totalRevenue = orders.reduce((s, r) => s + Number(r.total), 0);

  return (
    <div>
      <AdminPageHeader title="Shop Orders" count={orders.length} icon={ShoppingBag}>
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 text-sm">
          <span className="text-emerald-700 font-semibold">Revenue: </span>
          <span className="font-bold text-emerald-800">{fmt(totalRevenue)}</span>
        </div>
      </AdminPageHeader>

      {orders.length === 0 && (
        <p className="text-sm text-[#64748B] py-8 text-center">No orders yet.</p>
      )}

      <div className="space-y-6">
        {orders.map((row) => {
          const items = (Array.isArray(row.items) ? row.items : []) as unknown as CartItem[];
          const itemCount = items.reduce((s, i) => s + i.quantity, 0);

          return (
            <div key={row.id} className="bg-white rounded-2xl border border-[#D1E4F5] overflow-hidden">

              {/* ── Header bar ──────────────────────────────────────── */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-4 bg-[#F7F9FC] border-b border-[#EAF4FC]">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-mono text-xs font-bold text-[#082C63] bg-[#EAF4FC] px-2 py-1 rounded-lg">{row.order_ref}</span>
                  <StatusBadge status={row.status} />
                  <span className="text-xs text-[#64748B]">{new Date(row.created_at).toLocaleDateString("en-GB", { day:"numeric", month:"short", year:"numeric" })}</span>
                  <span className="text-xs text-[#64748B]">{itemCount} item{itemCount !== 1 ? "s" : ""}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-[#082C63]">{fmt(Number(row.total))}</span>
                  <AdminStatusAction id={row.id} table="shop_orders" current={row.status}
                    options={["pending","paid","processing","shipped","delivered","cancelled","refunded"]} />
                </div>
              </div>

              {/* ── Body ────────────────────────────────────────────── */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-[#EAF4FC]">

                {/* Items */}
                <div className="p-4 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B] mb-4">Items Ordered</p>
                  <OrderItems items={items} />

                  {/* Pricing summary */}
                  <div className="mt-4 pt-4 border-t border-[#EAF4FC] space-y-1.5 text-sm">
                    <div className="flex justify-between text-[#64748B]">
                      <span>Subtotal</span>
                      <span>{fmt(Number(row.subtotal))}</span>
                    </div>
                    <div className="flex justify-between text-[#64748B]">
                      <span>Delivery</span>
                      <span>{Number(row.delivery_fee) === 0 ? <span className="text-emerald-600 font-semibold">Free</span> : fmt(Number(row.delivery_fee))}</span>
                    </div>
                    <div className="flex justify-between font-bold text-[#082C63] pt-1 border-t border-[#EAF4FC]">
                      <span>Total Paid</span>
                      <span>{fmt(Number(row.total))}</span>
                    </div>
                  </div>
                </div>

                {/* Customer details */}
                <div className="p-4 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B] mb-4">Customer</p>
                  <div className="space-y-3">
                    <p className="font-semibold text-[#14243D]">{row.first_name} {row.last_name}</p>
                    <div className="flex items-center gap-2 text-sm text-[#64748B]">
                      <Mail className="w-3.5 h-3.5 shrink-0" />
                      <span className="break-all">{row.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#64748B]">
                      <Phone className="w-3.5 h-3.5 shrink-0" />
                      <span>{row.phone}</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-[#64748B]">
                      <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{row.delivery_address}, {row.city}, {row.state}</span>
                    </div>
                  </div>

                  {/* Payment ref */}
                  <div className="mt-6 pt-4 border-t border-[#EAF4FC]">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B] mb-2">Payment Reference</p>
                    <p className="font-mono text-xs text-[#64748B] break-all">{row.paystack_ref}</p>
                  </div>

                  {row.paid_at && (
                    <div className="mt-3">
                      <p className="text-xs text-[#64748B]">
                        Paid at: <strong className="text-[#14243D]">{new Date(row.paid_at).toLocaleString("en-GB")}</strong>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
