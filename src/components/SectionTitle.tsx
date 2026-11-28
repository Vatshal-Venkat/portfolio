"use client";

import { motion } from "framer-motion";
import "./SectionTitle.css";

const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
const TOTAL_PARTS = 7;

interface SectionTitleProps {
  part: number;
  label: string;
  as?: "h1" | "h2";
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function SectionTitle({ part, label, as = "h2" }: SectionTitleProps) {
  const roman = ROMAN[part] ?? String(part);
  const Heading = as === "h1" ? motion.h1 : motion.h2;

  return (
    <motion.header
      className="st"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
    >
      <span className="st-ghost" aria-hidden>
        {roman}
      </span>

      <div className="st-row">
        <motion.span
          className="st-part"
          variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0 } }}
          transition={{ duration: 0.6, ease }}
        >
          <span className="st-dot" aria-hidden />
          Part {roman}.
        </motion.span>

        <motion.span
          className="st-rule"
          aria-hidden
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }}
          transition={{ duration: 1.1, ease, delay: 0.15 }}
        />

        <motion.span
          className="st-count"
          aria-hidden
          variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {String(part).padStart(2, "0")} <span>/ {String(TOTAL_PARTS).padStart(2, "0")}</span>
        </motion.span>
      </div>

      <Heading
        className="st-label"
        variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.8, ease, delay: 0.1 }}
      >
        <span className="sr-only">Part {roman}. — </span>
        {label}
      </Heading>
    </motion.header>
  );
}
