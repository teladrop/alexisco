import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";
import { PageLayout } from "@/src/components/layout/page-layout";
import { PageHero } from "@/src/components/sections/page-hero";
import { SectionHeader } from "@/src/components/sections/section-header";
import { CtaBanner } from "@/src/components/sections/cta-banner";
import { AnimateIn, AnimateInChild } from "@/src/components/sections/animate-in";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import { services } from "@/src/data/services";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Professional cleaning, laundry, upholstery, concierge and home organisation services for homes and businesses.",
};

export default function ServicesPage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Our Services"
        title="A Complete Range of Professional Cleaning Services"
        description="From regular home cleaning to specialist upholstery care — every service delivered to the highest standard."
      />

      <section className="section-py bg-white">
        <div className="container-brand">
          <AnimateIn>
            <SectionHeader
              eyebrow="What We Offer"
              title="Services Tailored to Your Needs"
              description="Whether you are a homeowner, landlord, or business — we have the right service for your space."
            />
          </AnimateIn>
          <AnimateIn stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <AnimateInChild key={service.slug}>
                <Card className="group h-full flex flex-col overflow-hidden hover:shadow-[0_8px_32px_rgba(8,44,99,0.14)] transition-all duration-300 hover:-translate-y-1">
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#082C63]/40 to-transparent" />
                  </div>
                  <CardContent className="flex-1 flex flex-col p-6">
                    <h2 className="font-serif text-xl font-semibold text-[#082C63] mb-2">{service.title}</h2>
                    <p className="text-sm text-[#64748B] leading-relaxed mb-4 flex-1">{service.shortDescription}</p>

                    <ul className="space-y-1.5 mb-5">
                      {service.includes.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-[#64748B]">
                          <ChevronRight className="w-3.5 h-3.5 text-[#0878D1] mt-0.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="flex gap-3 mt-auto">
                      <Button asChild variant="default" size="sm" className="flex-1">
                        <Link href="/book-service">Book This Service</Link>
                      </Button>
                      <Button asChild variant="outline" size="sm">
                        <Link href={`/services/${service.slug}`} className="flex items-center gap-1">
                          Learn More <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </AnimateInChild>
            ))}
          </AnimateIn>
        </div>
      </section>

      <CtaBanner
        title="Not Sure Which Service You Need?"
        description="Contact us and we will help you find the right solution for your property."
        primaryLabel="Book a Service"
        primaryHref="/book-service"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </PageLayout>
  );
}
