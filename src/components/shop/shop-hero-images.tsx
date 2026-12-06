"use client";

import Image from "next/image";
import { motion, AnimatePresence, type Variants } from "motion/react";
import { useEffect, useState } from "react";

const slides = [
  {
    src:     "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=85",
    alt:     "Luxury Throw Cushions",
    label:   "Bestseller",
    caption: "Luxury Throw Cushions",
  },
  {
    src:     "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=85",
    alt:     "Artisan Rugs",
    label:   "New Arrival",
    caption: "Artisan Rugs",
  },
  {
    src:     "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&q=85",
    alt:     "Neck Pillows",
    label:   "Top Rated",
    caption: "Neck Pillows",
  },
  {
    src:     "https://images.unsplash.com/photo-1567016432779-094069958ea5?w=600&q=85",
    alt:     "Home Comfort",
    label:   "Popular",
    caption: "Home Comfort",
  },
];

// Shake keyframes: slide in from right → wobble → settle
const cardVariants: Variants = {
  enter: {
    x: 120,
    rotate: 6,
    opacity: 0,
    scale: 0.92,
  },
  center: {
    x: 0,
    rotate: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut",
      x:       { type: "spring", stiffness: 300, damping: 18 },
      rotate:  { type: "spring", stiffness: 260, damping: 14 },
    },
  },
  exit: {
    x: -120,
    rotate: -5,
    opacity: 0,
    scale: 0.92,
    transition: { duration: 0.4, ease: "easeIn" },
  },
};

export function ShopHeroImages() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <div className="relative w-full flex flex-col items-end gap-3">

      {/* Carousel window */}
      <div className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl border border-white/10 aspect-[4/3]">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={current}
            variants={cardVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0"
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              className="object-cover"
              sizes="380px"
              priority={current === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/75 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1">{slide.label}</p>
              <p className="text-white font-bold text-sm">{slide.caption}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dot indicators */}
        <div className="absolute top-3 right-3 flex gap-1.5 z-10">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 ${
                i === current
                  ? "w-5 h-2 bg-amber-400"
                  : "w-2 h-2 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Thumbnail strip — highlights the active slide */}
      <div className="flex gap-2 w-full max-w-sm">
        {slides.map((s, i) => (
          <motion.button
            key={i}
            onClick={() => setCurrent(i)}
            animate={i === current ? { scale: 1, opacity: 1 } : { scale: 0.93, opacity: 0.55 }}
            transition={{ duration: 0.25 }}
            className="flex-1 relative rounded-xl overflow-hidden border-2 transition-colors duration-300 aspect-square"
            style={{ borderColor: i === current ? "#f59e0b" : "rgba(255,255,255,0.1)" }}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              className="object-cover"
              sizes="80px"
            />
          </motion.button>
        ))}
      </div>

      {/* Free delivery badge */}
      <motion.div
        animate={{ rotate: [-12, -9, -12], y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-6 top-1/3 bg-amber-500 text-stone-900 font-bold text-xs px-4 py-2 rounded-full shadow-lg pointer-events-none"
      >
        Free delivery over ₦50k
      </motion.div>
    </div>
  );
}
