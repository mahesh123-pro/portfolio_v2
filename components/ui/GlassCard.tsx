"use client";

import { motion } from "framer-motion";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
};

export default function GlassCard({ children, className = "", delay = 0, hover = true }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      whileHover={hover ? { y: -6 } : undefined}
      className={`glass rounded-2xl transition-shadow duration-300 ${
        hover ? "hover:shadow-[0_0_50px_-12px_var(--glow-primary)]" : ""
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
