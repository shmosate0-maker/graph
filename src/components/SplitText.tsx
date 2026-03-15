"use client";

import { motion } from "framer-motion";

type SplitType = "chars" | "words";

type SplitTextProps = {
  text: string;
  splitType?: SplitType;
  className?: string;
  as?: "span" | "p" | "h1" | "h2" | "h3";
  delay?: number;
  duration?: number;
  from?: { opacity: number; y: number };
  /** تأخير قبل بدء أول حرف/كلمة (بالثواني) */
  startDelay?: number;
};

const defaultFrom = { opacity: 0, y: 40 };
const defaultTo = { opacity: 1, y: 0 };

export default function SplitText({
  text,
  splitType = "chars",
  className = "",
  as: Tag = "span",
  delay = 0.05,
  duration = 0.5,
  from = defaultFrom,
  startDelay = 0,
}: SplitTextProps) {
  const parts =
    splitType === "chars"
      ? text.split("")
      : text.split(/(\s+)/).filter((s) => s.length > 0);

  return (
    <Tag className={`inline-block ${className}`}>
      {parts.map((part, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={from}
          animate={defaultTo}
          transition={{
            duration,
            delay: startDelay + delay * i,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          style={{ whiteSpace: part.match(/\s+/) ? "pre" : "normal" }}
        >
          {part}
        </motion.span>
      ))}
    </Tag>
  );
}
