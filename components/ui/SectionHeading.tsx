"use client";

import { motion } from "framer-motion";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({ eyebrow, title, description, align = "center" }: Props) {
  const alignCls = align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`mb-14 flex flex-col gap-3 ${alignCls}`}
    >
      <span className="rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-[var(--cyan)]">
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-bold sm:text-4xl md:text-5xl">
        <span className="text-gradient">{title}</span>
      </h2>
      {description && <p className="max-w-2xl text-[var(--muted)]">{description}</p>}
    </motion.div>
  );
}
