"use client";

import { motion } from "framer-motion";
import HeroGraphic from "./HeroGraphic";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center px-6 sm:px-10 lg:px-20 pt-24 pb-16 overflow-hidden">
      <HeroGraphic />
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-4xl"
      >
        <motion.p
          variants={item}
          className="text-purple font-mono text-sm sm:text-base tracking-widest uppercase mb-4"
        >
          Graphic Designer
        </motion.p>
        <motion.h1
          variants={item}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]"
        >
          I turn ideas into{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple to-purple/80">
            bold visual stories
          </span>
        </motion.h1>
        <motion.div variants={item} className="mt-8 max-w-xl">
          <p className="text-lg sm:text-xl text-white/80 leading-relaxed">
            About me: I blend creativity with strategy. Every logo, post, and
            print piece is crafted to communicate clearly and leave a lasting
            impression. From brand identity to social campaigns and print media—I
            design with purpose.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
