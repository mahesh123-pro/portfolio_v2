// Shared motion tokens.
//
// Two rules this encodes, both from how fluid interfaces actually behave:
//
// 1. Springs, not fixed-duration curves, for anything a pointer can touch. A
//    spring animates from the value currently on screen, so an interrupted
//    animation redirects instead of jumping back to a start frame. Duration
//    curves cannot be grabbed mid-flight.
// 2. Overshoot is earned, not decorative. `SPRING` is critically damped and is
//    the default; `SPRING_FLICK` only belongs after a gesture that already
//    carried momentum (a drag release, a flick). Bounce on a menu that merely
//    faded in reads as wrong.
//
// EASE_REVEAL stays a duration curve on purpose: scroll reveals are not
// interruptible gestures, and a fixed curve keeps a staggered group in step.

import type { Transition } from "framer-motion";

/** Default UI motion. Critically damped — settles without overshoot. */
export const SPRING: Transition = { type: "spring", bounce: 0, duration: 0.4 };

/** Momentum motion. Only after a gesture that carried velocity. */
export const SPRING_FLICK: Transition = { type: "spring", bounce: 0.2, duration: 0.4 };

/** easeOutQuint. The site's existing reveal curve — kept so old and new agree. */
export const EASE_REVEAL = [0.22, 1, 0.36, 1] as const;

/** Scroll-reveal transition. */
export const REVEAL: Transition = { duration: 0.65, ease: EASE_REVEAL };

/** Viewport config for scroll reveals. Fires once, slightly before the edge. */
export const VIEWPORT = { once: true, margin: "-72px" } as const;

/** Distance a revealing element rises through. Small on purpose. */
export const RISE = 18;
