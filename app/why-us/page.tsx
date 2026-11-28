import type { Metadata } from "next";
import { CheckCircle2, X } from "lucide-react";
import { PageLayout } from "@/src/components/layout/page-layout";
import { PageHero } from "@/src/components/sections/page-hero";
import { SectionHeader } from "@/src/components/sections/section-header";
import { CtaBanner } from "@/src/components/sections/cta-banner";
import { AnimateIn, AnimateInChild } from "@/src/components/sections/animate-in";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description: "Discover what makes Alexis & Co different — professional standards, trained teams, and a customer-first approach.",
};

const strengths = [
  { title: "Trained & Vetted Professionals", description: "Every team member goes through a thorough vetting and training process before entering a client property." },
  { title: "Consistent, Reliable Scheduling", description: "We show up when we say we will. Our scheduling is organised and our communication is clear." },
  { title: "Detailed Checklist-Based Delivery", description: "Every service is carried out against a structured checklist. Nothing is rushed, skipped, or left to chance." },
  { title: "Professional Equipment & Products", description: "We use professional-grade cleaning products and equipment suited to each service type." },
  { title: "Full-Service Range Under One Roof", description: "From residential cleaning to laundry, upholstery, concierge and home organisation." },
  { title: "Residential & Commercial Expertise", description: "Whether it's a family home or a busy office, we have the processes to deliver an effective service." },
  { title: "Customer-First Approach", description: "Your requirements shape how we work. We listen carefully and welcome feedback after every visit." },
  { title: "No Hidden Charges", description: "Our pricing is clear and transparent. We provide quotations before work commences." },
];

const comparison = [
  { aspect: "Trained, vetted professionals", alexis: true, ordinary: false },
  { aspect: "Structured quality checklists", alexis: true, ordinary: false },
  { aspect: "Professional-grade equipment", alexis: true, ordinary: false },
  { aspect: "Reliable, consistent scheduling", alexis: true, ordinary: false },
  { aspect: "Full range of cleaning services", alexis: true, ordinary: false },
  { aspect: "Commercial cleaning expertise", alexis: true, ordinary: false },
  { aspect: "Transparent pricing", alexis: true, ordinary: false },
  { aspect: "Insured service delivery", alexis: true, ordinary: false },
];

export default function WhyUsPage() {
  return (
    <PageLayout>
      <PageHero eyebrow="Why Choose Us" title="The Alexis & Co Difference" description="Professional service delivery, trained teams, and a genuine commitment to quality — on every visit." />

      <section className="section-py bg-white">
        <div className="container-brand">
          <AnimateIn><SectionHeader eyebrow="Our Standards" title="What Sets Us Apart" description="We hold ourselves to professional standards that go beyond surface-level cleaning." /></AnimateIn>
          <AnimateIn stagger className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {strengths.map(({ title, description }) => (
              <AnimateInChild key={title}>
                <div className="flex gap-4 p-5 rounded-xl border border-[#D1E4F5] bg-[#F7F9FC] hover:border-[#0878D1] transition-colors">
                  <CheckCircle2 className="w-5 h-5 text-[#0878D1] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-[#14243D] mb-1 text-sm sm:text-base">{title}</h3>
                    <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">{description}</p>
                  </div>
                </div>
              </AnimateInChild>
            ))}
          </AnimateIn>
        </div>
      </section>

      {/* Comparison */}
      <section className="section-py bg-[#F7F9FC]">
        <div className="container-brand max-w-3xl mx-auto">
          <AnimateIn><SectionHeader eyebrow="Comparison" title="Alexis & Co vs Ordinary Cleaning Arrangements" /></AnimateIn>
          <AnimateIn>
            <div className="rounded-2xl overflow-hidden border border-[#D1E4F5] bg-white overflow-x-auto">
              <div className="min-w-[480px]">
                <div className="grid grid-cols-3 bg-[#082C63] text-white text-sm font-semibold">
                  <div className="p-4 text-white">Service Aspect</div>
                  <div className="p-4 text-center text-white border-l border-white/20">Alexis &amp; Co</div>
                  <div className="p-4 text-center text-white border-l border-white/20">Ordinary</div>
                </div>
                {comparison.map(({ aspect, alexis, ordinary }, i) => (
                  <div key={aspect} className={`grid grid-cols-3 text-sm ${i % 2 === 0 ? "bg-white" : "bg-[#F7F9FC]"}`}>
                    <div className="p-4 text-[#14243D] font-medium border-b border-[#D1E4F5]">{aspect}</div>
                    <div className="p-4 text-center border-l border-b border-[#D1E4F5] flex items-center justify-center">
                      {alexis ? <CheckCircle2 className="w-5 h-5 text-[#0878D1]" /> : <X className="w-5 h-5 text-red-400" />}
                    </div>
                    <div className="p-4 text-center border-l border-b border-[#D1E4F5] flex items-center justify-center">
                      {ordinary ? <CheckCircle2 className="w-5 h-5 text-[#0878D1]" /> : <X className="w-5 h-5 text-red-400" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Standards — dark bg */}
      <section className="dark-section section-py bg-[#082C63]">
        <div className="container-brand max-w-3xl mx-auto text-center">
          <AnimateIn>
            <div className="eyebrow text-[#EAF4FC] mb-3">Our Commitment</div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-8">Our Service Standards</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
              {[
                { label: "On Time", description: "We confirm arrival windows and communicate clearly if anything changes." },
                { label: "Consistent", description: "The standard you receive on visit one is the standard you receive on every visit after." },
                { label: "Accountable", description: "We welcome feedback and take responsibility for the quality of our work." },
              ].map(({ label, description }) => (
                <div key={label} className="p-5 sm:p-6 rounded-xl bg-white/10 border border-white/20">
                  <h3 className="font-serif font-semibold text-white text-lg sm:text-xl mb-2">{label}</h3>
                  <p className="text-xs sm:text-sm text-[#93B8D8] leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </AnimateIn>
        </div>
      </section>

      <CtaBanner />
    </PageLayout>
  );
}
