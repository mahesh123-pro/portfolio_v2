"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useIsDesktop } from "@/lib/hooks";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  /** Fraction of the cursor's offset the element follows. 0.25 is subtle. */
  strength?: number;
  /**
   * NOTE: this component sets `inline-block` on its own root. Passing a
   * conflicting display utility (`hidden`, `block`) is unreliable — equal
   * specificity means stylesheet order decides, not class order. To hide or
   * re-display a magnetic element responsively, wrap it in a plain element and
   * put the display utility there.
   */
  className?: string;
};

/**
 * Leans toward the cursor and springs back.
 *
 * Extracted from MagneticButton so nav links and cards can use the same feel
 * without duplicating the spring, and so the reduced-motion and touch bailouts
 * live in exactly one place. Fine pointers only — on touch there is no hover
 * position to lean toward, and the springs would never settle anywhere useful.
 *
 * The springs are critically damped: a button that wobbles after the cursor
 * leaves reads as a toy.
 */
export default function Magnetic({ children, strength = 0.25, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const active = isDesktop && !reduced;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 });

  const onPointerMove = (e: React.PointerEvent) => {
    if (!active || e.pointerType !== "mouse") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left - rect.width / 2) * strength);
    y.set((e.clientY - rect.top - rect.height / 2) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      className={cn("inline-block", className)}
    >
      <motion.div style={active ? { x: sx, y: sy } : undefined}>{children}</motion.div>
    </div>
  );
}
