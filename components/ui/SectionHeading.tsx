"use client";

import { motion } from "framer-motion";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  /** Editorial section number, e.g. "02". Rendered oversized and outlined. */
  index?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  index,
  align = "left",
}: Props) {
  const centered = align === "center";

  return (
    <motion.header
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-10 sm:mb-14 ${centered ? "text-center" : ""}`}
    >
      {/* The numeral is a quiet index mark, not a headline. It used to render at
          48–60px, competing with the section title beside it for the eye. */}
      <div
        className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}
      >
        {index && !centered && (
          <span className="index text-base sm:text-lg" aria-hidden>
            {index}
          </span>
        )}
        <span className="label">{eyebrow}</span>
      </div>

      <hr className="rule my-5" />

      <div
        className={`flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between ${
          centered ? "items-center" : ""
        }`}
      >
        <h2 className="display display-lg measure-tight">{title}</h2>
        {description && (
          <p className="measure text-sm leading-relaxed text-[var(--muted)] sm:text-base lg:max-w-sm">
            {description}
          </p>
        )}
      </div>
    </motion.header>
  );
}
