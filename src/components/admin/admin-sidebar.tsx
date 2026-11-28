"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/src/lib/supabase/client";
import {
  LayoutDashboard, Mail, CalendarDays, Users, ShoppingBag,
  Package, FileText, Tag, Grid3X3, LogOut, Menu, X, ExternalLink,
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/src/lib/utils";

const nav = [
  { label: "Dashboard",       href: "/admin/dashboard",       icon: LayoutDashboard },
  { label: "Contacts",        href: "/admin/contacts",        icon: Mail },
  { label: "Bookings",        href: "/admin/bookings",        icon: CalendarDays },
  { label: "Applications",    href: "/admin/applications",    icon: Users },
  { label: "Orders",          href: "/admin/orders",          icon: ShoppingBag },
  { label: "Products",        href: "/admin/products",        icon: Package },
  { label: "Shop Categories", href: "/admin/shop-categories", icon: Grid3X3 },
  { label: "Blog Posts",      href: "/admin/blog",            icon: FileText },
  { label: "Blog Categories", href: "/admin/blog/categories", icon: Tag },
];

function NavItems({ pathname, onNavigate }: { pathname: string; onNavigate: () => void }) {
  return (
    <>
      {nav.map(({ label, href, icon: Icon }) => {
        const active = pathname === href || (href !== "/admin/dashboard" && pathname.startsWith(href));
        return (
          <Link key={href} href={href} onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
              active
                ? "bg-[#EAF4FC] text-[#0878D1] font-semibold"
                : "text-[#64748B] hover:bg-[#F7F9FC] hover:text-[#082C63]"
            )}>
            <Icon className="w-4 h-4 shrink-0" />
            {label}
          </Link>
        );
      })}
    </>
  );
}

export function AdminSidebar() {
  const pathname = usePathname();
  const router   = useRouter();
  const [open, setOpen] = useState(false);

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
  }

  // Current page label for mobile top bar
  const current = nav.find((n) => n.href === pathname || (n.href !== "/admin/dashboard" && pathname.startsWith(n.href)));

  return (
    <>
      {/* ── Mobile top bar ───────────────────────────────────────── */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-50 h-14 bg-white border-b border-[#D1E4F5] flex items-center px-4 gap-3 shadow-sm">
        <button
          onClick={() => setOpen(true)}
          className="p-2 rounded-xl border border-[#D1E4F5] text-[#082C63] hover:bg-[#EAF4FC] transition-colors"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <div className="font-serif font-bold text-[#082C63] text-sm leading-none">Admin Portal</div>
          {current && <div className="text-xs text-[#64748B] mt-0.5">{current.label}</div>}
        </div>
      </div>

      {/* ── Mobile overlay ───────────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* ── Mobile drawer ────────────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="lg:hidden fixed left-0 top-0 h-full w-72 max-w-[85vw] z-50 bg-white border-r border-[#D1E4F5] flex flex-col shadow-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#D1E4F5]">
              <div>
                <div className="font-serif font-bold text-[#082C63] text-base leading-none">ALEXIS &amp; CO</div>
                <div className="text-[10px] text-[#64748B] tracking-widest uppercase mt-0.5">Admin Portal</div>
              </div>
              <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-[#F7F9FC] text-[#64748B]">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Nav */}
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
              <NavItems pathname={pathname} onNavigate={() => setOpen(false)} />
            </nav>

            {/* Footer */}
            <div className="px-3 py-4 border-t border-[#D1E4F5] space-y-1">
              <Link href="/" target="_blank" onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-[#64748B] hover:bg-[#F7F9FC] hover:text-[#082C63] transition-colors">
                <ExternalLink className="w-4 h-4" /> View Site
              </Link>
              <button onClick={signOut}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors">
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Desktop sidebar ──────────────────────────────────────── */}
      <div className="hidden lg:flex flex-col w-60 shrink-0 bg-white border-r border-[#D1E4F5] h-screen sticky top-0">
        <div className="px-5 py-5 border-b border-[#D1E4F5]">
          <div className="font-serif font-bold text-[#082C63] text-lg leading-none">ALEXIS &amp; CO</div>
          <div className="text-[10px] text-[#64748B] tracking-widest uppercase mt-0.5">Admin Portal</div>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
          <NavItems pathname={pathname} onNavigate={() => {}} />
        </nav>
        <div className="px-3 py-4 border-t border-[#D1E4F5] space-y-1">
          <Link href="/" target="_blank"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-[#64748B] hover:bg-[#F7F9FC] hover:text-[#082C63] transition-colors">
            <ExternalLink className="w-4 h-4" /> View Site
          </Link>
          <button onClick={signOut}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </div>
    </>
  );
}
