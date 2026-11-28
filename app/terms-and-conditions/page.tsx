import type { Metadata } from "next";
import { PageLayout } from "@/src/components/layout/page-layout";
import { PageHero } from "@/src/components/sections/page-hero";
import { brand } from "@/src/config/brand";

export const metadata: Metadata = { title: "Terms & Conditions", description: "Terms and conditions for Alexis & Co cleaning and property care services." };

export default function TermsPage() {
  return (
    <PageLayout>
      <PageHero eyebrow="Legal" title="Terms & Conditions" description="Last updated: January 2025" size="sm" />
      <section className="section-py bg-white">
        <div className="container-brand max-w-3xl mx-auto prose-brand">
          <p className="text-sm text-[#64748B] mb-8 p-4 bg-[#EAF4FC] rounded-xl border border-[#D1E4F5]">
            <strong>Note:</strong> This is a template terms document. Review with a legal professional and update with business-specific details before publishing.
          </p>

          <h2>1. Introduction</h2>
          <p>These terms and conditions ("Terms") govern your use of services provided by Alexis &amp; Co ("{brand.name}"). By booking or using our services, you agree to these Terms.</p>

          <h2>2. Service Bookings</h2>
          <p>All service requests submitted through our website or by other means are requests only and are not confirmed bookings until acknowledged in writing by Alexis &amp; Co. We reserve the right to decline any booking request.</p>

          <h2>3. Pricing and Payment</h2>
          <p>Pricing will be confirmed prior to any service being delivered. We provide clear quotations and there are no hidden charges. Payment terms will be communicated at the time of booking confirmation. We reserve the right to update our pricing with reasonable notice.</p>

          <h2>4. Cancellations and Rescheduling</h2>
          <p>We ask for reasonable notice if you need to cancel or reschedule a confirmed booking. Cancellations made with insufficient notice may be subject to a cancellation fee. Specific cancellation terms will be provided with your booking confirmation. We reserve the right to cancel or reschedule bookings in exceptional circumstances and will notify you as soon as possible.</p>

          <h2>5. Service Delivery</h2>
          <p>We will carry out services as described and agreed at the time of booking. Access to the property must be made available at the agreed time. We are not responsible for delays or inability to deliver services where access is not provided. Any specific requirements should be communicated clearly at the time of booking.</p>

          <h2>6. Customer Responsibilities</h2>
          <p>You are responsible for ensuring that our team can safely access the property. You should inform us of any hazards, special requirements, or items requiring particular care. Fragile, valuable, or irreplaceable items should be identified in advance.</p>

          <h2>7. Liability</h2>
          <p>We carry appropriate business insurance. Our liability is limited to the value of the service provided. We are not liable for pre-existing damage, items not disclosed prior to the service, or circumstances beyond our reasonable control.</p>

          <h2>8. Complaints</h2>
          <p>If you are not satisfied with a service, please contact us promptly at {brand.email}. We will investigate and aim to resolve complaints fairly and efficiently.</p>

          <h2>9. Intellectual Property</h2>
          <p>All content on our website, including text, images, and branding, is the property of Alexis &amp; Co and may not be reproduced without permission.</p>

          <h2>10. Governing Law</h2>
          <p>These Terms are governed by the laws of England and Wales. Any disputes will be subject to the exclusive jurisdiction of the courts of England and Wales.</p>

          <h2>11. Changes to These Terms</h2>
          <p>We may update these Terms from time to time. The current version will always be available on this page.</p>

          <h2>12. Contact</h2>
          <p>For any queries regarding these Terms, contact us at: {brand.email}</p>
        </div>
      </section>
    </PageLayout>
  );
}
