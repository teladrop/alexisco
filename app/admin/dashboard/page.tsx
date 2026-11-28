export const instant = false;

import { createServiceClient } from "@/src/lib/supabase/server";
import type { ShopOrderRow, ContactEnquiryRow, BookingRequestRow, JobApplicationRow } from "@/src/lib/supabase/types";
import { Mail, CalendarDays, Users, ShoppingBag, Package, FileText } from "lucide-react";
import Link from "next/link";

export default async function AdminDashboardPage() {
  const sb = createServiceClient();

  async function rows<T>(table: string, cols: string): Promise<T[]> {
    const { data } = await (sb.from(table as never) as ReturnType<typeof sb.from>).select(cols);
    return (data ?? []) as T[];
  }
  async function countTable(table: string): Promise<number> {
    const { count } = await (sb.from(table as never) as ReturnType<typeof sb.from>)
      .select("*", { count: "exact", head: true });
    return count ?? 0;
  }

  const [contactRows, bookingRows, appRows, orderRows, prodCount, postCount] = await Promise.all([
    rows<ContactEnquiryRow>("contact_enquiries", "id, status"),
    rows<BookingRequestRow>("booking_requests", "id, status"),
    rows<JobApplicationRow>("job_applications", "id, status"),
    rows<ShopOrderRow>("shop_orders", "id, status, total"),
    countTable("shop_products"),
    countTable("blog_posts"),
  ]);

  const newContacts  = contactRows.filter((r) => r.status === "new").length;
  const pendingBooks = bookingRows.filter((r) => r.status === "pending").length;
  const newApps      = appRows.filter((r) => r.status === "received").length;
  const totalRevenue = orderRows.reduce((s, r) => s + Number(r.total), 0);

  const stats = [
    { label: "New Contacts",     badge: newContacts,   total: contactRows.length, icon: Mail,         href: "/admin/contacts",     color: "bg-blue-50 text-blue-600" },
    { label: "Pending Bookings", badge: pendingBooks,  total: bookingRows.length, icon: CalendarDays, href: "/admin/bookings",     color: "bg-amber-50 text-amber-600" },
    { label: "New Applications", badge: newApps,       total: appRows.length,     icon: Users,        href: "/admin/applications", color: "bg-purple-50 text-purple-600" },
    { label: "Total Orders",     badge: 0,             total: orderRows.length,   icon: ShoppingBag,  href: "/admin/orders",       color: "bg-emerald-50 text-emerald-600" },
    { label: "Products",         badge: 0,             total: prodCount,          icon: Package,      href: "/admin/products",     color: "bg-rose-50 text-rose-600" },
    { label: "Blog Posts",       badge: 0,             total: postCount,          icon: FileText,     href: "/admin/blog",         color: "bg-indigo-50 text-indigo-600" },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-[#082C63]">Dashboard</h1>
        <p className="text-[#64748B] text-sm mt-1">Welcome back. Here&apos;s what&apos;s happening.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
        {stats.map(({ label, badge, total, icon: Icon, href, color }) => (
          <Link key={label} href={href}
            className="bg-white rounded-2xl border border-[#D1E4F5] p-4 hover:shadow-md transition-shadow group">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
                <Icon className="w-4 h-4" />
              </div>
              {badge > 0 && (
                <span className="text-[10px] font-bold bg-red-500 px-1.5 py-0.5 rounded-full" style={{ color: "#fff" }}>
                  {badge} new
                </span>
              )}
            </div>
            <div className="font-bold text-xl sm:text-2xl text-[#082C63]">{total}</div>
            <div className="text-xs sm:text-sm text-[#64748B] mt-0.5 group-hover:text-[#0878D1] transition-colors leading-tight">{label}</div>
          </Link>
        ))}
      </div>

      {/* Revenue */}
      <div className="bg-white rounded-2xl border border-[#D1E4F5] p-5 mb-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B] mb-1">Total Revenue (Casa Haven)</p>
        <p className="text-2xl sm:text-3xl font-bold text-[#082C63]">
          ₦{totalRevenue.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
        </p>
        <p className="text-sm text-[#64748B] mt-1">From {orderRows.length} confirmed order{orderRows.length !== 1 ? "s" : ""}</p>
      </div>

      {/* Quick links */}
      <h2 className="font-semibold text-[#082C63] mb-3 text-sm">Quick Actions</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Add Product",   href: "/admin/products/new", icon: Package },
          { label: "Write Post",    href: "/admin/blog/new",     icon: FileText },
          { label: "View Orders",   href: "/admin/orders",       icon: ShoppingBag },
          { label: "View Bookings", href: "/admin/bookings",     icon: CalendarDays },
        ].map(({ label, href, icon: Icon }) => (
          <Link key={label} href={href}
            className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-white border border-[#D1E4F5] rounded-xl hover:border-[#0878D1] hover:shadow-sm transition-all">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#EAF4FC] flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4 text-[#0878D1]" />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-[#14243D] leading-tight">{label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
