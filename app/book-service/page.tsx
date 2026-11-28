import type { Metadata } from "next";
import { PageLayout } from "@/src/components/layout/page-layout";
import { PageHero } from "@/src/components/sections/page-hero";
import { AnimateIn } from "@/src/components/sections/animate-in";
import { BookingForm } from "@/src/components/forms/booking-form";
import { services } from "@/src/data/services";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Book a Service",
  description: "Request a professional cleaning or property care service from Alexis & Co.",
};

export default function BookServicePage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Book a Service"
        title="Request a Professional Service"
        description="Fill out the form below and our team will confirm your booking with full details."
        size="sm"
      />

      <section className="section-py bg-white">
        <div className="container-brand grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Sidebar */}
          <AnimateIn>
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
                      <span className="w-5 h-5 rounded-full bg-[#0878D1] text-white text-xs flex items-center justify-center shrink-0 font-semibold mt-0.5">{i + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </AnimateIn>

          {/* Form */}
          <AnimateIn delay={0.1} className="lg:col-span-2">
            <div className="bg-[#F7F9FC] rounded-2xl border border-[#D1E4F5] p-8">
              <h2 className="font-serif text-2xl font-bold text-[#082C63] mb-2">Booking Request Form</h2>
              <p className="text-sm text-[#64748B] mb-7">Fields marked with <span className="text-red-500">*</span> are required.</p>
              <BookingForm />
            </div>
          </AnimateIn>
        </div>
      </section>
    </PageLayout>
  );
}
