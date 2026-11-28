"use client";

import type { Variants } from "motion/react";

// ─── Fade In ──────────────────────────────────────────────────────────────────
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

// ─── Fade Up ──────────────────────────────────────────────────────────────────
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// ─── Fade Down ────────────────────────────────────────────────────────────────
export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// ─── Fade Left ────────────────────────────────────────────────────────────────
export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// ─── Fade Right ───────────────────────────────────────────────────────────���───
export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// ─── Scale In ─────────────────────────────────────────────────────────────────
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

// ─── Stagger Container ────────────────────────────────────────────────────────
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

// ─── Stagger Container (slow) ─────────────────────────────────────────────────
export const staggerContainerSlow: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

// ─── Card Hover ───────────────────────────────────────────────────────────────
export const cardHover = {
  rest: { y: 0, boxShadow: "0 1px 3px rgba(8,44,99,0.08)" },
  hover: { y: -4, boxShadow: "0 12px 32px rgba(8,44,99,0.15)", transition: { duration: 0.25, ease: "easeOut" } },
};

// ─── Button Tap ───────────────────────────────────────────────────────────────
export const buttonTap = { scale: 0.97 };

// ─── Accordion ────────────────────────────────────────────────────────────────
export const accordionContent: Variants = {
  hidden: { height: 0, opacity: 0 },
  visible: { height: "auto", opacity: 1, transition: { duration: 0.3, ease: "easeOut" } },
};

// ─── Page Transition ──────────────────────────────────────────────────────────
export const pageTransition: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.25, ease: "easeIn" } },
};

// ─── Nav Dropdown ─────────────────────────────────────────────────────────────
export const navDropdown: Variants = {
  hidden: { opacity: 0, y: -8, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.2, ease: "easeOut" } },
  exit: { opacity: 0, y: -8, scale: 0.97, transition: { duration: 0.15, ease: "easeIn" } },
};

// ─── Mobile Nav ───────────────────────────────────────────────────────────────
export const mobileNav: Variants = {
  hidden: { x: "100%" },
  visible: { x: 0, transition: { duration: 0.3, ease: [0.32, 0.72, 0, 1] } },
  exit: { x: "100%", transition: { duration: 0.25, ease: [0.32, 0.72, 0, 1] } },
};

// ─── Hero Text Entrance ───────────────────────────────────────────────────────
export const heroText: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: "easeOut" },
  }),
};

// ─── Image Reveal ─────────────────────────────────────────────────────────────
export const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 1.04 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" } },
};
