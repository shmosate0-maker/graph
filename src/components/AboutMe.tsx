"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const skills = [
  { name: "Photoshop", percent: 89 },
  { name: "Illustrator", percent: 84 },
  { name: "InDesign", percent: 77 },
  { name: "Canva", percent: 80 },
];

export default function AboutMe() {
  return (
    <section
      id="about"
      className="px-6 sm:px-10 lg:px-20 py-16 sm:py-24 border-t border-white/10"
    >
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold tracking-tight mb-12 text-center"
        >
          نبذة عني
        </motion.h2>

        <div className="flex flex-col items-center gap-10 sm:gap-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden border-2 border-white/10 shadow-[0_0_40px_rgba(109,40,217,0.2)]"
          >
            <Image
              src="/dr-ali-qassim.png"
              alt="Dr. Ali Qassim"
              fill
              sizes="208px"
              className="object-cover object-top"
              priority
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl sm:text-2xl font-semibold text-white"
          >
            Dr. Ali Qassim
          </motion.p>

          <div className="w-full max-w-md space-y-5">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.06 }}
                className="space-y-2"
              >
                <div className="flex justify-between text-sm">
                  <span className="text-white/90 font-medium">{skill.name}</span>
                  <span className="text-purple font-mono tabular-nums">
                    {skill.percent}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 + i * 0.06 }}
                    className="h-full rounded-full bg-gradient-to-r from-purple to-purple/80"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
