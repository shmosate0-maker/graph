"use client";

import { motion } from "framer-motion";

const NUM_BLINDS = 16;

export default function GradientBlinds() {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none opacity-70"
      aria-hidden
    >
      <div className="absolute inset-0 flex gap-[2px]">
        {Array.from({ length: NUM_BLINDS }).map((_, i) => (
          <motion.div
            key={i}
            className="flex-1 min-w-0 bg-gradient-to-b from-purple/0 via-purple/25 to-purple/0"
            animate={{
              opacity: [0.3, 0.8, 0.4, 0.6],
              scaleY: [0.85, 1.05, 0.95, 1],
            }}
            transition={{
              duration: 3.5 + (i % 4) * 0.5,
              repeat: Infinity,
              repeatType: "reverse",
              delay: (i / NUM_BLINDS) * 2,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "50% 100%" }}
          />
        ))}
      </div>
    </div>
  );
}
