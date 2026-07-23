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
      className={`mb-12 sm:mb-16 ${centered ? "text-center" : ""}`}
    >
      <div
        className={`flex items-baseline gap-4 ${centered ? "justify-center" : ""}`}
      >
        {index && !centered && (
          <span className="index text-4xl sm:text-5xl" aria-hidden>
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
        <h2 className="display display-lg max-w-3xl">{title}</h2>
        {description && (
          <p className="max-w-md text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            {description}
          </p>
        )}
      </div>
    </motion.header>
  );
}
