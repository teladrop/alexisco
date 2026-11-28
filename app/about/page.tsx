import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Heart, Eye, Target, Users, Award, Sparkles } from "lucide-react";
import { PageLayout } from "@/src/components/layout/page-layout";
import { PageHero } from "@/src/components/sections/page-hero";
import { SectionHeader } from "@/src/components/sections/section-header";
import { CtaBanner } from "@/src/components/sections/cta-banner";
import { AnimateIn, AnimateInChild } from "@/src/components/sections/animate-in";
import { Button } from "@/src/components/ui/button";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Alexis & Co — our mission, values, and commitment to professional cleaning and property care.",
};

const values = [
  { icon: Heart, title: "Care", description: "We treat every property as if it were our own, with genuine care and attention to detail." },
  { icon: Award, title: "Quality", description: "We hold ourselves to high professional standards on every single visit." },
  { icon: Users, title: "Respect", description: "We respect our clients, their homes, their time, and their privacy." },
  { icon: Target, title: "Reliability", description: "We show up when we say we will and deliver what we promise." },
  { icon: Sparkles, title: "Professionalism", description: "Every team member represents the Alexis & Co standard with pride." },
  { icon: Eye, title: "Transparency", description: "Clear pricing, honest communication, and no hidden surprises." },
];

const teamMembers = [
  { name: "Team Member", role: "Founder & Director", initials: "AC", description: "Details to be supplied by the business." },
  { name: "Team Member", role: "Operations Manager", initials: "TM", description: "Details to be supplied by the business." },
  { name: "Team Member", role: "Lead Supervisor", initials: "TM", description: "Details to be supplied by the business." },
];

export default function AboutPage() {
  return (
    <PageLayout>
      <PageHero eyebrow="About Us" title="A Cleaning Company Built on Care, Quality and Trust" description="We believe a clean, well-maintained space makes a genuine difference to how people live and work." />

      {/* Company intro */}
      <section className="section-py bg-white">
        <div className="container-brand grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <AnimateIn>
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image src="/alexisco/cleaning-bathroom-branded.jpeg" alt="Alexis & Co team" fill className="object-cover object-top" sizes="(max-width:1024px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#082C63]/30 to-transparent" />
            </div>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <div className="eyebrow mb-3">Who We Are</div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#082C63] leading-tight mb-5">Alexis &amp; Co — Professional Cleaning &amp; Property Care</h2>
            <p className="text-[#64748B] leading-relaxed mb-5">Alexis &amp; Co is a professional cleaning and property care company providing a comprehensive range of services to residential and commercial clients.</p>
            <p className="text-[#64748B] leading-relaxed mb-5">Every service we deliver is carried out by trained, vetted professionals who take genuine pride in their work.</p>
            <p className="text-[#64748B] leading-relaxed">We understand that inviting a cleaning team into your home or workplace requires trust. We take that trust seriously, and it shapes everything we do.</p>
          </AnimateIn>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-py bg-[#F7F9FC]">
        <div className="container-brand grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <AnimateIn>
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D1E4F5] h-full">
              <div className="w-12 h-12 rounded-xl bg-[#EAF4FC] flex items-center justify-center mb-5">
                <Target className="w-6 h-6 text-[#0878D1]" />
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#082C63] mb-4">Our Mission</h2>
              <p className="text-[#64748B] leading-relaxed">To deliver professional, reliable cleaning and property care services that consistently exceed the expectations of our clients — creating cleaner spaces, healthier environments, and better everyday experiences.</p>
            </div>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D1E4F5] h-full">
              <div className="w-12 h-12 rounded-xl bg-[#EAF4FC] flex items-center justify-center mb-5">
                <Eye className="w-6 h-6 text-[#0878D1]" />
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#082C63] mb-4">Our Vision</h2>
              <p className="text-[#64748B] leading-relaxed">To be the most trusted name in professional cleaning and property care — recognised for our unwavering standards, genuine care for clients, and the quality of experience we deliver with every service.</p>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Values */}
      <section className="section-py bg-white">
        <div className="container-brand">
          <AnimateIn><SectionHeader eyebrow="Our Values" title="What We Stand For" description="Our values are not aspirational statements. They are the standards we hold ourselves to every day." /></AnimateIn>
          <AnimateIn stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map(({ icon: Icon, title, description }) => (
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

      {/* Approach — dark bg */}
      <section className="dark-section section-py bg-[#082C63]">
        <div className="container-brand grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <AnimateIn>
            <div className="eyebrow text-[#EAF4FC] mb-3">Our Approach</div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-5 leading-tight">How We Deliver a Consistently Professional Service</h2>
            <p className="text-[#93B8D8] leading-relaxed mb-5">Every Alexis &amp; Co service is delivered against a detailed checklist designed for the specific service and property type.</p>
            <p className="text-[#93B8D8] leading-relaxed mb-5">Our team members are trained, vetted, and regularly assessed to ensure the standard you expect on your first visit is the same standard you receive on every subsequent one.</p>
            <p className="text-[#93B8D8] leading-relaxed">We use professional-grade products and equipment appropriate for each service. Eco-friendly alternatives are available on request.</p>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image src="/alexisco/cleaning-floor.jpeg" alt="Professional cleaning approach" fill className="object-cover object-top" sizes="(max-width:1024px) 100vw, 50vw" />
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Team */}
      <section className="section-py bg-[#F7F9FC]">
        <div className="container-brand">
          <AnimateIn><SectionHeader eyebrow="Our Team" title="The People Behind Alexis & Co" description="Team details will be added here. Contact us to supply team member profiles and photographs." /></AnimateIn>
          <AnimateIn stagger className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {teamMembers.map((member, i) => (
              <AnimateInChild key={i}>
                <div className="text-center p-6 bg-white rounded-2xl border border-[#D1E4F5]">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#EAF4FC] flex items-center justify-center mx-auto mb-4 border-2 border-[#D1E4F5]">
                    <span className="font-bold text-[#0878D1] text-lg sm:text-xl">{member.initials}</span>
                  </div>
                  <h3 className="font-semibold text-[#14243D]">{member.name}</h3>
                  <p className="text-xs text-[#0878D1] font-medium mt-1">{member.role}</p>
                  <p className="text-xs text-[#64748B] mt-2">{member.description}</p>
                </div>
              </AnimateInChild>
            ))}
          </AnimateIn>
        </div>
      </section>

      <CtaBanner title="Ready to Experience the Alexis & Co Standard?" description="Book a service and see the difference professional care makes." secondaryLabel="Explore Services" secondaryHref="/services" />
    </PageLayout>
  );
}
