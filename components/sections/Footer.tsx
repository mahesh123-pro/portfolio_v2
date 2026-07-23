"use client";

import Image from "next/image";
import { Mail, FileDown } from "lucide-react";
import { Github, Linkedin, Twitter } from "@/components/ui/BrandIcons";
import { navLinks, siteConfig } from "@/lib/config";

const socials = [
  { icon: Github, href: siteConfig.socials.github, label: "GitHub" },
  { icon: Linkedin, href: siteConfig.socials.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: siteConfig.socials.twitter, label: "Twitter / X" },
  { icon: Mail, href: siteConfig.socials.email, label: "Email" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--glass-border)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Image src="/images/logo-mk.png" alt="MK logo" width={32} height={32} className="rounded-lg" />
            <span className="font-display text-sm font-semibold">
              Mahesh<span className="text-[var(--cyan)]">.tech</span>
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-[var(--muted)]">
            Engineering digital experiences with code, cloud, and creativity.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
            Navigate
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-x-10 gap-y-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-[var(--muted)] hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
            Connect
          </p>
          <div className="mt-3 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="glass rounded-full p-2.5 text-[var(--muted)] transition-colors hover:text-[var(--cyan)]"
              >
                <s.icon size={16} />
              </a>
            ))}
          </div>
          <a
            href={siteConfig.resumePath}
            download
            className="mt-4 inline-flex items-center gap-2 text-sm text-[var(--cyan)] hover:underline"
          >
            <FileDown size={14} /> Download Resume
          </a>
        </div>
      </div>
      <div className="border-t border-[var(--glass-border)] py-5 text-center text-xs text-[var(--muted)]">
        © {new Date().getFullYear()} Mahesh Kumar. Crafted with Next.js, Three.js & a lot of coffee.
      </div>
    </footer>
  );
}
