"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { ProductImage } from "@/src/data/shop/types";

export function ProductImageCarousel({ images }: { images: ProductImage[] }) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  function go(idx: number) {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  }
  function prev() { go(current === 0 ? images.length - 1 : current - 1); }
  function next() { go(current === images.length - 1 ? 0 : current + 1); }

  return (
    <div className="flex flex-col gap-4">
      {/* Main image */}
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-stone-100 shadow-sm">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={images[current].src}
              alt={images[current].alt}
              fill
              className="object-cover"
              priority
              sizes="(max-width:768px) 100vw, 50vw"
            />
          </motion.div>
        </AnimatePresence>

        {images.length > 1 && (
          <>
            <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 shadow flex items-center justify-center hover:bg-white transition-colors z-10">
              <ChevronLeft className="w-5 h-5 text-stone-700" />
            </button>
            <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 shadow flex items-center justify-center hover:bg-white transition-colors z-10">
              <ChevronRight className="w-5 h-5 text-stone-700" />
            </button>
          </>
        )}

        {/* Dots */}
        {images.length > 1 && (
          <div className="absolute bottom-4 inset-x-0 flex justify-center gap-1.5 z-10">
            {images.map((_, i) => (
              <button key={i} onClick={() => go(i)} className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-stone-900 w-5" : "bg-stone-400"}`} />
            ))}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((img, i) => (
            <button key={i} onClick={() => go(i)} className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${i === current ? "border-stone-900 shadow-sm" : "border-stone-200 opacity-60 hover:opacity-100"}`}>
              <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="80px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
