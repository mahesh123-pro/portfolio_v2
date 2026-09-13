"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, FileDown, Mail } from "lucide-react";
import { Github, Instagram, Linkedin, Twitter } from "@/components/ui/BrandIcons";
import SplitText from "@/components/animations/SplitText";
import Reveal from "@/components/animations/Reveal";
import Magnetic from "@/components/animations/Magnetic";
import VisitingCard from "@/components/sections/VisitingCard";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/cn";

/**
 * Closing statement, then the four ways to reach him, then a rule and a line of
 * small print. That is the whole footer.
 *
 * It replaced a four-column block carrying a newsletter signup, a "Resources"
 * list, a duplicate contact card, a giant outlined wordmark, a second
 * back-to-top control, and a beating heart next to "Made with Next.js &
 * Three.js". The CTA band that used to sit above it is folded in here — the
 * closing statement *is* the call to action, and running both meant asking
 * twice in the space of one screen.
 */

// `value` is what the reader actually needs — the address or the handle. The
// handles are derived from the URLs in siteConfig rather than retyped, so a
// changed link can't leave a stale handle behind it.
const handle = (url: string) => `@${url.replace(/\/+$/, "").split("/").pop()}`;

const SOCIALS = [
  {
    icon: Mail,
    href: siteConfig.socials.email,
    label: "Email",
    value: siteConfig.email,
    external: false,
  },
  {
    icon: Linkedin,
    href: siteConfig.socials.linkedin,
    label: "LinkedIn",
    value: handle(siteConfig.socials.linkedin),
    external: true,
  },
  {
    icon: Github,
    href: siteConfig.socials.github,
    label: "GitHub",
    value: `@${siteConfig.githubUsername}`,
    external: true,
  },
  {
    icon: Instagram,
    href: siteConfig.socials.instagram,
    label: "Instagram",
    value: handle(siteConfig.socials.instagram),
    external: true,
  },
  {
    icon: Twitter,
    href: siteConfig.socials.twitter,
    label: "X",
    value: handle(siteConfig.socials.twitter),
    external: true,
  },
];

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const resolve = (href: string) =>
    href.startsWith("#") && !isHome ? `/${href}` : href;

  const [cardOpen, setCardOpen] = useState(false);

  return (
    <footer className="border-t border-[var(--rule)]">
      <div className="shell section">
        {/* ---- Closing statement ---- */}
        <SplitText as="h2" className="display-2 measure-tight">
          Let&apos;s build something meaningful.
        </SplitText>

        <Reveal delay={1} className="mt-10 flex flex-wrap items-center gap-3">
          <Magnetic>
            <a href={resolve("#contact")} className="btn btn-solid hl-group">
              Start a conversation
              <ArrowUpRight size={15} className="hl-arrow-ne" aria-hidden />
            </a>
          </Magnetic>

          <Magnetic>
            <a href={siteConfig.resumePath} download className="btn btn-outline">
              <FileDown size={15} aria-hidden />
              Résumé
            </a>
          </Magnetic>
        </Reveal>

        {/* ---- Contact rail ---- */}
        <Reveal delay={2} className="mt-20">
          <ul className="grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[var(--rule)] pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {SOCIALS.slice(0, 4).map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.external ? "_blank" : undefined}
                  rel={s.external ? "noopener noreferrer" : undefined}
                  className="hl-group group inline-flex items-center gap-1.5"
                >
                  <span className="label transition-colors group-hover:text-[var(--foreground)]">
                    <span className="hl-roll" data-label={s.label}>
                      <span>{s.label}</span>
                    </span>
                  </span>
                  <ArrowUpRight size={13} className="hl-arrow-ne text-[var(--muted)]" aria-hidden />
                </a>
                {/* The address itself, not just a category — a footer link
                    labelled only "Email" makes the reader click to find out
                    what it is. */}
                <p className="mt-2 text-sm text-[var(--muted)]">{s.value}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* ---- Small print ---- */}
        <Reveal
          delay={3}
          className="mt-16 flex flex-col gap-6 border-t border-[var(--rule)] pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="label whitespace-nowrap">
            © {new Date().getFullYear()} {siteConfig.name}
          </p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setCardOpen((v) => !v)}
              aria-expanded={cardOpen}
              aria-controls="visiting-card"
              className={cn(
                "label link-underline transition-colors hover:text-[var(--foreground)]",
                cardOpen && "text-[var(--foreground)]"
              )}
            >
              {cardOpen ? "Hide card" : "Save my details"}
            </button>
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="label link-underline whitespace-nowrap transition-colors hover:text-[var(--foreground)]"
            >
              Source
            </a>
          </div>
        </Reveal>

        {/* Kept, but out of the way: 600 lines of vCard and card-image
            generation is a real feature, and it was sitting open in the footer
            of every page competing with the closing statement. */}
        {cardOpen && (
          <div id="visiting-card" className="mt-12">
            <VisitingCard />
          </div>
        )}
      </div>
    </footer>
  );
}
