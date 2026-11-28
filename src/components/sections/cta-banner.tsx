import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/src/components/ui/button";

interface CtaBannerProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBanner({
  title = "Ready for a Cleaner Space?",
  description = "Book a service today and experience the Alexis & Co difference.",
  primaryLabel = "Book a Service",
  primaryHref = "/book-service",
  secondaryLabel = "Contact Us",
  secondaryHref = "/contact",
}: CtaBannerProps) {
  return (
    <section className="dark-section bg-[#082C63] py-16 sm:py-20">
      <div className="container-brand text-center">
        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">{title}</h2>
        <p className="text-[#93B8D8] text-base sm:text-lg mb-8 max-w-xl mx-auto">{description}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="xl" variant="primary" className="w-full sm:w-auto">
            <Link href={primaryHref} className="flex items-center justify-center gap-2">
              {primaryLabel} <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
          <Button asChild size="xl" variant="outlineLight" className="w-full sm:w-auto">
            <Link href={secondaryHref}>{secondaryLabel}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
