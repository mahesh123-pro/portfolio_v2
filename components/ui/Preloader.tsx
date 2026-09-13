"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { markRevealed } from "@/lib/appReady";

type Phase = "loading" | "revealing" | "done";

// --- Timing ------------------------------------------------------------------
// Everything below is measured from *navigation start*, not from mount. The
// splash is in the server-rendered HTML, so a visitor is looking at it from the
// first paint — well before React hydrates. Timing from mount would restart the
// clock after the person had already been waiting, and a slow hydration would
// stack a full 0→100 count on top of it.

/** Earliest the counter may reach 100. */
const MIN_MS = 1150;
/** Hard ceiling: the splash leaves now even if something is still in flight. */
const MAX_MS = 1750;
/** Beat held at 100% before the curtain parts. */
const HOLD_MS = 140;
/** Curtain slide. Pushed into CSS as a var so the two can't drift. */
const CURTAIN_MS = 760;
/** Reduced-motion exit is a plain cross-fade instead. */
const FADE_MS = 280;
/** #home's counter-zoom. data-preload has to stay put until this finishes. */
const EMERGE_MS = 1150;

const SESSION_KEY = "bm:splash";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

function seenThisSession() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberSession() {
  try {
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    /* private mode — the splash just runs again next load */
  }
}

type PreloaderProps = {
  /** The wordmark. */
  name?: string;
  /**
   * Show at most once per browser session. A splash on every reload is the
   * thing that makes a site feel slow — the point is the first impression.
   */
  oncePerSession?: boolean;
};

/**
 * First-load splash: wordmark, live load counter, then a curtain that parts
 * into the hero.
 *
 * Two constraints shaped the implementation:
 *
 * 1. It must never trap the page behind JavaScript. The overlay ships in the
 *    server HTML, so if the bundle fails or hydration hangs, nothing here would
 *    ever remove it. A stylesheet failsafe (`pl-bailout`) clears the overlay on
 *    its own, and the progress bar has a CSS keyframe that runs the same curve
 *    JS would — so the un-hydrated splash still looks alive and still leaves.
 * 2. The counter and bar update every frame. Those go through refs and CSS
 *    custom properties, not state, so 60fps of progress costs zero re-renders.
 */
