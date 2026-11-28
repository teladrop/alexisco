import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PageLayout } from "@/src/components/layout/page-layout";
import { Button } from "@/src/components/ui/button";

export const metadata: Metadata = { title: "Application Received — Careers" };

export default function ApplicationSuccessPage() {
  return (
    <PageLayout>
      <section className="section-py bg-white min-h-[70vh] flex items-center">
        <div className="container-brand max-w-xl mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-[#EAF4FC] border-2 border-[#0878D1] flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-[#0878D1]" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-[#082C63] mb-4">Application Received</h1>
          <p className="text-[#64748B] mb-3 leading-relaxed">
            Thank you for applying to join the Alexis &amp; Co team. We have received your application and will review it carefully.
          </p>
          <p className="text-[#64748B] mb-8 leading-relaxed">
            If your application is shortlisted, a member of our team will contact you to discuss the next steps. We aim to respond to all applications within a reasonable timeframe.
          </p>
          <div className="bg-[#F7F9FC] rounded-xl border border-[#D1E4F5] p-5 mb-8">
            <h3 className="font-semibold text-[#082C63] mb-3">What Happens Next?</h3>
            <ol className="space-y-2 text-left">
              {["Our team reviews your application", "Shortlisted candidates are contacted for an interview", "Successful candidates receive an offer and onboarding details"].map((step, i) => (
                <li key={i} className="flex gap-3 text-sm text-[#64748B]">
                  <span className="w-5 h-5 rounded-full bg-[#0878D1] text-white text-xs flex items-center justify-center shrink-0 font-semibold mt-0.5">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <Button asChild variant="default" size="lg">
            <Link href="/careers">Back to Careers</Link>
          </Button>
        </div>
      </section>
    </PageLayout>
  );
}
