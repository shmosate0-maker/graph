"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const printItems = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=700&fit=crop",
    title: "بروشور",
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=500&h=700&fit=crop",
    title: "قائمة طعام",
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&h=700&fit=crop",
    title: "كروت شخصية",
  },
  {
    id: "4",
    image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=500&h=700&fit=crop",
    title: "بوستر",
  },
  {
    id: "5",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=500&h=700&fit=crop",
    title: "كتيب",
  },
];

const TOTAL = printItems.length;
const RADIUS = 280;

export default function PrintMedia() {
  const [activeIndex, setActiveIndex] = useState(0);

  const go = useCallback((delta: number) => {
    setActiveIndex((i) => (i + delta + TOTAL) % TOTAL);
  }, []);

  return (
    <section
      id="print-media"
      className="px-6 sm:px-10 lg:px-20 py-20 sm:py-28 border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-lg sm:text-xl text-white/90 mb-4 font-medium"
        >
          نحول الأفكار الرقمية إلى واقع ملموس بجودة طباعية لا تضاهى
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="text-3xl sm:text-4xl font-bold tracking-tight mb-14 text-center"
        >
          تصاميم المطبوعات
        </motion.h2>

        <div className="relative h-[420px] sm:h-[480px] flex items-center justify-center">
          <div
            className="relative w-full max-w-md mx-auto"
            style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
          >
            {printItems.map((item, i) => {
              const angle = ((i - activeIndex) / TOTAL) * Math.PI * 2;
              const x = Math.sin(angle) * RADIUS;
              const z = -Math.cos(angle) * RADIUS + 300;
              const scale = 0.4 + (1 - Math.abs(i - activeIndex) * 0.2);
              const opacity = i === activeIndex ? 1 : 0.5;
              const zIndex = i === activeIndex ? 10 : 1;

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={false}
                  animate={{
                    x,
                    z,
                    scale,
                    opacity,
                    rotateY: -angle * (180 / Math.PI),
                  }}
                  transition={{ type: "spring", stiffness: 120, damping: 24 }}
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    marginLeft: -120,
                    marginTop: -160,
                    width: 240,
                    height: 320,
                    zIndex,
                  }}
                  className="cursor-pointer"
                  onClick={() => setActiveIndex(i)}
                >
                  <div className="w-full h-full rounded-lg overflow-hidden border border-white/15 bg-black/80 shadow-2xl shadow-purple/20">
                    <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none z-[1]" />
                    <div
                      className="absolute inset-0 rounded-lg"
                      style={{
                        boxShadow: `
                          inset 0 1px 0 rgba(255,255,255,0.08),
                          inset 0 -1px 0 rgba(0,0,0,0.3),
                          0 25px 50px -12px rgba(0,0,0,0.5),
                          0 0 60px rgba(109,40,217,0.15)
                        `,
                      }}
                    />
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="240px"
                      className="object-cover rounded-lg"
                    />
                    <div className="absolute bottom-0 left-0 right-0 py-2 text-center text-sm text-white/90 font-medium bg-gradient-to-t from-black/80 to-transparent rounded-b-lg">
                      {item.title}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => go(-1)}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center text-white hover:bg-purple/20 hover:border-purple/50 transition-all z-20"
            aria-label="Previous"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center text-white hover:bg-purple/20 hover:border-purple/50 transition-all z-20"
            aria-label="Next"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {printItems.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === activeIndex ? "bg-purple w-6" : "bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
