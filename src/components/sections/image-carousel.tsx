"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Slide {
  src: string;
  alt: string;
  objectPosition?: string;
}

interface ImageCarouselProps {
  slides: Slide[];
  aspectRatio?: string;
  autoPlay?: boolean;
  interval?: number;
  className?: string;
}

export function ImageCarousel({
  slides,
  aspectRatio = "aspect-[4/3]",
  autoPlay = true,
  interval = 4000,
  className = "",
}: ImageCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = useCallback((idx: number, dir: number) => {
    setDirection(dir);
    setCurrent(idx);
  }, []);

  const next = useCallback(() => {
    go(current === slides.length - 1 ? 0 : current + 1, 1);
  }, [current, slides.length, go]);

  const prev = useCallback(() => {
    go(current === 0 ? slides.length - 1 : current - 1, -1);
  }, [current, slides.length, go]);

  useEffect(() => {
    if (!autoPlay || slides.length < 2) return;
    const timer = setInterval(next, interval);
    return () => clearInterval(timer);
  }, [autoPlay, interval, next, slides.length]);

  return (
    <div className={`relative rounded-2xl overflow-hidden ${aspectRatio} ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current}
          initial={{ opacity: 0, x: direction * 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -60 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slides[current].src}
            alt={slides[current].alt}
            fill
            className={`object-cover ${slides[current].objectPosition ?? "object-top"}`}
            sizes="(max-width:1024px) 100vw, 50vw"
            priority={current === 0}
          />
        </motion.div>
      </AnimatePresence>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#082C63]/20 to-transparent pointer-events-none" />

      {/* Prev / Next buttons */}
      {slides.length > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 hover:bg-white shadow flex items-center justify-center transition-colors z-10"
          >
            <ChevronLeft className="w-5 h-5 text-[#082C63]" />
          </button>
          <button
            onClick={next}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 hover:bg-white shadow flex items-center justify-center transition-colors z-10"
          >
            <ChevronRight className="w-5 h-5 text-[#082C63]" />
          </button>
        </>
      )}

      {/* Dot indicators */}
      {slides.length > 1 && (
        <div className="absolute bottom-3 inset-x-0 flex justify-center gap-1.5 z-10">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i, i > current ? 1 : -1)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current
                  ? "bg-white w-5"
                  : "bg-white/50 w-1.5"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
