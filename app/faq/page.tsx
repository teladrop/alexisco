import type { Metadata } from "next";
import { PageLayout } from "@/src/components/layout/page-layout";
import { PageHero } from "@/src/components/sections/page-hero";
import { CtaBanner } from "@/src/components/sections/cta-banner";
import { AnimateIn } from "@/src/components/sections/animate-in";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/src/components/ui/accordion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/src/components/ui/tabs";
import { faqs, faqCategories } from "@/src/data/faqs";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to frequently asked questions about Alexis & Co cleaning services, booking, payments and more.",
};

export default function FaqPage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        description="Everything you need to know about our services, booking process and policies."
      />

      <section className="section-py bg-white">
        <div className="container-brand max-w-4xl mx-auto">
          <AnimateIn>
            <Tabs defaultValue={faqCategories[0]}>
              <div className="overflow-x-auto pb-2 mb-8">
                <TabsList className="flex w-max gap-1 h-auto flex-wrap">
                  {faqCategories.map((cat) => (
                    <TabsTrigger key={cat} value={cat} className="whitespace-nowrap text-xs px-3 py-2">
                      {cat}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {faqCategories.map((cat) => {
                const catFaqs = faqs.filter((f) => f.category === cat);
                return (
                  <TabsContent key={cat} value={cat}>
                    <div className="mb-4">
                      <h2 className="font-serif text-xl font-bold text-[#082C63]">{cat}</h2>
                      <p className="text-sm text-[#64748B] mt-1">{catFaqs.length} question{catFaqs.length !== 1 ? "s" : ""}</p>
                    </div>
                    <Accordion type="single" collapsible className="bg-[#F7F9FC] rounded-xl border border-[#D1E4F5] px-2">
                      {catFaqs.map((faq) => (
                        <AccordionItem key={faq.question} value={faq.question}>
                          <AccordionTrigger className="px-4 text-left">{faq.question}</AccordionTrigger>
                          <AccordionContent className="px-4">{faq.answer}</AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </TabsContent>
                );
              })}
            </Tabs>
          </AnimateIn>
        </div>
      </section>

      <CtaBanner
        title="Still Have Questions?"
        description="Contact us directly and we will be happy to help."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Book a Service"
        secondaryHref="/book-service"
      />
    </PageLayout>
  );
}
