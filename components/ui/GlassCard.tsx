"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
};

// Glass card with a gradient hairline and a spotlight that follows the cursor.
export default function GlassCard({ children, className = "", delay = 0, hover = true }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={hover ? onMouseMove : undefined}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      whileHover={hover ? { y: -6 } : undefined}
      className={`glass rounded-2xl transition-shadow duration-300 ${
        hover
          ? "spotlight gradient-border hover:shadow-[0_0_50px_-12px_var(--glow-primary)]"
          : ""
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
