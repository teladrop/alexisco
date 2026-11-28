import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, Clock, Briefcase, ChevronRight, CheckCircle2, ArrowRight } from "lucide-react";
import { PageLayout } from "@/src/components/layout/page-layout";
import { AnimateIn } from "@/src/components/sections/animate-in";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { jobs, getJobBySlug } from "@/src/data/jobs";

export async function generateStaticParams() {
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: PageProps<"/careers/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) return {};
  return { title: job.title, description: job.summary };
}

export default async function JobDetailPage({ params }: PageProps<"/careers/[slug]">) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) notFound();

  return (
    <PageLayout>
      {/* Hero — dark bg */}
      <section className="dark-section bg-gradient-to-br from-[#082C63] to-[#003B80] py-16 sm:py-20">
        <div className="container-brand">
          <nav className="flex items-center gap-2 text-xs text-[#93B8D8] mb-6 flex-wrap" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 shrink-0" />
            <Link href="/careers" className="hover:text-white transition-colors">Careers</Link>
            <ChevronRight className="w-3 h-3 shrink-0" />
            <span className="text-white">{job.title}</span>
          </nav>
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="royal">{job.department}</Badge>
            {job.isOpen ? <Badge variant="success">Open</Badge> : <Badge variant="closed">Closed</Badge>}
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5 max-w-2xl leading-tight">{job.title}</h1>
          <div className="flex flex-wrap gap-4 text-sm text-[#93B8D8] mb-8">
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-[#0878D1]" />{job.location}</span>
            <span className="flex items-center gap-1.5"><Briefcase className="w-4 h-4 text-[#0878D1]" />{job.employmentType}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-[#0878D1]" />{job.locationType}</span>
          </div>
          {job.isOpen ? (
            <Button asChild size="xl" variant="primary" className="w-full sm:w-auto">
              <Link href="/careers/apply" className="flex items-center justify-center gap-2">Apply for This Role <ArrowRight className="w-4 h-4" /></Link>
            </Button>
          ) : (
            <div className="inline-block bg-white/10 border border-white/20 rounded-xl px-5 py-3 text-sm text-[#93B8D8]">
              This position is currently closed.
            </div>
          )}
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container-brand grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          <div className="lg:col-span-2 space-y-10">
            <AnimateIn>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#082C63] mb-4">About the Role</h2>
              <p className="text-[#64748B] leading-relaxed">{job.description}</p>
            </AnimateIn>
            <AnimateIn>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#082C63] mb-4">Key Responsibilities</h2>
              <ul className="space-y-3">
                {job.responsibilities.map((r) => (
                  <li key={r} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0878D1] shrink-0 mt-0.5" />
                    <span className="text-sm text-[#64748B] leading-relaxed">{r}</span>
                  </li>
                ))}
              </ul>
            </AnimateIn>
            <AnimateIn>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#082C63] mb-4">Qualifications &amp; Experience</h2>
              <ul className="space-y-3">
                {job.qualifications.map((q) => (
                  <li key={q} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#EAF4FC] border border-[#0878D1] flex items-center justify-center shrink-0 mt-0.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0878D1]" />
                    </div>
                    <span className="text-sm text-[#64748B] leading-relaxed">{q}</span>
                  </li>
                ))}
              </ul>
            </AnimateIn>
          </div>

          <AnimateIn delay={0.1}>
            <div className="space-y-5 lg:sticky lg:top-24">
              <div className="bg-[#EAF4FC] rounded-2xl p-5 sm:p-6 border border-[#D1E4F5]">
                <h3 className="font-semibold text-[#082C63] mb-4">Job Details</h3>
                <dl className="space-y-3 text-sm">
                  {[
                    { label: "Department", value: job.department },
                    { label: "Employment Type", value: job.employmentType },
                    { label: "Location", value: job.location },
                    { label: "Work Type", value: job.locationType },
                    ...(job.deadline ? [{ label: "Deadline", value: job.deadline }] : []),
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between gap-4 flex-wrap">
                      <dt className="text-[#64748B] font-medium">{label}</dt>
                      <dd className="text-[#14243D] font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="bg-[#F7F9FC] rounded-2xl p-5 sm:p-6 border border-[#D1E4F5]">
                <h3 className="font-semibold text-[#082C63] mb-3">Required Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => <Badge key={skill} variant="default">{skill}</Badge>)}
                </div>
              </div>
              {job.isOpen && (
                <Button asChild variant="default" size="lg" className="w-full">
                  <Link href="/careers/apply">Apply for This Role</Link>
                </Button>
              )}
              <Button asChild variant="outline" size="default" className="w-full">
                <Link href="/careers">Back to All Roles</Link>
              </Button>
            </div>
          </AnimateIn>
        </div>
      </section>
    </PageLayout>
  );
}
