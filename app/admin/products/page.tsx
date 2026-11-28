export const instant = false;

import { createServiceClient } from "@/src/lib/supabase/server";
import type { ShopProductRow } from "@/src/lib/supabase/types";
import Link from "next/link";
import Image from "next/image";
import { Package, Plus } from "lucide-react";
import { AdminPageHeader, StatusBadge } from "@/src/components/admin/admin-ui";
import { AdminDeleteButton } from "@/src/components/admin/admin-delete-button";

export default async function ProductsPage() {
  const sb = createServiceClient();
  const { data } = await (sb.from("shop_products" as never) as ReturnType<typeof sb.from>)
    .select("id, slug, name, category_slug, price, badge, in_stock, published, images")
    .order("created_at", { ascending: false });
  const products = (data ?? []) as ShopProductRow[];

  return (
    <div>
      <AdminPageHeader title="Products" count={products.length} icon={Package}
        action={
          <Link href="/admin/products/new"
            className="flex items-center gap-2 px-4 h-9 sm:h-10 bg-[#082C63] rounded-xl text-sm font-semibold hover:bg-[#0878D1] transition-colors whitespace-nowrap"
            style={{ color: "#ffffff" }}>
            <Plus className="w-4 h-4" /> Add Product
          </Link>
        }
      />

      {/* Info banner when no products in DB yet */}
      {products.length === 0 && (
        <div className="bg-[#EAF4FC] border border-[#D1E4F5] rounded-2xl p-5 mb-6 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1">
            <p className="font-semibold text-[#082C63] text-sm mb-1">No products in database yet</p>
            <p className="text-xs text-[#64748B]">
              The sample products are currently loaded from static files. Click <strong>Seed Sample Products</strong> to copy them into your Supabase database — then you can edit and delete them freely.
            </p>
          </div>
        </div>
      )}
      <div className="lg:hidden space-y-3">
        {products.length === 0 && <p className="text-sm text-[#64748B] py-8 text-center">No products yet.</p>}
        {products.map((p) => {
          const imgs = Array.isArray(p.images) ? p.images as { src?: string; url?: string }[] : [];
          const imgSrc = imgs[0]?.src ?? imgs[0]?.url ?? "";
          return (
            <div key={p.id} className="bg-white rounded-2xl border border-[#D1E4F5] p-4 flex gap-4 items-start">
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-stone-100 relative shrink-0">
                {imgSrc && <Image src={imgSrc} alt={p.name} fill className="object-cover object-top" sizes="56px" unoptimized />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className="font-semibold text-sm text-[#14243D] truncate">{p.name}</p>
                  <StatusBadge status={p.published ? "published" : "draft"} />
                </div>
                <p className="text-xs text-[#64748B] font-mono mb-1">{p.slug}</p>
                <div className="flex items-center gap-2 flex-wrap mb-3">
                  <span className="text-xs text-[#64748B]">{p.category_slug}</span>
                  <span className="text-xs font-bold text-[#082C63]">₦{Number(p.price).toLocaleString()}</span>
                  <StatusBadge status={p.in_stock ? "active" : "cancelled"} />
                  {p.badge && <StatusBadge status={p.badge.toLowerCase()} />}
                </div>
                <div className="flex gap-2">
                  <Link href={`/admin/products/${p.id}`}
                    className="px-3 h-8 text-xs font-semibold border border-[#D1E4F5] rounded-lg text-[#082C63] hover:bg-[#EAF4FC] transition-colors flex items-center">
                    Edit
                  </Link>
                  <AdminDeleteButton id={p.id} table="shop_products" label="Delete" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop table */}
      <div className="hidden lg:block bg-white rounded-2xl border border-[#D1E4F5] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead>
              <tr className="border-b border-[#EAF4FC] bg-[#F7F9FC]">
                {["Image","Name","Category","Price","Stock","Published","Actions"].map((h) => (
                  <th key={h} className="px-4 py-3 text-xs font-semibold text-[#64748B] uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.length === 0 && <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-[#64748B]">No products yet.</td></tr>}
              {products.map((p) => {
                const imgs = Array.isArray(p.images) ? p.images as { src?: string; url?: string }[] : [];
                const imgSrc = imgs[0]?.src ?? imgs[0]?.url ?? "";
                return (
                  <tr key={p.id} className="border-b border-[#EAF4FC] hover:bg-[#F7F9FC] transition-colors">
                    <td className="px-4 py-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-stone-100 relative">
                        {imgSrc && <Image src={imgSrc} alt={p.name} fill className="object-cover object-top" sizes="48px" unoptimized />}
                      </div>
                    </td>
                    <td className="px-4 py-3"><div className="font-medium text-sm text-[#14243D]">{p.name}</div><div className="text-xs text-[#64748B] font-mono">{p.slug}</div>{p.badge && <StatusBadge status={p.badge.toLowerCase()} />}</td>
                    <td className="px-4 py-3 text-sm text-[#64748B]">{p.category_slug}</td>
                    <td className="px-4 py-3 text-sm font-bold text-[#082C63]">₦{Number(p.price).toLocaleString()}</td>
                    <td className="px-4 py-3"><StatusBadge status={p.in_stock ? "active" : "cancelled"} /></td>
                    <td className="px-4 py-3"><StatusBadge status={p.published ? "published" : "draft"} /></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Link href={`/admin/products/${p.id}`} className="px-3 h-8 text-xs font-semibold border border-[#D1E4F5] rounded-lg text-[#082C63] hover:bg-[#EAF4FC] transition-colors flex items-center">Edit</Link>
                        <AdminDeleteButton id={p.id} table="shop_products" label="Delete" />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
