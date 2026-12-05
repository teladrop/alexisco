import type { Metadata } from "next";
import Image from "next/image";
import { Star } from "lucide-react";
import { PageLayout } from "@/src/components/layout/page-layout";
import { PageHero } from "@/src/components/sections/page-hero";
import { CtaBanner } from "@/src/components/sections/cta-banner";
import { AnimateIn, AnimateInChild } from "@/src/components/sections/animate-in";
import { Card, CardContent } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { testimonials } from "@/src/data/testimonials";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "See what clients say about Alexis & Co professional cleaning and property care services.",
};

export default function TestimonialsPage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Testimonials"
        title="What Our Clients Say"
        description="Sample testimonials shown here — replace with verified customer reviews before publishing."
      />

      <section className="section-py bg-white">
        <div className="container-brand">
          {/* Stats row */}
          <AnimateIn>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
              {[
                { value: "5.0", label: "Average Rating" },
                { value: "500+", label: "Clients Served" },
                { value: "6", label: "Services Offered" },
                { value: "100%", label: "Professional Team" },
              ].map(({ value, label }) => (
                <div key={label} className="text-center p-6 rounded-xl bg-[#EAF4FC] border border-[#D1E4F5]">
                  <div className="font-serif text-3xl font-bold text-[#082C63]">{value}</div>
                  <div className="text-sm text-[#64748B] mt-1">{label}</div>
                </div>
              ))}
            </div>
          </AnimateIn>

          <AnimateIn stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <AnimateInChild key={t.id}>
                <Card className="h-full p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-0 flex flex-col h-full">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex gap-1">
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                        ))}
                      </div>
                      <Badge variant="default" className="text-xs">{t.service}</Badge>
                    </div>
                    <blockquote className="text-[#64748B] text-sm leading-relaxed italic mb-5 flex-1">
                      "{t.content}"
                    </blockquote>
                    <div className="flex items-center gap-3 pt-4 border-t border-[#EAF4FC]">
                      <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 bg-[#EAF4FC]">
                        <Image
                          src={t.avatar}
                          alt={t.name}
                          fill
                          className="object-cover"
                          sizes="40px"
                        />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-[#14243D]">{t.name}</div>
                        <div className="text-xs text-[#64748B]">{t.role}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimateInChild>
            ))}
          </AnimateIn>

          <AnimateIn delay={0.2}>
            <div className="mt-16 p-6 rounded-xl bg-[#F7F9FC] border border-[#D1E4F5] text-center max-w-2xl mx-auto">
              <p className="text-sm text-[#64748B]">
                <span className="font-semibold text-[#082C63]">Note:</span> The testimonials shown above are sample content for demonstration purposes. Replace these with verified reviews from real customers before publishing.
              </p>
            </div>
          </AnimateIn>
        </div>
      </section>

      <CtaBanner
        title="Ready to Become Our Next Happy Client?"
        description="Book a service and experience the Alexis & Co standard for yourself."
      />
    </PageLayout>
  );
}
