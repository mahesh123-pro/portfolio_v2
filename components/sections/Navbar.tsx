"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, FileDown, Sun, Moon } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/BrandIcons";
import MagneticButton from "@/components/ui/MagneticButton";
import { useRevealed } from "@/lib/appReady";
import { navLinks, siteConfig } from "@/lib/config";
import { applyTheme } from "@/lib/theme";

/* ---------- Magnetic, active-aware nav link ---------- */
function NavLink({
  link,
  active,
  onClick,
}: {
  link: { label: string; href: string };
  active: boolean;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 18 });
  const y = useSpring(my, { stiffness: 260, damping: 18 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left - r.width / 2) * 0.35);
    my.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  // whitespace-nowrap below is load-bearing: the link row is tight enough that
  // flex shrinks each anchor under its own text, and the page-wide
  // `overflow-wrap: break-word` then splits the label mid-character. Whichever
  // link was active rendered as "Abou / t", "Experienc / e", "Contac / t".
  // These labels are single words — they should overflow, never break.
  return (
    <motion.a
      ref={ref}
      href={link.href}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x, y }}
      aria-current={active ? "page" : undefined}
      className={`group relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition-colors ${
        active ? "text-foreground" : "text-[var(--muted)] hover:text-foreground"
      }`}
    >
      {active && (
        <motion.span
          layoutId="nav-active"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className="absolute inset-0 -z-10 rounded-full bg-[var(--glass)] ring-1 ring-[var(--glass-border)]"
        />
      )}
      <span className="transition-[text-shadow] duration-300 group-hover:[text-shadow:0_0_18px_var(--glow-primary)]">
        {link.label}
      </span>
      {/* animated underline (hidden while active) */}
      {!active && (
        <span className="pointer-events-none absolute inset-x-3.5 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-[var(--primary-soft)] to-[var(--cyan)] transition-transform duration-300 group-hover:scale-x-100" />
      )}
    </motion.a>
  );
}

