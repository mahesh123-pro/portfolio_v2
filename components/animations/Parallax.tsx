"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useIsDesktop } from "@/lib/hooks";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  /**
   * How far the element drifts against the scroll, in px, across the time it is
   * on screen. Negative moves it up (slower than the page). Keep it small —
   * anything past ~80 reads as a glitch rather than depth.
   */
  distance?: number;
  /** Scale at the far end of the travel. 1 disables scaling. */
  scale?: number;
  className?: string;
};

/**
 * Scroll-linked drift. The whole depth budget for the site now that WebGL is gone.
 *
 * Off below 768px and under reduced motion: on a phone the travel is a large
 * fraction of the viewport, so it reads as jitter rather than parallax, and it
 * costs a scroll subscription for nothing.
 */
export default function Parallax({ children, distance = -60, scale = 1, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const active = isDesktop && !reduced;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, distance]);
  const s = useTransform(scrollYProgress, [0, 0.5, 1], [1, scale, 1]);

  return (
    <div ref={ref} className={cn(className)}>
      <motion.div style={active ? { y, scale: scale === 1 ? undefined : s } : undefined}>
        {children}
      </motion.div>
    </div>
  );
}
