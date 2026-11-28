"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Menu } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/src/components/ui/sheet";
import { cn } from "@/src/lib/utils";
import { navItems } from "@/src/config/navigation";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  return (
    <header className={cn(
      "fixed top-0 inset-x-0 z-50 transition-all duration-300",
      scrolled
        ? "bg-white/95 backdrop-blur-md border-b border-[#D1E4F5] shadow-[0_1px_12px_rgba(8,44,99,0.08)]"
        : "bg-white/90 backdrop-blur-sm"
    )}>
      <div className="container-brand flex h-16 sm:h-18 items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#082C63] flex items-center justify-center">
            <span className="text-white font-bold text-sm font-serif">A</span>
          </div>
          <div className="leading-tight">
            <div className="font-serif font-bold text-[#082C63] text-base sm:text-lg leading-none">ALEXIS</div>
            <div className="text-[9px] sm:text-[10px] text-[#0878D1] font-semibold tracking-widest leading-none">&amp; CO</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) =>
            item.hasDropdown ? (
              <div key={item.title} className="relative"
                onMouseEnter={() => setOpenDropdown(item.title)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className={cn(
                  "flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  pathname.startsWith("/services") ? "text-[#0878D1] font-semibold" : "text-[#14243D] hover:text-[#0878D1] hover:bg-[#EAF4FC]"
                )}>
                  {item.title}
                  <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-200", openDropdown === item.title ? "rotate-180" : "")} />
                </button>
                <AnimatePresence>
                  {openDropdown === item.title && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full left-0 mt-1 w-72 rounded-xl border border-[#D1E4F5] bg-white shadow-xl p-2 z-50"
                    >
                      {item.children?.map((child) => (
                        <Link key={child.href} href={child.href}
                          className="flex flex-col gap-0.5 rounded-lg px-4 py-3 hover:bg-[#EAF4FC] transition-colors group">
                          <span className="text-sm font-semibold text-[#14243D] group-hover:text-[#0878D1]">{child.title}</span>
                          <span className="text-xs text-[#64748B]">{child.description}</span>
                        </Link>
                      ))}
                      <div className="mt-1 border-t border-[#EAF4FC] pt-2 px-2">
                        <Link href="/services" className="block text-xs font-semibold text-[#0878D1] hover:text-[#082C63] py-1">View all services →</Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link key={item.title} href={item.href}
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  pathname === item.href ? "text-[#0878D1] font-semibold" : "text-[#14243D] hover:text-[#0878D1] hover:bg-[#EAF4FC]"
                )}>
                {item.title}
              </Link>
            )
          )}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Button asChild size="default" variant="default">
            <Link href="/book-service">Book a Service</Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <button className="lg:hidden p-2 rounded-md text-[#082C63] hover:bg-[#EAF4FC] transition-colors" aria-label="Open menu">
              <Menu className="h-6 w-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[85vw] max-w-sm p-0 flex flex-col bg-white">
            <SheetHeader className="p-5 pb-4 border-b border-[#EAF4FC]">
              <SheetTitle asChild>
                <Link href="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
                  <div className="w-8 h-8 rounded-lg bg-[#082C63] flex items-center justify-center">
                    <span className="text-white font-bold text-sm">A</span>
                  </div>
                  <div>
                    <div className="font-serif font-bold text-[#082C63] text-base leading-none">ALEXIS</div>
                    <div className="text-[9px] text-[#0878D1] font-semibold tracking-widest leading-none">&amp; CO</div>
                  </div>
                </Link>
              </SheetTitle>
            </SheetHeader>

            <nav className="flex-1 overflow-y-auto p-4 space-y-1">
              {navItems.map((item) =>
                item.hasDropdown ? (
                  <div key={item.title}>
                    <button
                      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                      className="flex w-full items-center justify-between px-4 py-3 rounded-lg text-sm font-medium text-[#14243D] hover:bg-[#EAF4FC] transition-colors"
                    >
                      {item.title}
                      <ChevronDown className={cn("h-4 w-4 transition-transform duration-200 text-[#0878D1]", mobileServicesOpen ? "rotate-180" : "")} />
                    </button>
                    <AnimatePresence>
                      {mobileServicesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden ml-4 mt-1 space-y-1"
                        >
                          {item.children?.map((child) => (
                            <Link key={child.href} href={child.href}
                              className="block px-4 py-2.5 rounded-lg text-sm text-[#64748B] hover:bg-[#EAF4FC] hover:text-[#082C63] transition-colors"
                              onClick={() => setMobileOpen(false)}>
                              {child.title}
                            </Link>
                          ))}
                          <Link href="/services"
                            className="block px-4 py-2.5 rounded-lg text-sm font-semibold text-[#0878D1] hover:bg-[#EAF4FC] transition-colors"
                            onClick={() => setMobileOpen(false)}>
                            All Services
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link key={item.title} href={item.href}
                    className={cn(
                      "block px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                      pathname === item.href ? "bg-[#EAF4FC] text-[#0878D1] font-semibold" : "text-[#14243D] hover:bg-[#EAF4FC] hover:text-[#0878D1]"
                    )}
                    onClick={() => setMobileOpen(false)}>
                    {item.title}
                  </Link>
                )
              )}
            </nav>

            <div className="p-4 border-t border-[#EAF4FC]">
              <Button asChild variant="default" className="w-full" size="lg">
                <Link href="/book-service" onClick={() => setMobileOpen(false)}>Book a Service</Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