/* ---------- Morphing hamburger ---------- */
function Hamburger({ open }: { open: boolean }) {
  const line = "absolute left-0 block h-0.5 w-6 rounded-full bg-current";
  return (
    <span className="relative block h-5 w-6" aria-hidden>
      <motion.span
        className={line}
        style={{ top: 3 }}
        animate={open ? { rotate: 45, top: 9 } : { rotate: 0, top: 3 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.span
        className={line}
        style={{ top: 9 }}
        animate={open ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }}
        transition={{ duration: 0.2 }}
      />
      <motion.span
        className={line}
        style={{ top: 15 }}
        animate={open ? { rotate: -45, top: 9 } : { rotate: 0, top: 15 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
    </span>
  );
}

export default function Navbar() {
  // Read progress once here rather than per-child; the hairline under the dock
  // is the only consumer, and it mirrors the footer's back-to-top ring so the
  // page reports its position at both ends.
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#home");
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  // Every nav target is a section on the homepage. On a subpage (/side-hustles,
  // /projects/[slug]) a bare "#about" resolves against the current document,
  // finds nothing, and the link silently does nothing — so point those at the
  // homepage instead. The "/"-prefixed href also falls outside LenisProvider's
  // a[href^="#"] interceptor, which is what lets the navigation happen.
  const pathname = usePathname();
  const isHome = pathname === "/";
  const resolve = (href: string) => (isHome ? href : `/${href}`);

  /* Theme sync */
  useEffect(() => {
    const current = (document.documentElement.dataset.theme as "light" | "dark") || "dark";
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(current);
    const observer = new MutationObserver(() => {
      setTheme((document.documentElement.dataset.theme as "light" | "dark") || "dark");
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  const onToggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    applyTheme(next);
    setTheme(next);
  };

  /* Shrink-on-scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scroll spy */
  useEffect(() => {
    // On /side-hustles the nav target is the route itself, not a visible
    // section, so mark it active up front rather than leaving nothing lit.
    if (pathname === "/side-hustles") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActive("#side-hustles");
      return;
    }
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => Boolean(el));
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [pathname]);

  /* Lock body scroll while the mobile overlay is open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // The dock drops in with the hero once the preloader's curtain parts. Only
  // the home page has a preloader, so everywhere else it drops in on mount —
  // otherwise the nav would sit off-screen waiting for a signal that is only
  // coming from lib/appReady.ts's failsafe timer.
  const dockIn = useRevealed() || !isHome;

  const iconBtn =
    "glass grid h-9 w-9 place-items-center rounded-full text-[var(--muted)] transition-all duration-300 hover:-translate-y-0.5 hover:text-[var(--cyan)] hover:shadow-[0_0_20px_-6px_var(--glow-cyan)]";

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={dockIn ? { y: 0, opacity: 1 } : { y: -90, opacity: 0 }}
        transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 z-50 flex justify-center px-4 transition-all duration-500 ${
          scrolled ? "top-2" : "top-4 sm:top-5"
        }`}
      >
        <nav
          aria-label="Primary"
          className={`relative flex w-full max-w-6xl items-center justify-between gap-4 rounded-full border transition-all duration-500 ${
            scrolled
              ? "border-[var(--glass-border)] px-3 py-2 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.7)] backdrop-blur-2xl"
              : "border-transparent px-4 py-2.5 backdrop-blur-md"
          }`}
          style={{ background: scrolled ? "var(--nav-bg)" : "transparent" }}
        >
          {/* Top-edge specular highlight — the thing that reads as "glass" on a
              floating dock rather than a flat translucent slab. */}
          <span
            aria-hidden
            className={`pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--glass-border)] to-transparent transition-opacity duration-500 ${
              scrolled ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Scroll progress, tracked along the dock's lower edge. Inset so it
              stays inside the pill's corner radius instead of clipping. */}
          <motion.span
            aria-hidden
            style={{ scaleX: progress }}
            className={`pointer-events-none absolute inset-x-10 bottom-0 h-px origin-left rounded-full bg-gradient-to-r from-[var(--primary-soft)] via-[var(--electric)] to-[var(--cyan)] transition-opacity duration-500 ${
              scrolled ? "opacity-90" : "opacity-0"
            }`}
          />
          {/* Left — animated logo */}
          <Link
            href={isHome ? "#home" : "/"}
            className="group flex items-center gap-2"
            aria-label={`${siteConfig.name} — home`}
          >
            <motion.span
              whileHover={{ rotate: 12, scale: 1.06 }}
              transition={{ type: "spring", stiffness: 300, damping: 12 }}
              className="relative"
            >
              <span className="absolute inset-0 -z-10 rounded-lg bg-[var(--primary)] opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-70" />
              <Image src="/images/logo-mk.png" alt="MK logo" width={34} height={34} className="rounded-lg" />
            </motion.span>
            <span className="font-display text-sm font-semibold tracking-wide">
              Mahesh<span className="text-[var(--cyan)]">.tech</span>
            </span>
            <span className="rounded-full border border-[var(--glass-border)] px-1.5 py-0.5 text-[10px] font-medium leading-none text-[var(--muted)]">
              v12
            </span>
          </Link>

          {/* Center — nav links.
              xl, not lg: at 1024px the eight labels total 988px against 980px of
              track and wrap to a second row. The lg–xl range gets the hamburger
              instead. Adding a ninth link will need the same check. */}
          <ul className="hidden items-center gap-0.5 xl:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <NavLink
                  link={{ label: l.label, href: resolve(l.href) }}
                  active={active === l.href}
                />
              </li>
            ))}
          </ul>

          {/* Right — actions */}
          <div className="flex items-center gap-2">
            <a
              href={siteConfig.resumePath}
              download
              className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm text-[var(--muted)] transition-colors hover:text-foreground xl:inline-flex"
            >
              <FileDown size={15} /> Resume
            </a>

            {/* Labelled for where it actually goes. This button said "Resume"
                while linking to #contact, directly beside a second control also
                labelled "Resume" that downloaded the PDF — two identical labels,
                two different destinations. */}
            <div className="hidden md:block">
              <MagneticButton href={resolve("#contact")} ripple className="!px-4 !py-2 !text-xs">
                Hire me <ArrowUpRight size={14} />
              </MagneticButton>
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconBtn}>
                <Github size={15} />
              </a>
              <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconBtn}>
                <Linkedin size={15} />
              </a>
            </div>

            <button onClick={onToggleTheme} className={iconBtn} aria-label="Toggle theme">
              {theme === "light" ? <Moon size={15} /> : <Sun size={15} />}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setOpen((o) => !o)}
              className={`${iconBtn} xl:hidden`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <Hamburger open={open} />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Fullscreen mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 xl:hidden"
          >
            <div className="absolute inset-0 bg-[var(--background)]/85 backdrop-blur-2xl" onClick={() => setOpen(false)} />
            <div className="aurora opacity-40" aria-hidden />
            <nav aria-label="Mobile" className="relative flex h-full flex-col justify-center gap-1 px-8">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={resolve(l.href)}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -28 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={`display text-4xl transition-colors sm:text-5xl ${
                    active === l.href ? "accent" : "hover:text-[var(--primary-soft)]"
                  }`}
                >
                  {l.label}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + navLinks.length * 0.05, duration: 0.4 }}
                className="mt-10 flex flex-col gap-6"
              >
                <a
                  href={resolve("#contact")}
                  onClick={() => setOpen(false)}
                  className="inline-flex w-max items-center gap-2 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--electric)] px-6 py-3 text-sm font-semibold text-white glow-primary"
                >
                  Hire me <ArrowUpRight size={16} />
                </a>
                <div className="flex items-center gap-3">
                  <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconBtn}>
                    <Github size={16} />
                  </a>
                  <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconBtn}>
                    <Linkedin size={16} />
                  </a>
                  <a href={siteConfig.resumePath} download aria-label="Download resume" className={iconBtn}>
                    <FileDown size={16} />
                  </a>
                </div>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
