import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Users, Building2, Home, Shirt, Star, ChevronRight, CalendarCheck, UserCheck, Sparkles, ClipboardCheck } from "lucide-react";
import { PageLayout } from "@/src/components/layout/page-layout";
import { Hero } from "@/src/components/sections/hero";
import { SectionHeader } from "@/src/components/sections/section-header";
import { CtaBanner } from "@/src/components/sections/cta-banner";
import { AnimateIn, AnimateInChild } from "@/src/components/sections/animate-in";
import { ImageCarousel } from "@/src/components/sections/image-carousel";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/src/components/ui/accordion";
import { Badge } from "@/src/components/ui/badge";
import { services } from "@/src/data/services";
import { testimonials } from "@/src/data/testimonials";
import { blogPosts } from "@/src/data/blog";
import { faqs } from "@/src/data/faqs";

export const metadata: Metadata = {
  title: "Alexis & Co | Premium Cleaning & Concierge Services",
  description: "Professional cleaning services for homes, offices and commercial spaces. Residential cleaning, laundry, upholstery, concierge and home organisation.",
};

const whyUs = [
  { icon: CheckCircle2, title: "Vetted Professionals", description: "Every team member is thoroughly screened before joining." },
  { icon: Star, title: "Quality Focused", description: "We work to detailed checklists and quality standards on every visit." },
  { icon: Users, title: "Customer First", description: "Your requirements shape how we deliver every service." },
  { icon: Building2, title: "Commercial Expertise", description: "Specialist knowledge for offices, retail and commercial premises." },
  { icon: Home, title: "Residential Specialists", description: "Homes of all sizes treated with care and precision." },
  { icon: Shirt, title: "Full Service Range", description: "Cleaning, laundry, upholstery, concierge and organisation under one roof." },
];

const processSteps = [
  {
    step: "01",
    icon: CalendarCheck,
    title: "Book Online",
    description: "Select your service, property details and preferred date through our simple booking form.",
    detail: "Takes less than 2 minutes",
  },
  {
    step: "02",
    icon: UserCheck,
    title: "We Confirm",
    description: "We review your request, confirm availability, and assign a dedicated professional to your property.",
    detail: "Within 24 hours",
  },
  {
    step: "03",
    icon: Sparkles,
    title: "Expert Clean",
    description: "Our trained team arrives on time and delivers a thorough, checklist-driven service to our standards.",
    detail: "On your schedule",
  },
  {
    step: "04",
    icon: ClipboardCheck,
    title: "Quality Review",
    description: "We follow up after every visit, welcome your feedback, and ensure complete satisfaction.",
    detail: "Every single visit",
  },
];

