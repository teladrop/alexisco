"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, BadgeCheck, Award, ThumbsUp, Shield } from "lucide-react";
import { Button } from "@/src/components/ui/button";

const trustBadges = [
  { icon: BadgeCheck, label: "Fully Insured" },
  { icon: Award,      label: "Professional Standards" },
  { icon: ThumbsUp,   label: "5-Star Rated Service" },
  { icon: Shield,     label: "Vetted & DBS Checked" },
];

const accreditations = [
  { icon: BadgeCheck, label: "Fully Insured" },
  { icon: Award, label: "Professional Standards" },
  { icon: ThumbsUp, label: "5-Star Rated Service" },
  { icon: Shield, label: "Vetted & DBS Checked" },
];

export function Hero() {
  return (
    <section className="relative flex flex-col bg-gradient-to-br from-[#F7F9FC] via-white to-[#EAF4FC] overflow-hidden min-h-[80vh] lg:min-h-[92vh]">

      {/* Background decorative */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-full lg:w-[55%] h-full bg-gradient-to-l from-[#EAF4FC]/60 to-transparent" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#0878D1]/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      </div>

      {/* Main content */}
      <div className="container-brand relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center pt-14 pb-6 lg:py-20">

        {/* Left — text */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">

          {/* ── Mobile-only transparent cover label ── */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="sm:hidden mb-5 self-center"
          >
            <span
              className="inline-block font-sans text-[0.6rem] font-bold tracking-[0.22em] uppercase px-4 py-1.5 rounded-full border border-[#0878D1]/30"
              style={{
                background: "rgba(8,120,209,0.08)",
                color: "#0878D1",
                backdropFilter: "blur(6px)",
                WebkitBackdropFilter: "blur(6px)",
              }}
            >
              ✦ &nbsp;Premium Services&nbsp; ✦
            </span>
          </motion.div>

          {/* Eyebrow — desktop / tablet only */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="hidden sm:inline-flex items-center gap-2 bg-[#EAF4FC] border border-[#D1E4F5] rounded-full px-4 py-1.5 mb-6"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-[#0878D1]" />
            <span className="text-xs font-semibold tracking-widest text-[#0878D1] uppercase">
              Premium Cleaning &amp; Concierge Services
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-serif text-[2.75rem] leading-[1.1] sm:text-5xl lg:text-6xl font-bold text-[#082C63] mb-5"
          >
            Cleaner Spaces.
            <br />
            <span className="text-[#0878D1]">Greater Living.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="text-base sm:text-lg text-[#64748B] leading-relaxed mb-8 max-w-md"
          >
            Professional cleaning services for homes, offices and commercial spaces — delivered with precision, reliability and care.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
          >
            <Button asChild size="xl" variant="default" className="w-full sm:w-auto">
              <Link href="/book-service" className="flex items-center justify-center gap-2">
                Book a Service <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild size="xl" variant="outline" className="w-full sm:w-auto">
              <Link href="/services">Discover Our Services</Link>
            </Button>
          </motion.div>

          {/* ── Accreditation icons — mobile only ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="sm:hidden mt-8 w-full"
          >
            <div className="h-px bg-[#D1E4F5] mb-5" />
            <div className="flex items-center justify-center gap-6">
              {accreditations.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  title={label}
                  className="w-9 h-9 rounded-full bg-[#EAF4FC] flex items-center justify-center"
                >
                  <Icon className="w-4 h-4 text-[#0878D1]" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right — desktop image only */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative hidden lg:block"
        >
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl">
            <Image
              src="/alexisco/hero.png"
              alt="Professional cleaning service — Alexis & Co"
              fill
              className="object-cover object-top"
              priority
              sizes="50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#082C63]/20 to-transparent" />
          </div>
          {/* Floating rating badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="absolute -bottom-4 -left-6 bg-white rounded-xl p-4 shadow-lg border border-[#D1E4F5]"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#EAF4FC] flex items-center justify-center">
                <Star className="w-5 h-5 text-[#0878D1] fill-[#0878D1]" />
              </div>
              <div>
                <div className="font-serif font-bold text-[#082C63] text-base">5.0 Rating</div>
                <div className="text-xs text-[#64748B]">Trusted by clients</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Social proof bar ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="w-full bg-white border-t border-[#D1E4F5] mt-auto"
      >
        <div className="container-brand">
          <div className="flex items-center justify-between py-4">
            <div className="flex-1 flex flex-col items-center gap-0.5">
              <div className="font-serif text-2xl font-bold text-[#082C63]">500+</div>
              <div className="text-[11px] text-[#64748B] text-center leading-tight">Happy Clients</div>
            </div>
            <div className="w-px h-10 bg-[#D1E4F5] shrink-0" />
            <div className="flex-1 flex flex-col items-center gap-0.5">
              <div className="font-serif text-2xl font-bold text-[#082C63]">4.9★</div>
              <div className="text-[11px] text-[#64748B] text-center leading-tight">Average Rating</div>
            </div>
            <div className="w-px h-10 bg-[#D1E4F5] shrink-0" />
            <div className="flex-1 flex flex-col items-center gap-0.5">
              <div className="font-serif text-2xl font-bold text-[#082C63]">100%</div>
              <div className="text-[11px] text-[#64748B] text-center leading-tight">Eco-Friendly Products</div>
            </div>
          </div>
        </div>
      </motion.div>

    </section>
  );
}
