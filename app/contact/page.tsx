import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { IconFacebook, IconInstagram, IconTwitterX, IconLinkedin } from "@/src/components/ui/social-icons";
import { PageLayout } from "@/src/components/layout/page-layout";
import { PageHero } from "@/src/components/sections/page-hero";
import { AnimateIn } from "@/src/components/sections/animate-in";
import { ContactForm } from "@/src/components/forms/contact-form";
import { brand } from "@/src/config/brand";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Alexis & Co. We are here to answer your questions and help you book a service.",
};

const socialLinks = [
  { icon: IconFacebook, href: brand.social.facebook, label: "Facebook" },
  { icon: IconInstagram, href: brand.social.instagram, label: "Instagram" },
  { icon: IconTwitterX, href: brand.social.twitter, label: "X (Twitter)" },
  { icon: IconLinkedin, href: brand.social.linkedin, label: "LinkedIn" },
];

export default function ContactPage() {
  return (
    <PageLayout>
      <PageHero eyebrow="Contact" title="Get in Touch" description="We are here to help. Send us a message and we will respond promptly." size="sm" />

      <section className="section-py bg-white">
        <div className="container-brand grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact info */}
          <AnimateIn className="space-y-5">
            <h2 className="font-serif text-2xl font-bold text-[#082C63]">Contact Information</h2>

            {[
              { icon: Mail, label: "Email", value: brand.email, href: `mailto:${brand.email}` },
              { icon: Phone, label: "Phone", value: brand.phone, href: `tel:${brand.phone}` },
              { icon: MapPin, label: "Address", value: brand.address, href: undefined },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex gap-4 p-4 rounded-xl bg-[#F7F9FC] border border-[#D1E4F5]">
                <div className="w-10 h-10 rounded-lg bg-[#EAF4FC] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#0878D1]" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#64748B] uppercase tracking-wide mb-0.5">{label}</div>
                  {href ? (
                    <a href={href} className="text-sm text-[#14243D] hover:text-[#0878D1] transition-colors font-medium">{value}</a>
                  ) : (
                    <p className="text-sm text-[#14243D] font-medium">{value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="flex gap-4 p-4 rounded-xl bg-[#F7F9FC] border border-[#D1E4F5]">
              <div className="w-10 h-10 rounded-lg bg-[#EAF4FC] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-[#0878D1]" />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#64748B] uppercase tracking-wide mb-1.5">Business Hours</div>
                <div className="text-sm text-[#14243D] space-y-0.5">
                  <p>{brand.businessHours.weekdays}</p>
                  <p>{brand.businessHours.saturday}</p>
                  <p>{brand.businessHours.sunday}</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#64748B] uppercase tracking-wide mb-3">Follow Us</p>
              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a key={label} href={href} aria-label={label} className="w-9 h-9 rounded-lg bg-[#EAF4FC] border border-[#D1E4F5] flex items-center justify-center hover:bg-[#0878D1] hover:text-white transition-colors text-[#0878D1]">
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </AnimateIn>

          {/* Form */}
          <AnimateIn delay={0.1} className="lg:col-span-2">
            <div className="bg-[#F7F9FC] rounded-2xl border border-[#D1E4F5] p-8">
              <h2 className="font-serif text-2xl font-bold text-[#082C63] mb-2">Send Us a Message</h2>
              <p className="text-sm text-[#64748B] mb-7">Fill out the form below and we will get back to you as soon as possible.</p>
              <ContactForm />
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="bg-[#F7F9FC] border-t border-[#D1E4F5]">
        <div className="container-brand py-8">
          <div className="rounded-2xl bg-[#EAF4FC] border border-[#D1E4F5] h-56 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-10 h-10 text-[#0878D1] mx-auto mb-3" />
              <p className="text-sm font-semibold text-[#082C63]">Map will be added once business address is confirmed</p>
              <p className="text-xs text-[#64748B] mt-1">Service area: {brand.serviceArea}</p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
