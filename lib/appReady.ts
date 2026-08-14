"use client";

import { useSyncExternalStore } from "react";

// A one-value store for "the curtain has opened".
//
// The hero's staggered entrance has to *start* when the preloader parts, not
// when the component mounts. Otherwise the whole reveal — the name landing
// letter by letter, the portrait scaling up — plays behind the overlay, and
// the visitor is handed a hero that has already finished moving. Coordinating
// that through context would mean wrapping the tree and re-rendering it; a
// module-level store with useSyncExternalStore costs one subscription instead.

let revealed = false;
const listeners = new Set<() => void>();

export function markRevealed() {
  if (revealed) return;
  revealed = true;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const getSnapshot = () => revealed;
const getServerSnapshot = () => false;

// Failsafe. Anything that consumes this hook renders at opacity 0 until the
// flag flips, so a preloader that never mounts, never finishes, or throws
// mid-sequence would leave a permanently blank hero. This guarantees the page
// animates in regardless of what happens to the splash.
if (typeof window !== "undefined") {
  window.setTimeout(markRevealed, 3200);
}

/** True once the preloader has handed the screen over to the page. */
export function useRevealed() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
