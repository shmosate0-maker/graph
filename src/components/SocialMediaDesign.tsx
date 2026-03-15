"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";

type Filter = "all" | "facebook" | "instagram" | "campaign";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "الكل" },
  { id: "instagram", label: "انستقرام" },
  { id: "facebook", label: "فيسبوك" },
  { id: "campaign", label: "حملات إعلانية" },
];

const posts = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=600&fit=crop",
    category: "instagram" as const,
    size: "square" as const,
    tools: "Adobe Photoshop, Illustrator",
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1557682250-702bd8947b9a?w=400&h=700&fit=crop",
    category: "instagram" as const,
    size: "portrait" as const,
    tools: "Photoshop, Canva",
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=600&h=400&fit=crop",
    category: "facebook" as const,
    size: "landscape" as const,
    tools: "Illustrator, Figma",
  },
  {
    id: "4",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=700&fit=crop",
    category: "campaign" as const,
    size: "portrait" as const,
    tools: "Photoshop, After Effects",
  },
  {
    id: "5",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=600&fit=crop",
    category: "facebook" as const,
    size: "square" as const,
    tools: "Illustrator",
  },
  {
    id: "6",
    image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=600&h=400&fit=crop",
    category: "campaign" as const,
    size: "landscape" as const,
    tools: "Photoshop, Illustrator",
  },
  {
    id: "7",
    image: "https://images.unsplash.com/photo-1557683316-973673baf926?w=400&h=700&fit=crop",
    category: "instagram" as const,
    size: "portrait" as const,
    tools: "Photoshop",
  },
  {
    id: "8",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=600&fit=crop",
    category: "instagram" as const,
    size: "square" as const,
    tools: "Figma, Illustrator",
  },
];

const sizeClasses = {
  square: "aspect-square",
  portrait: "aspect-[9/16]",
  landscape: "aspect-video",
};

export default function SocialMediaDesign() {
  const [filter, setFilter] = useState<Filter>("all");
  const [lightbox, setLightbox] = useState<(typeof posts)[0] | null>(null);

  const filtered = filter === "all" ? posts : posts.filter((p) => p.category === filter);

  return (
    <section
      id="social-media"
      className="px-6 sm:px-10 lg:px-20 py-20 sm:py-28 border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold tracking-tight mb-3"
        >
          تصاميم السوشل ميديا
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="text-white/70 text-lg mb-10 max-w-2xl"
        >
          بوستات وقصص وحملات بأحجام مختلفة.
        </motion.p>

        <div className="flex flex-wrap gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                filter === f.id
                  ? "bg-purple text-white"
                  : "bg-white/5 text-white/80 hover:bg-white/10 border border-white/10"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="columns-2 sm:columns-3 gap-4 space-y-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((post, i) => (
              <motion.div
                key={post.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="break-inside-avoid mb-4"
              >
                <button
                  type="button"
                  onClick={() => setLightbox(post)}
                  className="block w-full text-left rounded-xl overflow-hidden border border-white/10 bg-black/40 shadow-[0_0_30px_rgba(109,40,217,0.25)] hover:shadow-[0_0_40px_rgba(109,40,217,0.35)] transition-shadow duration-300 focus:outline-none focus:ring-2 focus:ring-purple focus:ring-offset-2 focus:ring-offset-black"
                >
                  <div className={`relative ${sizeClasses[post.size]}`}>
                    <Image
                      src={post.image}
                      alt={`Post ${post.id}`}
                      fill
                      sizes="(max-width: 640px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative max-w-4xl w-full max-h-[85vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="relative w-full aspect-video max-h-[70vh] rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src={lightbox.image}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
              <p className="mt-4 text-white/80 text-center text-sm sm:text-base">
                الأدوات: {lightbox.tools}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
