import Link from "next/link";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { IconFacebook, IconInstagram, IconTwitterX, IconLinkedin } from "@/src/components/ui/social-icons";
import { brand } from "@/src/config/brand";
import { services } from "@/src/data/services";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Why Choose Us", href: "/why-us" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

const socialLinks = [
  { icon: IconFacebook, href: brand.social.facebook, label: "Facebook" },
  { icon: IconInstagram, href: brand.social.instagram, label: "Instagram" },
  { icon: IconTwitterX, href: brand.social.twitter, label: "X (Twitter)" },
  { icon: IconLinkedin, href: brand.social.linkedin, label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="bg-[#082C63] text-white">
      <div className="container-brand py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center">
                <span className="text-white font-bold text-sm font-serif">A</span>
              </div>
              <div>
                <div className="font-serif font-bold text-white text-lg leading-none">ALEXIS</div>
                <div className="text-[10px] text-[#EAF4FC] font-semibold tracking-widest leading-none">&amp; CO</div>
              </div>
            </Link>
            <p className="text-[#93B8D8] text-sm leading-relaxed mb-6 max-w-xs">
              Professional cleaning services for homes, offices and commercial spaces — delivered with precision, reliability and care.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label} className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#0878D1] flex items-center justify-center transition-colors text-white">
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white text-sm uppercase tracking-wide mb-5">Our Services</h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-[#93B8D8] text-sm hover:text-white transition-colors">{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white text-sm uppercase tracking-wide mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[#93B8D8] text-sm hover:text-white transition-colors">{link.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/book-service" className="text-[#EAF4FC] text-sm font-semibold hover:text-white transition-colors">Book a Service →</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white text-sm uppercase tracking-wide mb-5">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#0878D1] mt-0.5 shrink-0" />
                <a href={`mailto:${brand.email}`} className="text-[#93B8D8] text-sm hover:text-white transition-colors">{brand.email}</a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#0878D1] mt-0.5 shrink-0" />
                <span className="text-[#93B8D8] text-sm">{brand.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0878D1] mt-0.5 shrink-0" />
                <span className="text-[#93B8D8] text-sm">{brand.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#0878D1] mt-0.5 shrink-0" />
                <div className="text-[#93B8D8] text-sm space-y-0.5">
                  <div>{brand.businessHours.weekdays}</div>
                  <div>{brand.businessHours.saturday}</div>
                  <div>{brand.businessHours.sunday}</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-brand py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#93B8D8] text-xs">© 2025 Alexis &amp; Co. All rights reserved.</p>
          <div className="flex gap-5">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-[#93B8D8] text-xs hover:text-white transition-colors">{link.label}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
