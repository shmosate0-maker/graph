"use client";

import { motion } from "framer-motion";
import { Palette, Share2, FileImage } from "lucide-react";

const categories = [
  {
    title: "Visual Identity (Branding)",
    description:
      "Logos, color systems, typography, and brand guidelines that define who you are.",
    icon: Palette,
    gradient: "from-purple/20 to-purple/5",
    border: "border-purple/30",
  },
  {
    title: "Social Media Design",
    description:
      "Scroll-stopping posts, stories, and campaigns built for engagement and reach.",
    icon: Share2,
    gradient: "from-purple/20 to-purple/5",
    border: "border-purple/30",
  },
  {
    title: "Print Media",
    description:
      "Brochures, business cards, posters, and packaging that look as good in hand as on screen.",
    icon: FileImage,
    gradient: "from-purple/20 to-purple/5",
    border: "border-purple/30",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function WorkCategories() {
  return (
    <section className="px-6 sm:px-10 lg:px-20 py-20 sm:py-28">
      <motion.div
        className="max-w-6xl mx-auto"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={container}
      >
        <motion.h2
          variants={item}
          className="text-3xl sm:text-4xl font-bold tracking-tight mb-3"
        >
          Work Categories
        </motion.h2>
        <motion.p
          variants={item}
          className="text-white/70 text-lg mb-12 max-w-2xl"
        >
          From brand systems to social content and print—each discipline
          delivered with the same level of craft.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {categories.map((cat) => (
            <motion.article
              key={cat.title}
              variants={item}
              className={`glass rounded-2xl p-6 sm:p-8 border ${cat.border} bg-gradient-to-br ${cat.gradient} hover:border-purple/50 transition-colors duration-300`}
            >
              <div className="w-12 h-12 rounded-xl bg-purple/20 flex items-center justify-center mb-5">
                <cat.icon className="w-6 h-6 text-purple" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{cat.title}</h3>
              <p className="text-white/75 text-sm sm:text-base leading-relaxed">
                {cat.description}
              </p>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
