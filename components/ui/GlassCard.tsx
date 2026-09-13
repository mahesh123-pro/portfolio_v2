"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { REVEAL, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /**
   * The full hover treatment: lift, cursor wash, and a border that lights where
   * the pointer is. Turn it off for surfaces that should hold still — a form,
   * a stat row, anything the reader is meant to work inside rather than click.
   */
  hover?: boolean;
};

/**
 * The card.
 *
 * One surface, one hover, used by every section. The hover is three composed
 * CSS classes rather than a Framer `whileHover`, because they are all
 * compositor-only and none of them need React to re-render — the only thing JS
 * contributes is the pointer position.
 *
 * That position is written straight to the DOM node as --mx/--my and never held
 * in state: a `useState` here would re-render the card on every mousemove, and
 * with fifteen of these on screen that is a dropped frame per pointer sample.
 * It is also coalesced to one write per animation frame, since a high-polling
 * mouse fires pointermove far more often than the screen refreshes.
 *
 * The name is historical — there is no glass left in it. It stays because six
 * sections import it, and a rename is churn without a reader-visible change.
 */
export default function GlassCard({
  children,
  className,
  delay = 0,
  hover = true,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const onPointerMove = (e: React.PointerEvent) => {
    // Touch has no pointer to follow, and the wash would freeze wherever the
    // finger lifted.
    if (e.pointerType !== "mouse") return;
    const { clientX, clientY } = e;
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${clientX - rect.left}px`);
      el.style.setProperty("--my", `${clientY - rect.top}px`);
    });
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={hover ? onPointerMove : undefined}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ ...REVEAL, delay }}
      className={cn(
        "surface",
        hover && "hl-group hl-lift spotlight hl-edge",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