export default function HomePage() {
  const homeFaqs = faqs.slice(0, 6);
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <PageLayout>
      <Hero />

      {/* About intro */}
      <section className="section-py bg-white">
        <div className="container-brand grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <AnimateIn>
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image src="/alexisco/cleaning-bathroom-branded.jpeg" alt="Alexis & Co professional cleaning" fill className="object-cover object-top" sizes="(max-width:1024px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#082C63]/30 to-transparent" />
              <div className="absolute bottom-6 left-6 bg-white rounded-xl px-5 py-3 shadow-lg">
                <div className="font-serif font-bold text-[#082C63] text-2xl">500+</div>
                <div className="text-xs text-[#64748B] font-medium">Satisfied Clients</div>
              </div>
            </div>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <div className="eyebrow mb-3">About Alexis &amp; Co</div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#082C63] leading-tight mb-5">
              A Professional Cleaning Company Built on Care and Quality
            </h2>
            <p className="text-[#64748B] leading-relaxed mb-5">
              Alexis &amp; Co is a professional cleaning and property care company providing a full range of services to residential and commercial clients.
            </p>
            <p className="text-[#64748B] leading-relaxed mb-8">
              Every service is delivered by trained, vetted professionals who take genuine pride in their work.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild variant="default">
                <Link href="/about" className="flex items-center gap-2">Learn About Us <ArrowRight className="w-4 h-4" /></Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/why-us">Why Choose Us</Link>
              </Button>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Services */}
      <section className="section-py bg-[#F7F9FC]">
        <div className="container-brand">
          <AnimateIn><SectionHeader eyebrow="Our Services" title="Everything Your Space Needs" description="From regular home cleaning to specialist upholstery care and concierge support." /></AnimateIn>
          <AnimateIn stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <AnimateInChild key={service.slug}>
                <Card className="group h-full flex flex-col hover:shadow-[0_8px_24px_rgba(8,44,99,0.14)] transition-all duration-300 hover:-translate-y-1">
                  <div className="relative overflow-hidden rounded-t-xl aspect-[4/3]">
                    <Image src={service.image} alt={service.title} fill className="object-cover object-top group-hover:scale-105 transition-transform duration-500" sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" />
                  </div>
                  <CardContent className="flex-1 flex flex-col p-5 sm:p-6">
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#082C63] mb-2">{service.title}</h3>
                    <p className="text-sm text-[#64748B] leading-relaxed mb-4 flex-1">{service.shortDescription}</p>
                    <div className="flex gap-2 mt-auto">
                      <Button asChild variant="default" size="sm" className="flex-1">
                        <Link href="/book-service">Book Now</Link>
                      </Button>
                      <Button asChild variant="ghost" size="sm">
                        <Link href={`/services/${service.slug}`} className="flex items-center gap-1">More <ChevronRight className="w-3.5 h-3.5" /></Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </AnimateInChild>
            ))}
          </AnimateIn>
          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg"><Link href="/services">View All Services</Link></Button>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section-py bg-white">
        <div className="container-brand">
          <AnimateIn><SectionHeader eyebrow="Why Choose Us" title="The Alexis & Co Difference" description="We are committed to delivering a professional, reliable service that consistently meets client expectations." /></AnimateIn>
          <AnimateIn stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyUs.map(({ icon: Icon, title, description }) => (
              <AnimateInChild key={title}>
                <div className="flex gap-4 p-5 rounded-xl border border-[#D1E4F5] bg-[#F7F9FC] hover:border-[#0878D1] transition-colors">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#EAF4FC] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#0878D1]" />
                  </div>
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

      {/* Residential showcase */}
      <section className="section-py bg-[#F7F9FC]">
        <div className="container-brand grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <AnimateIn>
            <div className="eyebrow mb-3">Residential Services</div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#082C63] leading-tight mb-5">Your Home Deserves the Best Care</h2>
            <p className="text-[#64748B] leading-relaxed mb-5">Thorough, reliable residential cleaning for homes of all sizes — from regular maintenance to deep cleans and specialist care.</p>
            <ul className="space-y-3 mb-8">
              {["Kitchen, bathroom and living area cleaning", "Bedroom and floor care", "Upholstery and fabric cleaning", "Laundry and linen services"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-[#64748B]">
                  <CheckCircle2 className="w-4 h-4 text-[#0878D1] shrink-0" />{item}
                </li>
              ))}
            </ul>
            <Button asChild variant="default">
              <Link href="/services/residential-cleaning" className="flex items-center gap-2">Explore Residential Services <ArrowRight className="w-4 h-4" /></Link>
            </Button>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <ImageCarousel
              slides={[
                { src: "/alexisco/cleaning-floor.jpeg", alt: "Residential cleaning — Alexis & Co", objectPosition: "object-top" },
                { src: "/alexisco/home2.png", alt: "Your home deserves the best care — Alexis & Co", objectPosition: "object-top" },
              ]}
              aspectRatio="aspect-[4/3]"
              autoPlay
              interval={4500}
            />
          </AnimateIn>
        </div>
      </section>

      {/* Commercial showcase */}
      <section className="section-py bg-white">
        <div className="container-brand grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <AnimateIn className="order-2 lg:order-1">
            <ImageCarousel
              slides={[
                { src: "/alexisco/cleaning-window.jpeg", alt: "Professional commercial cleaning — Alexis & Co", objectPosition: "object-top" },
                { src: "/alexisco/prof2.jpeg", alt: "Professional standards for your workplace — Alexis & Co", objectPosition: "object-top" },
              ]}
              aspectRatio="aspect-[4/3]"
              autoPlay
              interval={4500}
            />
          </AnimateIn>
          <AnimateIn delay={0.1} className="order-1 lg:order-2">
            <div className="eyebrow mb-3">Commercial Services</div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#082C63] leading-tight mb-5">Professional Standards for Your Workplace</h2>
            <p className="text-[#64748B] leading-relaxed mb-5">A clean workplace reflects your brand and supports your team. We deliver consistent commercial cleaning around your schedule.</p>
            <ul className="space-y-3 mb-8">
              {["Office and workstation cleaning", "Reception and common area care", "Kitchen and washroom hygiene", "Flexible out-of-hours scheduling"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-[#64748B]">
                  <CheckCircle2 className="w-4 h-4 text-[#0878D1] shrink-0" />{item}
                </li>
              ))}
            </ul>
            <Button asChild variant="default">
              <Link href="/services/commercial-cleaning" className="flex items-center gap-2">Explore Commercial Services <ArrowRight className="w-4 h-4" /></Link>
            </Button>
          </AnimateIn>
        </div>
      </section>

      {/* Process */}
      <section className="dark-section section-py bg-[#082C63] overflow-hidden relative">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 pointer-events-none opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="container-brand relative z-10">
          <AnimateIn>
            <SectionHeader
              eyebrow="How It Works"
              title="From Booking to Clean in 4 Easy Steps"
              description="A seamless, professional experience from your first click to a spotless space."
              light
            />
          </AnimateIn>

          {/* Desktop: horizontal card row with connecting line */}
          <AnimateIn stagger className="hidden md:grid grid-cols-4 gap-0 relative">
            {/* Connecting line behind cards */}
            <div className="absolute top-[2.75rem] left-[12.5%] right-[12.5%] h-px bg-white/15 z-0" />

            {processSteps.map((s, i) => (
              <AnimateInChild key={s.step}>
                <div className="relative z-10 flex flex-col items-center text-center px-4">
                  {/* Step number + icon bubble */}
                  <div className="relative mb-5">
                    <div className="w-[3.25rem] h-[3.25rem] rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center backdrop-blur-sm">
                      <s.icon className="w-5 h-5 text-white" />
                    </div>
                    {/* Step badge */}
                    <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#0878D1] border-2 border-[#082C63] flex items-center justify-center">
                      <span className="text-white font-bold leading-none" style={{ fontSize: "9px" }}>{i + 1}</span>
                    </div>
                  </div>

                  {/* Card */}
                  <div className="bg-white/10 border border-white/15 rounded-2xl p-5 w-full hover:bg-white/15 transition-colors duration-300">
                    <h3 className="font-serif font-bold text-white text-lg mb-2">{s.title}</h3>
                    <p className="text-[#93B8D8] text-sm leading-relaxed mb-4">{s.description}</p>
                    <div className="inline-flex items-center gap-1.5 bg-[#0878D1]/20 border border-[#0878D1]/30 rounded-full px-3 py-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0878D1]" />
                      <span className="text-[#93B8D8] text-xs font-medium">{s.detail}</span>
                    </div>
                  </div>
                </div>
              </AnimateInChild>
            ))}
          </AnimateIn>

          {/* Mobile: vertical stacked steps */}
          <AnimateIn stagger className="md:hidden space-y-4">
            {processSteps.map((s, i) => (
              <AnimateInChild key={s.step}>
                <div className="relative flex gap-4 p-5 bg-white/10 border border-white/15 rounded-2xl">
                  {/* Left: number + vertical connector */}
                  <div className="flex flex-col items-center shrink-0">
                    <div className="w-11 h-11 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center">
                      <s.icon className="w-5 h-5 text-white" />
                    </div>
                    {/* Connector line between steps */}
                    {i < processSteps.length - 1 && (
                      <div className="w-px flex-1 bg-white/15 mt-3 min-h-[1.5rem]" />
                    )}
                  </div>

                  {/* Right: content */}
                  <div className="flex-1 min-w-0 pb-1">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-[#0878D1] text-xs font-bold uppercase tracking-widest">Step {String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="font-serif font-bold text-white text-lg mb-1.5">{s.title}</h3>
                    <p className="text-[#93B8D8] text-sm leading-relaxed mb-3">{s.description}</p>
                    <div className="inline-flex items-center gap-1.5 bg-[#0878D1]/20 border border-[#0878D1]/30 rounded-full px-3 py-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0878D1]" />
                      <span className="text-[#93B8D8] text-xs font-medium">{s.detail}</span>
                    </div>
                  </div>
                </div>
              </AnimateInChild>
            ))}
          </AnimateIn>

          {/* Bottom CTA */}
          <AnimateIn delay={0.3}>
            <div className="text-center mt-12">
              <Button asChild size="lg" variant="primary">
                <Link href="/book-service" className="flex items-center gap-2">
                  Book Your First Clean <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-py bg-[#F7F9FC]">
        <div className="container-brand">
          <AnimateIn><SectionHeader eyebrow="Testimonials" title="What Our Clients Say" description="Sample testimonials — replace with verified customer reviews before publishing." /></AnimateIn>
          <AnimateIn stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t) => (
              <AnimateInChild key={t.id}>
                <Card className="h-full p-5 sm:p-6">
                  <CardContent className="p-0">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
                    </div>
                    <p className="text-[#64748B] text-sm leading-relaxed mb-5 italic">"{t.content}"</p>
                    <div className="flex items-center gap-3">
                      <div className="relative w-9 h-9 rounded-full overflow-hidden shrink-0 bg-[#EAF4FC]">
                        <Image
                          src={t.avatar}
                          alt={t.name}
                          fill
                          className="object-cover"
                          sizes="36px"
                        />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-[#14243D]">{t.name}</div>
                        <div className="text-xs text-[#64748B]">{t.role} · {t.service}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimateInChild>
            ))}
          </AnimateIn>
          <div className="text-center mt-8">
            <Button asChild variant="outline"><Link href="/testimonials">Read More Reviews</Link></Button>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="section-py bg-white">
        <div className="container-brand">
          <AnimateIn><SectionHeader eyebrow="Insights" title="Latest from Our Blog" description="Practical advice on cleaning, home care and creating better spaces." /></AnimateIn>
          <AnimateIn stagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestPosts.map((post) => (
              <AnimateInChild key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group block">
                  <Card className="h-full overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width:768px) 100vw, 33vw" />
                    </div>
                    <CardContent className="p-5">
                      <Badge variant="default" className="mb-3 text-xs">{post.category}</Badge>
                      <h3 className="font-serif font-semibold text-[#082C63] text-base sm:text-lg leading-snug mb-2 group-hover:text-[#0878D1] transition-colors line-clamp-2">{post.title}</h3>
                      <p className="text-sm text-[#64748B] line-clamp-2">{post.excerpt}</p>
                    </CardContent>
                  </Card>
                </Link>
              </AnimateInChild>
            ))}
          </AnimateIn>
          <div className="text-center mt-8">
            <Button asChild variant="outline"><Link href="/blog">View All Articles</Link></Button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-py bg-[#F7F9FC]">
        <div className="container-brand max-w-3xl mx-auto">
          <AnimateIn><SectionHeader eyebrow="FAQ" title="Frequently Asked Questions" description="Quick answers to the questions we hear most often." /></AnimateIn>
          <AnimateIn>
            <Accordion type="single" collapsible className="bg-white rounded-xl border border-[#D1E4F5] px-2">
              {homeFaqs.map((faq) => (
                <AccordionItem key={faq.question} value={faq.question} className="border-0 border-b border-[#EAF4FC] last:border-0">
                  <AccordionTrigger className="px-4 text-left text-[#14243D]">{faq.question}</AccordionTrigger>
                  <AccordionContent className="px-4 text-[#64748B]">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </AnimateIn>
          <div className="text-center mt-6">
            <Button asChild variant="ghost"><Link href="/faq" className="flex items-center gap-1">View All FAQs <ChevronRight className="w-4 h-4" /></Link></Button>
          </div>
        </div>
      </section>

      <CtaBanner />
    </PageLayout>
  );
}
