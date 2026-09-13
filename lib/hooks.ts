"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * Matches a media query, SSR-safe.
 *
 * Starts `false` on the server and on the first client render, then settles
 * after mount. Anything gated on this must therefore be safe to *not* render —
 * it is used to switch heavier motion (parallax, per-word reveals) on for large
 * viewports, never to hide content.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    setMatches(mql.matches);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

/** True once the viewport is wide enough for scroll-linked motion to earn its cost. */
export function useIsDesktop(): boolean {
  return useMediaQuery("(min-width: 768px)");
}

const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "textarea:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

/**
 * Traps Tab inside an open overlay and restores focus to whatever opened it.
 *
 * Both overlays on this site were missing this. The mobile menu let Tab walk
 * straight into the page behind it — focus lands on links the visitor cannot
 * see, which is worse than no keyboard support at all — and the command palette
 * declared `role="dialog" aria-modal="true"` while doing nothing to honour it.
 *
 * Escape is handled here too, so every overlay dismisses the same way.
 */
export function useFocusTrap(
  active: boolean,
  ref: RefObject<HTMLElement | null>,
  onEscape?: () => void
) {
  const restoreTo = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const container = ref.current;
    if (!container) return;

    restoreTo.current = document.activeElement as HTMLElement | null;

    // Move focus in, or the first Tab press escapes to the browser chrome.
    const initial = container.querySelector<HTMLElement>(FOCUSABLE);
    initial?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onEscape?.();
        return;
      }
      if (e.key !== "Tab") return;

      // Re-queried each press: the overlay's contents can change while open.
      const items = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement
      );
      if (!items.length) return;

      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;

      if (e.shiftKey && (current === first || !container.contains(current))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && current === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      restoreTo.current?.focus?.();
    };
  }, [active, ref, onEscape]);
}
