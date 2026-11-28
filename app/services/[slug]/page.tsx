import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowRight, ChevronRight } from "lucide-react";
import { PageLayout } from "@/src/components/layout/page-layout";
import { CtaBanner } from "@/src/components/sections/cta-banner";
import { AnimateIn, AnimateInChild } from "@/src/components/sections/animate-in";
import { SectionHeader } from "@/src/components/sections/section-header";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/src/components/ui/accordion";
import { services, getServiceBySlug, getRelatedServices } from "@/src/data/services";

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return { title: service.title, description: service.shortDescription };
}

export default async function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  const related = getRelatedServices(service.relatedSlugs);

  return (
    <PageLayout>
      {/* Hero — dark bg */}
      <section className="dark-section relative min-h-[52vh] flex items-end bg-[#082C63] overflow-hidden">
        <Image src={service.heroImage} alt={service.title} fill className="object-cover object-top opacity-30" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#082C63] via-[#082C63]/60 to-transparent" />
        <div className="container-brand relative z-10 pb-12 sm:pb-16 pt-28 sm:pt-32">
          <nav className="flex items-center gap-2 text-xs text-[#93B8D8] mb-5 flex-wrap" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 shrink-0" />
            <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight className="w-3 h-3 shrink-0" />
            <span className="text-white">{service.title}</span>
          </nav>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 max-w-2xl leading-tight">{service.title}</h1>
          <p className="text-base sm:text-lg text-[#93B8D8] max-w-xl leading-relaxed mb-8">{service.shortDescription}</p>
          <Button asChild size="xl" variant="primary" className="w-full sm:w-auto">
            <Link href="/book-service" className="flex items-center justify-center gap-2">Book This Service <ArrowRight className="w-4 h-4" /></Link>
          </Button>
        </div>
      </section>

      {/* Intro */}
      <section className="section-py bg-white">
        <div className="container-brand grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          <div className="lg:col-span-2">
            <AnimateIn>
              <div className="eyebrow mb-3">About This Service</div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#082C63] mb-5">{service.title}</h2>
              <p className="text-[#64748B] leading-relaxed text-base sm:text-lg">{service.description}</p>
            </AnimateIn>
          </div>
          <AnimateIn delay={0.1}>
            <div className="bg-[#EAF4FC] rounded-xl p-5 sm:p-6 border border-[#D1E4F5]">
              <h3 className="font-semibold text-[#082C63] mb-4">Who This Service Is For</h3>
              <ul className="space-y-2">
                {service.audience.map((a) => (
                  <li key={a} className="flex items-center gap-2 text-sm text-[#64748B]">
                    <CheckCircle2 className="w-4 h-4 text-[#0878D1] shrink-0" />{a}
                  </li>
                ))}
              </ul>
              <div className="mt-5 pt-5 border-t border-[#D1E4F5]">
                <Button asChild variant="default" className="w-full"><Link href="/book-service">Book Now</Link></Button>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Included + Benefits */}
      <section className="section-py bg-[#F7F9FC]">
        <div className="container-brand grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          <AnimateIn>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#082C63] mb-6">What&apos;s Included</h2>
            <ul className="space-y-3">
              {service.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-[#D1E4F5]">
                  <CheckCircle2 className="w-5 h-5 text-[#0878D1] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#14243D]">{item}</span>
                </li>
              ))}
            </ul>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#082C63] mb-6">Key Benefits</h2>
            <ul className="space-y-3">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-[#D1E4F5]">
                  <div className="w-5 h-5 rounded-full bg-[#EAF4FC] border border-[#0878D1] flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#0878D1]" />
                  </div>
                  <span className="text-sm text-[#14243D]">{b}</span>
                </li>
              ))}
            </ul>
          </AnimateIn>
        </div>
      </section>

      {/* Process — dark bg */}
      <section className="dark-section section-py bg-[#082C63]">
        <div className="container-brand">
          <AnimateIn><SectionHeader eyebrow="How It Works" title="Our Process" light /></AnimateIn>
          <AnimateIn stagger className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {service.process.map((step) => (
              <AnimateInChild key={step.step}>
                <div className="text-center p-4 sm:p-6">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-4">
                    <span className="font-serif font-bold text-white text-base sm:text-lg">{step.step}</span>
                  </div>
                  <h3 className="font-semibold text-white mb-2 text-sm sm:text-base">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-[#93B8D8] leading-relaxed">{step.description}</p>
                </div>
              </AnimateInChild>
            ))}
          </AnimateIn>
        </div>
      </section>

      {/* FAQs */}
      {service.faqs.length > 0 && (
        <section className="section-py bg-white">
          <div className="container-brand max-w-3xl mx-auto">
            <AnimateIn><SectionHeader eyebrow="FAQ" title={`${service.title} — Common Questions`} /></AnimateIn>
            <AnimateIn>
              <Accordion type="single" collapsible className="bg-[#F7F9FC] rounded-xl border border-[#D1E4F5] px-2">
                {service.faqs.map((faq) => (
                  <AccordionItem key={faq.question} value={faq.question}>
                    <AccordionTrigger className="px-4 text-left text-[#14243D]">{faq.question}</AccordionTrigger>
                    <AccordionContent className="px-4 text-[#64748B]">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </AnimateIn>
          </div>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section className="section-py bg-[#F7F9FC]">
          <div className="container-brand">
            <AnimateIn><SectionHeader eyebrow="Related Services" title="You May Also Be Interested In" /></AnimateIn>
            <AnimateIn stagger className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {related.map((s) => (
                <AnimateInChild key={s.slug}>
                  <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image src={s.image} alt={s.title} fill className="object-cover object-top group-hover:scale-105 transition-transform duration-500" sizes="33vw" />
                    </div>
                    <CardContent className="p-5">
                      <h3 className="font-serif font-semibold text-[#082C63] mb-2">{s.title}</h3>
                      <p className="text-sm text-[#64748B] mb-4 line-clamp-2">{s.shortDescription}</p>
                      <Button asChild variant="outline" size="sm" className="w-full"><Link href={`/services/${s.slug}`}>Learn More</Link></Button>
                    </CardContent>
                  </Card>
                </AnimateInChild>
              ))}
            </AnimateIn>
          </div>
        </section>
      )}

      <CtaBanner />
    </PageLayout>
  );
}
