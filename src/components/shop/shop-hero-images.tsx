"use client";

import Image from "next/image";
import { motion } from "motion/react";

const float = (delay = 0) => ({
  animate: {
    y: [0, -10, 0],
    rotate: [0, 1.2, -1.2, 0],
  },
  transition: {
    duration: 4,
    delay,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
});

const floatSmall = (delay = 0) => ({
  animate: {
    y: [0, -8, 0],
    rotate: [0, -1.5, 1.5, 0],
  },
  transition: {
    duration: 3.5,
    delay,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
});

export function ShopHeroImages() {
  return (
    <div className="relative flex flex-col items-end gap-3 w-full">

      {/* Large card */}
      <motion.div
        {...float(0)}
        className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl border border-white/10"
      >
        <div className="relative aspect-[4/3]">
          <Image
            src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=85"
            alt="Luxury home accessories"
            fill
            className="object-cover"
            sizes="380px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/70 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1">Bestseller</p>
            <p className="text-white font-semibold text-sm">Luxury Throw Cushions</p>
          </div>
        </div>
      </motion.div>

      {/* Small card row */}
      <div className="flex gap-3 w-full max-w-sm">
        <motion.div
          {...floatSmall(0.6)}
          className="flex-1 relative rounded-2xl overflow-hidden shadow-xl border border-white/10"
        >
          <div className="relative aspect-square">
            <Image
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&q=85"
              alt="Artisan Rugs"
              fill
              className="object-cover"
              sizes="160px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
            <div className="absolute bottom-2.5 left-2.5 right-2.5">
              <p className="text-white font-semibold text-xs leading-tight">Artisan Rugs</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          {...floatSmall(1.2)}
          className="flex-1 relative rounded-2xl overflow-hidden shadow-xl border border-white/10"
        >
          <div className="relative aspect-square">
            <Image
              src="https://images.unsplash.com/photo-1540518614846-7eded433c457?w=300&q=85"
              alt="Neck Pillows"
              fill
              className="object-cover"
              sizes="160px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
            <div className="absolute bottom-2.5 left-2.5 right-2.5">
              <p className="text-white font-semibold text-xs leading-tight">Neck Pillows</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Free delivery badge — bobs on its own cycle */}
      <motion.div
        animate={{ rotate: [-12, -9, -12], y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-6 top-1/3 bg-amber-500 text-stone-900 font-bold text-xs px-4 py-2 rounded-full shadow-lg"
      >
        Free delivery over ₦50k
      </motion.div>
    </div>
  );
}
