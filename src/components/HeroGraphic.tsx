"use client";

import { motion } from "framer-motion";

export default function HeroGraphic() {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden opacity-60 md:opacity-100"
      aria-hidden
    >
      {/* خلفية شبكة خفيفة */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(109,40,217,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(109,40,217,0.5) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* أشكال دائرية متحركة */}
      <motion.div
        className="absolute w-64 h-64 rounded-full border border-purple/20 top-[15%] right-[10%]"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-40 h-40 rounded-full bg-purple/10 top-[25%] right-[25%]"
        animate={{
          x: [0, 20, 0],
          y: [0, -15, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-20 h-20 rounded-full border-2 border-purple/30 bottom-[30%] right-[15%]"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* منحنى يشبه Pen Tool */}
      <motion.svg
        className="absolute w-72 h-72 top-[20%] right-[5%] text-purple/20"
        viewBox="0 0 200 200"
        fill="none"
      >
        <motion.path
          d="M 20 100 Q 60 40 100 80 T 180 100"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{
            pathLength: [0, 1, 1],
            opacity: [0, 0.4, 0.25],
          }}
          transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1 }}
        />
        <motion.path
          d="M 30 120 C 80 60 120 140 170 100"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{
            pathLength: [0, 1],
            opacity: [0, 0.2],
          }}
          transition={{ duration: 3, repeat: Infinity, repeatDelay: 0.5 }}
        />
      </motion.svg>

      {/* مستطيلات توحي بالتصميم */}
      <motion.div
        className="absolute w-24 h-32 border border-white/10 top-[40%] right-[20%]"
        animate={{
          rotate: [0, 5, -3, 0],
          y: [0, -8, 0],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-16 h-20 bg-purple/20 bottom-[35%] right-[30%]"
        animate={{
          scaleY: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* نقاط / نقاط شبكة */}
      {[1, 2, 3, 4, 5].map((i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-purple/40"
          style={{
            top: `${25 + i * 12}%`,
            right: `${8 + (i % 3) * 12}%`,
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 2 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.2,
          }}
        />
      ))}

      {/* توهج بنفسجي خفيف */}
      <div
        className="absolute top-1/2 right-0 w-[50vw] h-[60vh] -translate-y-1/2 bg-gradient-to-l from-purple/15 to-transparent blur-3xl"
        aria-hidden
      />
    </div>
  );
}
