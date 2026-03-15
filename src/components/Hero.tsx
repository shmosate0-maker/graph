"use client";

import { motion } from "framer-motion";
import GradientBlinds from "./GradientBlinds";
import HeroGraphic from "./HeroGraphic";
import SplitText from "./SplitText";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center px-6 sm:px-10 lg:px-20 pt-24 pb-16 overflow-hidden">
      <GradientBlinds />
      <HeroGraphic />
      <div className="relative z-10 max-w-4xl">
        <p className="text-purple font-mono text-sm sm:text-base tracking-widest uppercase mb-4">
          <SplitText
            text="Graphic Designer"
            splitType="chars"
            as="span"
            delay={0.04}
            duration={0.4}
          />
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
          <SplitText
            text="I turn ideas into "
            splitType="chars"
            as="span"
            delay={0.03}
            duration={0.35}
          />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple to-purple/80">
            <SplitText
              text="bold visual stories"
              splitType="chars"
              as="span"
              delay={0.03}
              duration={0.35}
              startDelay={0.55}
            />
          </span>
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="mt-8 max-w-xl"
        >
          <p className="text-lg sm:text-xl text-white/80 leading-relaxed">
            <SplitText
              text="About me: I blend creativity with strategy. Every logo, post, and print piece is crafted to communicate clearly and leave a lasting impression. From brand identity to social campaigns and print media—I design with purpose."
              splitType="words"
              as="span"
              delay={0.02}
              duration={0.25}
            />
          </p>
        </motion.div>
      </div>
    </section>
  );
}
