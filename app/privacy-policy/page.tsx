import type { Metadata } from "next";
import { PageLayout } from "@/src/components/layout/page-layout";
import { PageHero } from "@/src/components/sections/page-hero";
import { brand } from "@/src/config/brand";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Alexis & Co collects, uses and protects your personal information." };

export default function PrivacyPolicyPage() {
  return (
    <PageLayout>
      <PageHero eyebrow="Legal" title="Privacy Policy" description={`Last updated: January 2025`} size="sm" />
      <section className="section-py bg-white">
        <div className="container-brand max-w-3xl mx-auto prose-brand">
          <p className="text-sm text-[#64748B] mb-8 p-4 bg-[#EAF4FC] rounded-xl border border-[#D1E4F5]">
            <strong>Note:</strong> This is a template privacy policy. It should be reviewed by a qualified legal professional and updated with business-specific details before publishing.
          </p>

          <h2>1. Who We Are</h2>
          <p>Alexis &amp; Co ("{brand.name}") is a professional cleaning and property care company. References to "we", "us", or "our" in this policy refer to Alexis &amp; Co. Our contact email is {brand.email}.</p>

          <h2>2. Information We Collect</h2>
          <p>We collect information you provide when you:</p>
          <ul>
            <li>Submit a booking request or service enquiry</li>
            <li>Complete our contact form</li>
            <li>Apply for a job through our careers section</li>
            <li>Subscribe to our newsletter</li>
            <li>Communicate with us by phone, email or other channels</li>
          </ul>
          <p>This may include your name, email address, phone number, home or business address, and service preferences. When applying for employment, it may include CV and cover letter documents, educational background, employment history, and professional references.</p>

          <h2>3. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Process and fulfil service bookings and enquiries</li>
            <li>Communicate with you about your booking, service or enquiry</li>
            <li>Process job applications and manage recruitment</li>
            <li>Send newsletter communications where you have subscribed</li>
            <li>Improve our services and website</li>
            <li>Meet our legal obligations</li>
          </ul>

          <h2>4. Legal Basis for Processing</h2>
          <p>We process your personal data on the following legal bases: contractual necessity (to fulfil a service booking), legitimate interests (to respond to enquiries and manage our business), consent (for newsletter subscriptions), and legal obligation where applicable.</p>

          <h2>5. Data Storage and Security</h2>
          <p>Your personal data is stored securely. We take appropriate technical and organisational measures to protect your information against unauthorised access, loss or misuse. Uploaded documents, including CVs and cover letters, are stored securely and accessed only by authorised personnel involved in recruitment.</p>

          <h2>6. Cookies</h2>
          <p>Our website may use cookies to improve your browsing experience. We use essential cookies required for the website to function. We will notify you of any additional cookies and seek your consent where required.</p>

          <h2>7. Sharing Your Information</h2>
          <p>We do not sell, rent, or trade your personal information. We may share information with trusted service providers who assist us in operating our business (such as email or hosting providers), subject to appropriate data protection agreements. We may disclose information where required by law.</p>

          <h2>8. Retention</h2>
          <p>We retain your personal data only for as long as necessary for the purposes for which it was collected, or as required by law. Job application data is retained for a reasonable period after the conclusion of a recruitment process.</p>

          <h2>9. Your Rights</h2>
          <p>You have the right to access, rectify, or request deletion of your personal data. You may also object to or request restriction of processing. To exercise these rights, contact us at {brand.email}.</p>

          <h2>10. Changes to This Policy</h2>
          <p>We may update this privacy policy from time to time. The updated version will be posted on this page with a revised date.</p>

          <h2>11. Contact</h2>
          <p>For any privacy-related queries, contact us at: {brand.email}</p>
        </div>
      </section>
    </PageLayout>
  );
}
