"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { REVEAL, RISE, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  /** Stagger position. Each step delays by 60ms. */
  delay?: number;
  /** Rise distance in px. Defaults to the shared RISE token. */
  y?: number;
  as?: "div" | "section" | "header" | "li" | "article" | "span" | "p";
  className?: string;
};

/**
 * The site's one scroll-reveal.
 *
 * This existed as a copy-pasted `initial`/`whileInView`/`viewport`/`transition`
 * literal in 23 files with three different viewport margins, so reveals fired at
 * slightly different points down the page. One component, one margin.
 *
 * Reduced motion is handled globally by `<MotionConfig reducedMotion="user">` in
 * LenisProvider — it drops the transform and keeps the opacity fade, which is
 * the gentler equivalent rather than no feedback at all.
 */
export default function Reveal({
  children,
  delay = 0,
  y = RISE,
  as = "div",
  className,
}: Props) {
  const Tag = motion[as];

  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ ...REVEAL, delay: delay * 0.06 }}
      className={cn(className)}
    >
      {children}
    </Tag>
  );
}