export default function Preloader({
  name = "MAHESH",
  oncePerSession = true,
}: PreloaderProps) {
  const [phase, setPhase] = useState<Phase>("loading");
  const rootRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    const html = document.documentElement;
    if (!root) return;

    // Two reasons to bow out immediately.
    //   1. Already shown in this tab. The pre-paint script in app/layout.tsx
    //      has hidden the overlay by now; this only tidies up the DOM.
    //   2. Hydration took longer than the entire sequence would have. Counting
    //      0→100 at someone who has already spent that long watching a static
    //      splash is theatre at their expense — and it would also collide with
    //      the `pl-bailout` failsafe in globals.css.
    const skip = (oncePerSession && seenThisSession()) || performance.now() > MAX_MS + 1000;
    if (skip) {
      html.dataset.preload = "done";
      markRevealed();
      rememberSession();
      setPhase("done");
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const exitMs = reduced ? FADE_MS : CURTAIN_MS;

    // Holding scroll keeps the reveal pointed at the hero. Compensating for the
    // scrollbar's width by hand rather than with `scrollbar-gutter` because the
    // gutter is a no-op against overlay scrollbars — where it silently becomes
    // the 15px jump it was supposed to prevent.
    const scrollbar = window.innerWidth - html.clientWidth;
    html.style.setProperty("--pl-sbw", `${Math.max(0, scrollbar)}px`);
    html.dataset.preload = "loading";
    root.style.setProperty("--pl-exit", `${exitMs}ms`);

    // `overflow: hidden` alone does not hold this page. Lenis answers the wheel
    // by calling scrollTo itself, and programmatic scrolling is unaffected by
    // overflow — so the events have to be swallowed in the capture phase,
    // before Lenis's own window listener ever sees them. The stylesheet rule
    // still covers what capture cannot: keyboard paging and scrollbar drags.
    const swallow = (e: Event) => {
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    const SCROLL_EVENTS = ["wheel", "touchmove"] as const;
    const capture = { passive: false, capture: true } as const;
    let locked = false;
    const lock = () => {
      locked = true;
      html.classList.add("pl-lock");
      for (const type of SCROLL_EVENTS) window.addEventListener(type, swallow, capture);
    };
    const unlock = () => {
      if (!locked) return;
      locked = false;
      html.classList.remove("pl-lock");
      for (const type of SCROLL_EVENTS) window.removeEventListener(type, swallow, capture);
    };
    lock();
    // Hands the bar over from its CSS keyframe to the rAF loop below.
    root.dataset.hydrated = "1";

    const timers: number[] = [];
    let raf = 0;
    // Seeded from the curve the stylesheet fallback has already been drawing.
    // Starting at 0 would snap the bar backwards on any slow hydration — the
    // exact case where the visitor is most likely to be watching it.
    let progress = easeOutCubic(clamp01(performance.now() / MIN_MS));
    let assets = 0; // what has actually finished, 0–1
    let last = performance.now();
    let leaving = false;

    const paint = (v: number) => {
      root.style.setProperty("--p", v.toFixed(4));
      if (pctRef.current) {
        // Two digits, so the readout walks 00 → 100 rather than 000 → 100.
        pctRef.current.textContent = `${String(Math.round(v * 100)).padStart(2, "0")}%`;
      }
      const status = statusRef.current;
      if (status) {
        const next = v >= 1 ? "Ready" : "Loading";
        if (status.textContent !== next) status.textContent = next;
      }
    };

    // Match the digits to the seeded bar before the first frame, or a late
    // hydration shows a full bar next to "000".
    paint(progress);

    // --- what "loaded" actually means ---------------------------------------
    // Three real signals, weighted by how much of the wait each represents.
    // The hero portrait is not fetched separately here: it is marked `priority`
    // in Hero.tsx, so it is already part of `load`, and preloading the raw file
    // would pull a second copy alongside the optimised one Next actually serves.
    const bump = (weight: number) => {
      assets = Math.min(1, assets + weight);
    };

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => bump(0.2), { once: true });
    } else {
      bump(0.2);
    }

    if (document.readyState === "complete") {
      bump(0.5);
    } else {
      window.addEventListener("load", () => bump(0.5), { once: true });
    }

    if (document.fonts) {
      document.fonts.ready.then(() => bump(0.3)).catch(() => bump(0.3));
    } else {
      bump(0.3);
    }

    const leave = () => {
      if (leaving) return;
      leaving = true;
      if (raf) cancelAnimationFrame(raf);
      paint(1);

      timers.push(
        window.setTimeout(
          () => {
            setPhase("revealing");
            html.dataset.preload = "revealing";
            unlock();
            // The hero's entrance starts here, so it plays *through* the
            // opening curtain rather than behind it.
            markRevealed();
            rememberSession();

            timers.push(window.setTimeout(() => setPhase("done"), exitMs));
            timers.push(
              window.setTimeout(
                () => {
                  html.dataset.preload = "done";
                },
                Math.max(exitMs, EMERGE_MS) + 60,
              ),
            );
          },
          reduced ? 0 : HOLD_MS,
        ),
      );
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // Two gates. `cap` is the fastest the bar is allowed to move; `assets` is
      // the furthest it has earned. Past MIN_MS a rising floor takes over so a
      // stalled request can never leave the counter parked at some odd number —
      // it always walks the rest of the way rather than jumping.
      const cap = easeOutCubic(clamp01(now / MIN_MS));
      const floor = clamp01((now - MIN_MS) / (MAX_MS - MIN_MS));
      const target = Math.max(Math.min(cap, 0.12 + 0.88 * assets), floor);

      // Frame-rate independent easing, so a 120Hz display isn't twice as fast.
      progress += (target - progress) * (1 - Math.exp(-dt * 7));
      if (target >= 1 && progress > 0.995) progress = 1;

      paint(progress);
      if (progress >= 1) {
        leave();
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    if (reduced) {
      // No counting animation — show the finished state briefly, then fade.
      paint(1);
      timers.push(window.setTimeout(leave, 420));
    } else {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      for (const t of timers) clearTimeout(t);
      unlock();
      html.style.removeProperty("--pl-sbw");
    };
  }, [oncePerSession]);

  if (phase === "done") return null;

  // The curtain halves carry nothing but the page's own background now. The
  // drifting grid, two blurred glows, viewfinder corners, dust field and halo
  // are gone: a splash that has to decorate itself to hold two seconds is a
  // splash that is too long. What is left is a wordmark, a hairline, a number.
  const letters = name.split("");

  return (
    <div ref={rootRef} className="pl-root" data-phase={phase} aria-hidden>
      <div className="pl-curtain pl-curtain--top" />
      <div className="pl-curtain pl-curtain--bottom" />

      {/* The split line, lit for a beat as the halves part */}
      <span className="pl-seam" />

      <div className="pl-stage">
        <div className="pl-mark">
          {letters.map((ch, i) => (
            <span
              key={`${ch}-${i}`}
              className="pl-letter"
              style={{ "--i": i } as React.CSSProperties}
            >
              {ch === " " ? " " : ch}
            </span>
          ))}
        </div>

        <div className="pl-track">
          <span className="pl-bar" />
        </div>

        <div className="pl-readout">
          <span ref={statusRef} className="pl-status">
            Loading
          </span>
          <span ref={pctRef} className="pl-pct">
            00%
          </span>
        </div>
      </div>
    </div>
  );
}
