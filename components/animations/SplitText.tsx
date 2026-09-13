"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { EASE_REVEAL, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Props = {
  children: string;
  className?: string;
  /** Seconds before the first word moves. */
  delay?: number;
  /** Play on mount instead of waiting for the viewport. Use for the hero. */
  immediate?: boolean;
  /** Gate for choreography that has to wait on something (e.g. the preloader). */
  play?: boolean;
  as?: "h1" | "h2" | "h3" | "p" | "span";
};

/**
 * Word-level reveal.
 *
 * Splits on words, never characters. The previous hero split its `<h1>` into
 * per-character `motion.span`s that were each `aria-hidden`, leaning on an
 * `aria-label` to restore the name — which blocked text selection and in-page
 * find. Wrapping whole words keeps the text real: the visible spans contain the
 * actual words, so selection, search and screen readers all work with no
 * `aria-hidden` anywhere.
 *
 * Reduced motion is NOT branched on here. An earlier version early-returned a
 * different tree when `useReducedMotion()` was true, which hydration-mismatched
 * every heading on the site: the hook resolves false during SSR and true on a
 * client that asks for reduced motion, so the server sent one tree and the
 * client rendered another. Framer's `<MotionConfig reducedMotion="user">` in
 * LenisProvider already drops the `y` and keeps the opacity fade — the same
 * gentler-equivalent outcome, from one tree.
 */
export default function SplitText({
  children,
  className,
  delay = 0,
  immediate = false,
  play = true,
  as = "span",
}: Props) {
  const words = children.split(" ");
  const Tag = motion[as];

  const container = {
    hidden: {},
    show: { transition: { delayChildren: delay, staggerChildren: 0.045 } },
  };

  const word = {
    hidden: { y: "0.75em", opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.7, ease: EASE_REVEAL } },
  };

  return (
    <Tag
      variants={container}
      initial="hidden"
      {...(immediate
        ? { animate: play ? "show" : "hidden" }
        : { whileInView: "show", viewport: VIEWPORT })}
      className={cn(className)}
    >
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          {/* Outer span clips the rise; inner span carries the motion.
              `inline-block` on both is what lets a transform apply to inline
              text at all. */}
          <span className="inline-block overflow-hidden align-bottom">
            <motion.span variants={word} className="inline-block">
              {w}
            </motion.span>
          </span>
          {/* The separator is a bare text node BETWEEN the wrappers, never
              inside one. A trailing space at the end of an inline-block is
              collapsed by CSS white-space processing, which ran every heading
              on the site together as "Let'sbuildsomethingmeaningful." */}
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
