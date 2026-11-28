import Link from "next/link";
import { PageLayout } from "@/src/components/layout/page-layout";
import { Button } from "@/src/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <PageLayout>
      <section className="section-py bg-white min-h-[70vh] flex items-center">
        <div className="container-brand max-w-xl mx-auto text-center">
          <div className="font-serif text-9xl font-bold text-[#EAF4FC] mb-4 select-none">404</div>
          <h1 className="font-serif text-3xl font-bold text-[#082C63] mb-4">Page Not Found</h1>
          <p className="text-[#64748B] mb-8 leading-relaxed">
            The page you are looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="default" size="lg">
              <Link href="/" className="flex items-center gap-2"><Home className="w-4 h-4" /> Go to Homepage</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/services" className="flex items-center gap-2"><ArrowLeft className="w-4 h-4" /> View Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
