import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Heart, Users, TrendingUp, MapPin } from "lucide-react";
import { PageLayout } from "@/src/components/layout/page-layout";
import { SectionHeader } from "@/src/components/sections/section-header";
import { CtaBanner } from "@/src/components/sections/cta-banner";
import { AnimateIn, AnimateInChild } from "@/src/components/sections/animate-in";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { Card, CardContent } from "@/src/components/ui/card";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/src/components/ui/accordion";
import { jobs } from "@/src/data/jobs";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join the Alexis & Co team. Explore current vacancies and build a career in professional cleaning and property care.",
};

const whyWork = [
  { icon: Heart, title: "Meaningful Work", description: "We take genuine pride in what we do. Every clean space makes a real difference." },
  { icon: Users, title: "Supportive Team", description: "A team that values collaboration, respect, and looking out for each other." },
  { icon: TrendingUp, title: "Development", description: "Real scope to develop your skills and grow within the company." },
  { icon: Briefcase, title: "High Standards", description: "We work to professional standards you can be proud to represent." },
];

const careersFaqs = [
  { q: "Do I need previous cleaning experience to apply?", a: "Experience is advantageous but not always essential. We provide training and support for the right candidates." },
  { q: "What are the working hours?", a: "Hours vary by role. We offer full-time, part-time and flexible positions depending on the vacancy." },
  { q: "Do you provide training?", a: "Yes. All new team members receive appropriate training for their role." },
  { q: "How long does the recruitment process take?", a: "We aim to review applications promptly and will keep applicants informed throughout." },
  { q: "Can I apply for multiple positions?", a: "Yes. You are welcome to express interest in more than one role." },
];

export default function CareersPage() {
  const openJobs = jobs.filter((j) => j.isOpen);

  return (
    <PageLayout>
      {/* Hero — dark bg, all text explicitly white */}
      <section className="dark-section bg-gradient-to-br from-[#082C63] to-[#003B80] py-20 sm:py-28">
        <div className="container-brand text-center max-w-3xl mx-auto">
          <div className="inline-block text-xs font-semibold tracking-widest uppercase text-[#EAF4FC] mb-5 opacity-80">Join Our Team</div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Build Your Future With Alexis &amp; Co.
          </h1>
          <p className="text-base sm:text-lg text-[#93B8D8] leading-relaxed mb-8">
            Join a team that takes pride in creating cleaner spaces, better experiences, and healthier environments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="xl" variant="primary" className="w-full sm:w-auto">
              <a href="#open-positions" className="flex items-center justify-center gap-2">View Open Positions <ArrowRight className="w-4 h-4" /></a>
            </Button>
            <Button asChild size="xl" variant="outlineLight" className="w-full sm:w-auto">
              <Link href="/careers/apply">Apply Now</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why work */}
      <section className="section-py bg-white">
        <div className="container-brand">
          <AnimateIn><SectionHeader eyebrow="Why Work With Us" title="A Team Worth Joining" description="At Alexis & Co, we believe that great service starts with a great team." /></AnimateIn>
          <AnimateIn stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {whyWork.map(({ icon: Icon, title, description }) => (
              <AnimateInChild key={title}>
                <div className="text-center p-5 sm:p-6 rounded-xl border border-[#D1E4F5] bg-[#F7F9FC] hover:border-[#0878D1] transition-colors">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#EAF4FC] flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#0878D1]" />
                  </div>
                  <h3 className="font-semibold text-[#14243D] mb-2 text-sm sm:text-base">{title}</h3>
                  <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">{description}</p>
                </div>
              </AnimateInChild>
            ))}
          </AnimateIn>
        </div>
      </section>

      {/* Open positions */}
      <section id="open-positions" className="section-py bg-[#F7F9FC]">
        <div className="container-brand">
          <AnimateIn>
            <SectionHeader eyebrow="Vacancies" title="Current Opportunities" description="Sample positions shown below — illustrative listings. Actual vacancies will be confirmed by the business." />
          </AnimateIn>
          <AnimateIn stagger className="space-y-4">
            {openJobs.map((job) => (
              <AnimateInChild key={job.slug}>
                <Card className="hover:shadow-md transition-shadow duration-200">
                  <CardContent className="p-5 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap gap-2 mb-2">
                          <Badge variant="default">{job.department}</Badge>
                          <Badge variant="outline">{job.employmentType}</Badge>
                        </div>
                        <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#082C63] mb-1">{job.title}</h3>
                        <p className="text-sm text-[#64748B] flex items-center gap-1.5 mb-2">
                          <MapPin className="w-3.5 h-3.5 text-[#0878D1] shrink-0" />{job.location}
                        </p>
                        <p className="text-sm text-[#64748B] line-clamp-2">{job.summary}</p>
                      </div>
                      <div className="flex sm:flex-col gap-3 shrink-0">
                        <Button asChild variant="default" size="sm" className="flex-1 sm:flex-none">
                          <Link href={`/careers/${job.slug}`}>View Role</Link>
                        </Button>
                        <Button asChild variant="outline" size="sm" className="flex-1 sm:flex-none">
                          <Link href="/careers/apply">Apply Now</Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimateInChild>
            ))}
          </AnimateIn>
        </div>
      </section>

      {/* Process — dark bg */}
      <section className="dark-section section-py bg-[#082C63]">
        <div className="container-brand">
          <AnimateIn><SectionHeader eyebrow="Recruitment Process" title="How We Hire" light /></AnimateIn>
          <AnimateIn stagger className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {[
              { step: "01", title: "Application", description: "Submit your application through our online form with your CV and relevant details." },
              { step: "02", title: "Review", description: "Our team reviews applications carefully and contacts shortlisted candidates." },
              { step: "03", title: "Interview", description: "Shortlisted candidates are invited for an interview to discuss the role." },
              { step: "04", title: "Onboarding", description: "Successful candidates are welcomed, vetted, and provided with full training." },
            ].map((step) => (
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

      {/* FAQ */}
      <section className="section-py bg-white">
        <div className="container-brand max-w-3xl mx-auto">
          <AnimateIn><SectionHeader eyebrow="Careers FAQ" title="Common Questions About Working With Us" /></AnimateIn>
          <AnimateIn>
            <Accordion type="single" collapsible className="bg-[#F7F9FC] rounded-xl border border-[#D1E4F5] px-2">
              {careersFaqs.map((faq) => (
                <AccordionItem key={faq.q} value={faq.q}>
                  <AccordionTrigger className="px-4 text-left text-[#14243D]">{faq.q}</AccordionTrigger>
                  <AccordionContent className="px-4 text-[#64748B]">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </AnimateIn>
        </div>
      </section>

      <CtaBanner title="Ready to Apply?" description="Take the first step and submit your application today." primaryLabel="Apply Now" primaryHref="/careers/apply" secondaryLabel="View Open Roles" secondaryHref="#open-positions" />
    </PageLayout>
  );
}
