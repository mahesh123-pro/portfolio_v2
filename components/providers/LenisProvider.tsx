"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { registerLenis, scrollToTarget } from "@/lib/scroll";

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    registerLenis(lenis);

    // Plain rAF. This used to run through `gsap.ticker`, which meant the whole
    // GSAP bundle shipped to drive one loop.
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    // Anchor links scroll through Lenis. Delegated so sections added later are
    // covered without registering anything.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const anchor = (e.target as HTMLElement).closest?.<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      if (!document.querySelector(id)) return;
      e.preventDefault();
      scrollToTarget(id);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(frame);
      lenis.destroy();
      registerLenis(null);
    };
  }, []);

  // "user" makes every Framer transform/opacity animation resolve instantly for
  // visitors who ask for reduced motion, instead of each component checking.
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
