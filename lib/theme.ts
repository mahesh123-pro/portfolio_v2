// Single source of truth for switching the color theme.
//
// Why this isn't just `dataset.theme = next`: any element with a color/border
// transition (e.g. Tailwind's `transition-colors`, used all over the site for
// hovers) FREEZES its theme colour on toggle. It's a Chromium quirk — a
// transitioned property whose value comes from an inherited `var()` does not
// re-run the transition when that var changes, so the used value sticks at the
// previous theme's colour until the next full reload. The visible result was a
// light theme full of dark, near-invisible text after toggling from dark.
//
// The fix: disable every transition for the single frame in which the theme
// flips, force a synchronous reflow so colours jump instantly to the new
// values, then re-enable transitions on the next frame so hovers still animate.

export type Theme = "light" | "dark";

export function applyTheme(next: Theme) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // ignore private-mode / storage-disabled failures
  }
  // Force the new theme's colours to commit with transitions off. This reflow
  // is what actually fixes the freeze — used values are recomputed here.
  void root.offsetHeight;
  // Re-enable transitions once the switch is committed. rAF is throttled in
  // backgrounded/non-compositing tabs, so a timeout backstops it — either one
  // firing is enough, and removing an absent class is a no-op.
  const clear = () => root.classList.remove("theme-switching");
  requestAnimationFrame(() => requestAnimationFrame(clear));
  setTimeout(clear, 150);
}

export function toggleTheme(): Theme {
  const current: Theme =
    (document.documentElement.dataset.theme as Theme) || "dark";
  const next: Theme = current === "light" ? "dark" : "light";
  applyTheme(next);
  return next;
}
