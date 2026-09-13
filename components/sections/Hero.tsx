"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import SplitText from "@/components/animations/SplitText";
import Magnetic from "@/components/animations/Magnetic";
import { useRevealed } from "@/lib/appReady";
import { useIsDesktop } from "@/lib/hooks";
import { EASE_REVEAL } from "@/lib/motion";
import { siteConfig } from "@/lib/config";

/**
 * The first viewport has to answer three questions — who, what, why care — and
 * nothing else.
 *
 * What it used to carry, all at once: a status pill, "Hello, I'm", the name
 * split into per-character spans, a rotating job title, a description, a second
 * description, three CTAs, a four-stat rail, five social icons, a portrait
 * inside a rotating conic glow ring, an aurora layer, a grid texture, a WebGL
 * particle field, and an animated mouse cue. Fourteen competing elements, so
 * none of them led.
 *
 * Now: one statement, one supporting line, two actions, one portrait. The
 * headline is the person's own sentence from lib/data/profile.ts rather than a
 * generic builder line — it says something only this engineer would say.
 */

// Lifted from professionalSummary[0] — "...turning 'it works on my machine'
// into infrastructure that scales, recovers, and deploys itself." The full
// sentence is seven words, which at display scale is five lines and a headline
// nobody finishes; the phrase that carries it is three. The complete claim is
// still made directly underneath, in siteConfig.description.
//
// Line breaks are set by hand: a display-scale headline needs them designed,
// not left to the wrapping algorithm.
const STATEMENT = ["Infrastructure", "that deploys", "itself."];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();

  // Held until the preloader's curtain parts, so the hero assembles itself in
  // front of the visitor instead of finishing behind the overlay. Flips on its
  // own after a few seconds if the splash never reports in.
  const revealed = useRevealed();

  // The portrait drifts slower than the text and settles out of a slight
  // over-scale — the whole depth budget, now that WebGL is gone.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const parallax = isDesktop && !reduced;

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    transition: { duration: 0.7, delay, ease: EASE_REVEAL },
  });

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-svh items-center overflow-hidden pt-28 pb-20 lg:pt-32"
    >
      <div className="shell w-full">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* ---- Statement ---- */}
          <motion.div
            style={parallax ? { y: textY, opacity: textOpacity } : undefined}
            className="lg:col-span-7 xl:col-span-7"
          >
            {/* The full status string is 52 characters and wraps to two lines on
                a phone, leaving the dot floating against the middle of a
                paragraph. The short form exists for exactly this. */}
            <motion.div {...fade(0.05)} className="flex items-center gap-3">
              <span className="dot-live" aria-hidden />
              <span className="label sm:hidden">{siteConfig.seekingShort}</span>
              <span className="label hidden sm:inline">{siteConfig.seekingStatus}</span>
            </motion.div>

            {/* The name is a small tracked label above the claim, the way a
                product name sits above what the product does. It stays an
                addressable part of the h1 for screen readers and for search. */}
            <h1 className="mt-10">
              <motion.span
                {...fade(0.15)}
                className="label mb-6 block text-[0.75rem] tracking-[0.24em] text-foreground"
              >
                {siteConfig.name}
              </motion.span>

              <span className="display-1 block">
                {STATEMENT.map((line, i) => (
                  <SplitText
                    key={line}
                    immediate
                    play={revealed}
                    delay={0.3 + i * 0.12}
                    className="block"
                  >
                    {line}
                  </SplitText>
                ))}
              </span>
            </h1>

            <motion.p {...fade(0.75)} className="lead measure mt-9">
              {siteConfig.description}
            </motion.p>

            {/* Full-width and stacked on a phone: side by side they sized to
                their labels, so the pair read as ragged rather than as a
                choice between two equals. */}
            <motion.div
              {...fade(0.85)}
              className="mt-11 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
            >
              <Magnetic className="w-full sm:w-auto">
                <a
                  href="#projects"
                  className="btn btn-solid hl-group w-full justify-center sm:w-auto"
                >
                  Explore My Work
                  <ArrowRight size={15} className="hl-arrow" aria-hidden />
                </a>
              </Magnetic>

              <Magnetic className="w-full sm:w-auto">
                <a href="#contact" className="btn btn-outline w-full justify-center sm:w-auto">
                  Let&apos;s Connect
                </a>
              </Magnetic>
            </motion.div>
          </motion.div>

          {/* ---- Portrait ----
              A tall editorial frame rather than a circle in a glowing ring. It
              is the only image in the first viewport, so it carries the whole
              impression: rectangular, generously cropped, no border, no halo. */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={revealed ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1, delay: 0.35, ease: EASE_REVEAL }}
            className="lg:col-span-5 xl:col-span-4 xl:col-start-9"
          >
            {/* Left-aligned and capped below lg. Centred, it sat under
                left-aligned text at tablet width and the composition split in
                two; capped, it stops being the largest thing on the page. */}
            <div className="hover-media relative aspect-[4/5] w-full max-w-[20rem] overflow-hidden rounded-[var(--r-lg)] bg-[var(--surface)] sm:max-w-[22rem] lg:max-w-none">
              <motion.div
                style={parallax ? { y: imageY, scale: imageScale } : undefined}
                className="absolute inset-0"
              >
                <Image
                  src="/images/about-portrait.png"
                  alt={`${siteConfig.name}, ${siteConfig.role}`}
                  fill
                  priority
                  sizes="(min-width: 1280px) 24rem, (min-width: 1024px) 40vw, (max-width: 640px) 100vw, 26rem"
                  className="object-cover object-top"
                />
              </motion.div>
            </div>

            {/* Metadata under the image, set like a caption. */}
            <div className="mt-5 flex max-w-[20rem] items-baseline justify-between gap-4 border-t border-[var(--rule)] pt-4 sm:max-w-[22rem] lg:max-w-none">
              <span className="label">{siteConfig.currentRoleLabel}</span>
              <span className="label whitespace-nowrap">{siteConfig.locality}</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue. A single arrow that breathes, not a mouse illustration. */}
      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: revealed ? 1 : 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="hl-group absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[var(--muted)] transition-colors hover:text-[var(--foreground)] lg:flex"
      >
        <span className="label">Scroll</span>
        <motion.span
          animate={reduced ? undefined : { y: [0, 4, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex"
        >
          <ArrowDown size={14} className="hl-arrow-down" aria-hidden />
        </motion.span>
      </motion.a>
    </section>
  );
}
