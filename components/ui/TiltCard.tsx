"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useIsDesktop } from "@/lib/hooks";
import { cn } from "@/lib/cn";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Maximum tilt in degrees on each axis. */
  max?: number;
  /** Adds a soft radial highlight that tracks the cursor. */
  glare?: boolean;
};

// 3D tilt-on-hover wrapper. Extracted from the copies inlined in Hero.tsx and
// VisitingCard.tsx so cards across the site can share one implementation.
//
// Deliberately CSS transforms rather than WebGL: a page can carry dozens of
// these for the cost of a few compositor layers, where dozens of canvases would
// not survive a Lighthouse run.
export default function TiltCard({ children, className = "", max = 8, glare = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  // Tilt needs a hover position to follow, so it is desktop-and-motion only.
  const active = isDesktop && !reduced;

  // -0.5 … 0.5 relative to the card's centre
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), {
    stiffness: 220,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), {
    stiffness: 220,
    damping: 20,
  });

  const gx = useTransform(px, [-0.5, 0.5], ["0%", "100%"]);
  const gy = useTransform(py, [-0.5, 0.5], ["0%", "100%"]);
  const glareBg = useMotionTemplate`radial-gradient(240px circle at ${gx} ${gy}, rgba(255,255,255,0.10), transparent 65%)`;

  const onMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const reset = () => {
    px.set(0);
    py.set(0);
  };

  // One tree, always. This used to early-return a plain <div> when reduced
  // motion was on, which hydration-mismatched every card that used it: the hook
  // resolves false during SSR and true on a client asking for reduced motion,
  // so the server sent the tilt wrapper and the client rendered the plain one.
  // React reported "some attributes of the server rendered HTML didn't match…
  // This won't be patched up" — meaning the stale classes stayed on the page.
  // Motion is switched off by withholding the style, not by changing the tree.
  return (
    <motion.div
      ref={ref}
      onMouseMove={active ? onMove : undefined}
      onMouseLeave={active ? reset : undefined}
      style={
        active
          ? { rotateX, rotateY, transformPerspective: 900, transformStyle: "preserve-3d" }
          : undefined
      }
      className={cn("relative", className)}
    >
      {children}
      {glare && active && (
        <motion.span
          aria-hidden
          style={{ background: glareBg }}
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
        />
      )}
    </motion.div>
  );
}
