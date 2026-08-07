"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Command,
  Home,
  User,
  Sparkles,
  Briefcase,
  FolderGit2,
  Wrench,
  HelpCircle,
  Mail,
  FileDown,
  Award,
  Layers,
  Activity,
  Rocket,
  Sun,
  Moon,
} from "lucide-react";
import { Github, Linkedin } from "@/components/ui/BrandIcons";
import { siteConfig } from "@/lib/config";
import { applyTheme } from "@/lib/theme";

type Action = {
  id: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
};

function scrollToId(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

// Ctrl/⌘+K command palette with fuzzy-ish filtering and keyboard nav.
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const toggleTheme = useCallback(() => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
  }, []);

  const actions: Action[] = useMemo(
    () => [
      { id: "home", label: "Go to Top", hint: "G H", icon: <Home size={16} />, run: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
      { id: "about", label: "About Me", hint: "G A", icon: <User size={16} />, run: () => scrollToId("#about") },
      { id: "skills", label: "Skills", hint: "G S", icon: <Sparkles size={16} />, run: () => scrollToId("#skills") },
      { id: "experience", label: "Experience", hint: "G E", icon: <Briefcase size={16} />, run: () => scrollToId("#experience") },
      { id: "projects", label: "Projects", hint: "G P", icon: <FolderGit2 size={16} />, run: () => scrollToId("#projects") },
      // A real route, not a section — scrollToId can't reach it from a subpage.
      { id: "side-hustles", label: "Side Hustles", icon: <Rocket size={16} />, run: () => router.push("/side-hustles") },
      { id: "certifications", label: "Certifications", icon: <Award size={16} />, run: () => scrollToId("#certifications") },
      { id: "services", label: "Capabilities", icon: <Layers size={16} />, run: () => scrollToId("#services") },
      { id: "githubstats", label: "GitHub Activity", icon: <Activity size={16} />, run: () => scrollToId("#github") },
      // The toolbox is now a strip inside #skills — #toolbox no longer exists.
      { id: "toolbox", label: "Toolbox & Tools", icon: <Wrench size={16} />, run: () => scrollToId("#skills") },
      { id: "faq", label: "FAQ", icon: <HelpCircle size={16} />, run: () => scrollToId("#faq") },
      { id: "contact", label: "Contact", hint: "G C", icon: <Mail size={16} />, run: () => scrollToId("#contact") },
      { id: "resume", label: "Download Resume", icon: <FileDown size={16} />, run: () => window.open(siteConfig.resumePath, "_blank") },
      { id: "github", label: "Open GitHub", icon: <Github size={16} />, run: () => window.open(siteConfig.socials.github, "_blank") },
      { id: "linkedin", label: "Open LinkedIn", icon: <Linkedin size={16} />, run: () => window.open(siteConfig.socials.linkedin, "_blank") },
      {
        id: "theme",
        label: "Toggle Theme",
        icon:
          typeof document !== "undefined" &&
          document.documentElement.dataset.theme === "light" ? (
            <Moon size={16} />
          ) : (
            <Sun size={16} />
          ),
        run: toggleTheme,
      },
    ],
    [toggleTheme, router]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => a.label.toLowerCase().includes(q));
  }, [actions, query]);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setActive(0), [query, open]);

  // Global shortcuts: Ctrl/⌘+K, plus "g x" chords and "t" for theme.
  useEffect(() => {
    let chord = "";
    let chordTimer: ReturnType<typeof setTimeout>;

    const onKey = (e: KeyboardEvent) => {
      const inField = ["INPUT", "TEXTAREA", "SELECT"].includes(
        (e.target as HTMLElement).tagName
      );

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
        return;
      }
      if (inField || open) return;

      const k = e.key.toLowerCase();
      if (chord === "g") {
        const map: Record<string, string> = {
          h: "top",
          a: "#about",
          s: "#skills",
          e: "#experience",
          p: "#projects",
          c: "#contact",
        };
        if (map[k]) {
          e.preventDefault();
          if (map[k] === "top") window.scrollTo({ top: 0, behavior: "smooth" });
          else scrollToId(map[k]);
        }
        chord = "";
        return;
      }
      // No bare single-key theme toggle. Typing "t" anywhere on the page used to
      // flip the site to the light theme and persist it to localStorage, so the
      // site then loaded white on every later visit with no obvious cause.
      // Theme switching now lives in the palette (Ctrl/⌘+K) and the navbar button.
      if (k === "g") {
        chord = "g";
        clearTimeout(chordTimer);
        chordTimer = setTimeout(() => (chord = ""), 800);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, toggleTheme]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  const runAction = (a: Action) => {
    setOpen(false);
    setQuery("");
    a.run();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[150] flex items-start justify-center bg-black/60 pt-[18vh] backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18 }}
            className="glass w-[92vw] max-w-lg overflow-hidden rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[var(--glass-border)] px-4 py-3">
              <Command size={16} className="text-[var(--cyan)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActive((a) => Math.min(a + 1, filtered.length - 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActive((a) => Math.max(a - 1, 0));
                  } else if (e.key === "Enter" && filtered[active]) {
                    runAction(filtered[active]);
                  } else if (e.key === "Escape") {
                    setOpen(false);
                  }
                }}
                placeholder="Type a command or search…"
                className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--muted)]"
              />
              <kbd className="rounded border border-[var(--glass-border)] px-1.5 py-0.5 text-[10px] text-[var(--muted)]">
                ESC
              </kbd>
            </div>
            <ul className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center text-sm text-[var(--muted)]">
                  No matching commands
                </li>
              )}
              {filtered.map((a, i) => (
                <li key={a.id}>
                  <button
                    onClick={() => runAction(a)}
                    onMouseEnter={() => setActive(i)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                      i === active
                        ? "bg-[var(--primary)]/20 text-foreground"
                        : "text-[var(--muted)]"
                    }`}
                  >
                    <span className="text-[var(--cyan)]">{a.icon}</span>
                    <span className="flex-1">{a.label}</span>
                    {a.hint && (
                      <kbd className="rounded border border-[var(--glass-border)] px-1.5 py-0.5 text-[10px] text-[var(--muted)]">
                        {a.hint}
                      </kbd>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
