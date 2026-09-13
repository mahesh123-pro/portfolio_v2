"use client";

import { motion, useScroll, useSpring } from "framer-motion";

// Reading position, as one hairline at the very top of the viewport. It was a
// 3px violet→blue→cyan gradient, which on a monochrome page was the single
// loudest element on screen — and it duplicated the identical indicator the
// navbar already draws along its own bottom edge.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-[var(--accent)]"
    />
  );
}
