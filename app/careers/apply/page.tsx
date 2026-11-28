import type { Metadata } from "next";
import { PageLayout } from "@/src/components/layout/page-layout";
import { PageHero } from "@/src/components/sections/page-hero";
import { AnimateIn } from "@/src/components/sections/animate-in";
import { ApplicationForm } from "@/src/components/forms/application-form";

export const metadata: Metadata = {
  title: "Apply — Careers",
  description: "Submit your application to join the Alexis & Co team.",
};

export default function ApplyPage() {
  return (
    <PageLayout>
      <PageHero eyebrow="Careers" title="Submit Your Application" description="Complete the form below to apply. All fields marked with * are required." size="sm" />
      <section className="section-py bg-white">
        <div className="container-brand max-w-3xl mx-auto">
          <AnimateIn>
            <div className="bg-[#F7F9FC] rounded-2xl border border-[#D1E4F5] p-8">
              <ApplicationForm />
            </div>
          </AnimateIn>
        </div>
      </section>
    </PageLayout>
  );
}
