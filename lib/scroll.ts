// One scroll path for the whole site.
//
// There used to be three, and they disagreed: `html { scroll-behavior: smooth }`,
// Lenis (installed by LenisProvider, which also intercepted every `a[href^="#"]`),
// and a bare `element.scrollIntoView({ behavior: "smooth" })` inside the command
// palette. Navigating by palette therefore felt different from clicking the same
// link. Everything now goes through `scrollToTarget`.
//
// Lenis is absent under `prefers-reduced-motion` (LenisProvider bails), so the
// native fallback has to be correct on its own — that path relies on the
// `scroll-margin-top` set on section anchors in globals.css to clear the navbar,
// while the Lenis path applies NAV_OFFSET itself.

import type Lenis from "lenis";

/** Height the floating navbar occupies, plus breathing room. */
export const NAV_OFFSET = 88;

let instance: Lenis | null = null;

export function registerLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis(): Lenis | null {
  return instance;
}

export function scrollToTarget(target: string | HTMLElement) {
  const el =
    typeof target === "string"
      ? document.querySelector<HTMLElement>(target.startsWith("#") ? target : `#${target}`)
      : target;
  if (!el) return;

  if (instance) {
    instance.scrollTo(el, { offset: -NAV_OFFSET });
  } else {
    // No Lenis means reduced motion is on; jump rather than animate.
    el.scrollIntoView({ behavior: "auto", block: "start" });
  }
}

export function scrollToTop() {
  if (instance) instance.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: "auto" });
}
