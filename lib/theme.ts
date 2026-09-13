// Single source of truth for switching the colour theme.
//
// Why this isn't just `dataset.theme = next`: any element with a colour/border
// transition (e.g. Tailwind's `transition-colors`, used all over the site for
// hovers) FREEZES its theme colour on toggle. It's a Chromium quirk — a
// transitioned property whose value comes from an inherited `var()` does not
// re-run the transition when that var changes, so the used value sticks at the
// previous theme's colour until the next full reload. The visible result was a
// light theme full of dark, near-invisible text after toggling from dark.
//
// The fix: disable every transition for the single frame in which the theme
// flips, force a synchronous reflow so colours jump instantly to the new values,
// then re-enable transitions on the next frame so hovers still animate.

export type Theme = "light" | "dark";

export const STORAGE_KEY = "theme";

/**
 * What the user has explicitly chosen, or null if they never have.
 *
 * The distinction matters: with no stored choice the site follows the OS, and
 * keeps following it if the OS changes. Once someone picks a theme, that wins
 * permanently — an OS switch must not silently undo their choice.
 */
export function storedTheme(): Theme | null {
  try {
    const t = localStorage.getItem(STORAGE_KEY);
    return t === "light" || t === "dark" ? t : null;
  } catch {
    return null;
  }
}

export function systemTheme(): Theme {
  return typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function currentTheme(): Theme {
  return (document.documentElement.dataset.theme as Theme) || "light";
}

export function applyTheme(next: Theme, persist = true) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  root.dataset.theme = next;
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore private-mode / storage-disabled failures
    }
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
  const next: Theme = currentTheme() === "light" ? "dark" : "light";
  applyTheme(next);
  return next;
}

/**
 * Follow the OS for as long as the visitor has not chosen for themselves.
 * Returns an unsubscribe function.
 */
export function watchSystemTheme(): () => void {
  const mql = window.matchMedia("(prefers-color-scheme: dark)");
  const onChange = (e: MediaQueryListEvent) => {
    if (storedTheme()) return; // an explicit choice outranks the OS
    applyTheme(e.matches ? "dark" : "light", false);
  };
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}
