import type { Metadata } from "next";
import { PageLayout } from "@/src/components/layout/page-layout";
import { AnimateIn } from "@/src/components/sections/animate-in";
import { BookingForm } from "@/src/components/forms/booking-form";
import { services } from "@/src/data/services";
import { CheckCircle2, CalendarCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Book a Service",
  description: "Request a professional cleaning or property care service from Alexis & Co.",
};

export default function BookServicePage() {
  return (
    <PageLayout>

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative bg-gradient-to-br from-[#082C63] via-[#0a3a7a] to-[#0878D1] overflow-hidden py-14 sm:py-20">
        {/* Decorative circles */}
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-white/5 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#0878D1]/20 blur-3xl pointer-events-none" />

        <div className="container-brand relative z-10 text-center">
          {/* Eyebrow pill */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 mb-5">
            <CalendarCheck className="w-3.5 h-3.5 text-[#93B8D8]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#93B8D8]">
              Book a Service
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-3xl mx-auto">
            Request a Professional Service
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#93B8D8] max-w-xl mx-auto leading-relaxed">
            Fill out the form below and our team will confirm your booking with full details.
          </p>
        </div>
      </section>

      {/* ── Content ──────────────────────────────────────────────────── */}
      <section className="section-py bg-white">
        <div className="container-brand grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Sidebar — desktop: left col | mobile: hidden here, shown below form */}
          <AnimateIn className="hidden lg:block">
            <SidebarCards />
          </AnimateIn>

          {/* Form — always col-span-2 on desktop */}
          <AnimateIn delay={0.1} className="lg:col-span-2">
            <div className="bg-[#F7F9FC] rounded-2xl border border-[#D1E4F5] p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-[#082C63] mb-2">Booking Request Form</h2>
              <p className="text-sm text-[#64748B] mb-7">
                Fields marked with <span className="text-red-500">*</span> are required.
              </p>
              <BookingForm />
            </div>

            {/* Cards below form — mobile only */}
            <div className="lg:hidden mt-8">
              <SidebarCards />
            </div>
          </AnimateIn>

        </div>
      </section>
    </PageLayout>
  );
}

function SidebarCards() {
  return (
    <div className="space-y-6">
      <div className="bg-[#EAF4FC] rounded-2xl p-6 border border-[#D1E4F5]">
        <h3 className="font-serif font-bold text-[#082C63] text-lg mb-4">Services Available</h3>
        <ul className="space-y-2">
          {services.map((s) => (
            <li key={s.slug} className="flex items-center gap-2 text-sm text-[#64748B]">
              <CheckCircle2 className="w-4 h-4 text-[#0878D1] shrink-0" />
              {s.title}
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-[#F7F9FC] rounded-2xl p-6 border border-[#D1E4F5]">
        <h3 className="font-semibold text-[#082C63] mb-3">What Happens Next?</h3>
        <ol className="space-y-3">
          {[
            "Submit your request using the form",
            "Our team reviews your requirements",
            "We contact you to confirm details and pricing",
            "Your booking is confirmed in writing",
          ].map((step, i) => (
            <li key={i} className="flex gap-3 text-sm text-[#64748B]">
              <span className="w-5 h-5 rounded-full bg-[#0878D1] text-white text-xs flex items-center justify-center shrink-0 font-semibold mt-0.5">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
