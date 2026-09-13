"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import Magnetic from "@/components/animations/Magnetic";
import { useRevealed } from "@/lib/appReady";
import { useFocusTrap } from "@/lib/hooks";
import { navLinks, sectionIds } from "@/lib/sections";
import { applyTheme, currentTheme, type Theme } from "@/lib/theme";
import { EASE_REVEAL } from "@/lib/motion";
import { cn } from "@/lib/cn";

const WORDMARK = "MAHESH";

/**
 * Floating translucent bar. Content scrolls underneath it rather than being
 * pushed down by an opaque strip.
 *
 * Two changes from the old dock beyond the visuals. The active section is now
 * marked by a one-pixel accent rule under its label instead of a filled glass
 * pill — the pill was the loudest thing in the chrome, competing with the page.
 * And the desktop row appears at `lg` rather than `xl`: the old set of eight
 * labels (including "Certifications") overflowed at 1024px, so every laptop
 * between 1024 and 1279px got a hamburger it did not need. Seven shorter labels
 * fit, and Certifications now lives inside Experience where it belongs.
 */
export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");
  const [theme, setTheme] = useState<Theme>("light");
  const overlayRef = useRef<HTMLDivElement>(null);

  // Every nav target is a section on the homepage. On a subpage a bare "#about"
  // resolves against the current document, finds nothing, and the link silently
  // does nothing — so point those at the homepage instead. The "/"-prefixed
  // href also falls outside LenisProvider's a[href^="#"] interceptor, which is
  // what lets the navigation actually happen.
  const pathname = usePathname();
  const isHome = pathname === "/";
  const resolve = (href: string) => (isHome ? href : `/${href}`);

  /* Theme sync. A MutationObserver rather than shared state because the command
     palette can also flip the theme, and there is no provider between them. */
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(currentTheme());
    const observer = new MutationObserver(() => setTheme(currentTheme()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  const onToggleTheme = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    applyTheme(next);
    setTheme(next);
  };

  /* Chrome settles once the page has moved at all. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scroll spy over every section, not just the ones in the nav — otherwise the
     indicator sticks on the last nav section while unlisted ones scroll past. */
  useEffect(() => {
    if (pathname === "/side-hustles") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActive("side-hustles");
      return;
    }
    if (!isHome) return;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [pathname, isHome]);

  /* Hold the page while the overlay is up. */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);
  useFocusTrap(open, overlayRef, close);

  // The bar drops in with the hero once the curtain parts. Only the home page
  // has a preloader, so everywhere else it drops in on mount — otherwise the nav
  // would sit off-screen waiting for a signal only the failsafe timer sends.
  const shown = useRevealed() || !isHome;

  return (
    <>
      <motion.header
        initial={{ y: -72, opacity: 0 }}
        animate={shown ? { y: 0, opacity: 1 } : { y: -72, opacity: 0 }}
        transition={{ duration: 0.7, ease: EASE_REVEAL }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={cn(
            "material relative transition-[background-color,border-color] duration-500",
            // Scroll edge effect: the hairline appears only once content is
            // actually passing underneath, rather than sitting there from load.
            scrolled ? "border-b border-[var(--rule)]" : "border-b border-transparent"
          )}
        >
          <nav
            aria-label="Primary"
            className="shell flex items-center justify-between gap-6 py-4"
          >
            {/* The wordmark rolls: the letters leave upward while an identical
                copy arrives from below. It is the one piece of chrome the
                pointer is guaranteed to pass over. */}
            <Link
              href="/"
              aria-label={`${WORDMARK} — home`}
              className="hl-group text-sm font-semibold tracking-[0.18em] whitespace-nowrap"
            >
              <span className="hl-roll" data-label={WORDMARK}>
                <span>{WORDMARK}</span>
              </span>
            </Link>

            {/* Desktop links */}
            <ul className="hidden items-center gap-8 lg:flex">
              {navLinks.map((link) => {
                const isActive = active === link.id;
                return (
                  <li key={link.id} className="relative">
                    <a
                      href={resolve(link.href)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "hl-group relative block py-1 text-sm whitespace-nowrap transition-colors",
                        isActive
                          ? "text-[var(--foreground)]"
                          : "text-[var(--muted)] hover:text-[var(--foreground)]"
                      )}
                    >
                      <span className="hl-roll" data-label={link.label}>
                        <span>{link.label}</span>
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute -bottom-0.5 left-0 h-px w-full bg-[var(--accent)]"
                          transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
                className="press grid h-9 w-9 place-items-center rounded-full text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
              >
                {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
              </button>

              {/* The responsive display goes on a plain wrapper, not on
                  Magnetic: Magnetic sets `inline-block` itself, and two display
                  utilities of equal specificity are resolved by stylesheet
                  order, not class order — so `hidden` lost and the CTA showed
                  at 390px, crowding the row. */}
              <div className="hidden sm:block">
                <Magnetic>
                  <a href={resolve("#contact")} className="btn btn-solid px-5 py-2.5">
                    Let&apos;s Connect
                  </a>
                </Magnetic>
              </div>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="press relative grid h-9 w-9 place-items-center lg:hidden"
              >
                <span className="relative block h-3 w-5" aria-hidden>
                  <motion.span
                    className="absolute left-0 block h-px w-full bg-current"
                    animate={open ? { rotate: 45, top: 6 } : { rotate: 0, top: 0 }}
                    transition={{ duration: 0.3, ease: EASE_REVEAL }}
                  />
                  <motion.span
                    className="absolute left-0 block h-px w-full bg-current"
                    animate={open ? { rotate: -45, top: 6 } : { rotate: 0, top: 12 }}
                    transition={{ duration: 0.3, ease: EASE_REVEAL }}
                  />
                </span>
              </button>
            </div>
          </nav>

          {/* Reading position. One hairline, at the bottom edge of the chrome. */}
          <motion.div
            aria-hidden
            style={{ scaleX: progress }}
            className="absolute inset-x-0 bottom-0 h-px origin-left bg-[var(--accent)]"
          />
        </div>
      </motion.header>

      {/* ---- Mobile overlay ---- */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={overlayRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_REVEAL }}
            className="fixed inset-0 z-40 bg-[var(--background)] lg:hidden"
          >
            <div className="shell flex h-full flex-col justify-center pt-24 pb-16">
              <ul className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + i * 0.045, duration: 0.5, ease: EASE_REVEAL }}
                  >
                    <a
                      href={resolve(link.href)}
                      onClick={close}
                      aria-current={active === link.id ? "page" : undefined}
                      className={cn(
                        "display-3 block py-2 transition-colors",
                        active === link.id
                          ? "text-[var(--foreground)]"
                          : "text-[var(--muted)]"
                      )}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.a
                href={resolve("#contact")}
                onClick={close}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5, ease: EASE_REVEAL }}
                className="btn btn-solid mt-12 w-max"
              >
                Let&apos;s Connect
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
