"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useIsDesktop } from "@/lib/hooks";
import { cn } from "@/lib/cn";

type Props = {
  /** Pinned column — project metadata. Stays put while the visual travels. */
  aside: ReactNode;
  /** The travelling side — the large project visual. */
  children: ReactNode;
  className?: string;
};

/**
 * Sticky storytelling: metadata pins while its visual scrolls past.
 *
 * Below `lg` the two sides stack and stickiness is dropped entirely — a sticky
 * column in a single-column layout just means content that refuses to leave.
 * The visual's scale is scroll-linked rather than hover-linked so it reads as
 * the panel arriving, not as a hover affordance on something that isn't a button.
 */
export default function StickyPanel({ aside, children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const active = isDesktop && !reduced;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 0.98]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.4, 1, 1, 0.5]);

  return (
    <div
      ref={ref}
      className={cn("grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16", className)}
    >
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-32">{aside}</div>
      </div>
      <motion.div
        style={active ? { scale, opacity } : undefined}
        className="lg:col-span-8"
      >
        {children}
      </motion.div>
    </div>
  );
}
