"use client";

import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Mail,
  FileDown,
  Send,
  ArrowUp,
  Check,
  MapPin,
  Clock,
  Timer,
  Phone,
  Heart,
  ArrowUpRight,
} from "lucide-react";
import { Github, Linkedin, Twitter, Instagram } from "@/components/ui/BrandIcons";
import { navLinks, siteConfig } from "@/lib/config";
import VisitingCard from "@/components/sections/VisitingCard";

const quickLinks = navLinks.filter((l) => l.href !== "#home");

const resources = [
  { label: "Resume", href: siteConfig.resumePath, download: true },
  { label: "Certificates", href: "#certifications" },
  { label: "Case Studies", href: "#projects" },
  { label: "FAQ", href: "#faq" },
];

const socials = [
  { icon: Github, href: siteConfig.socials.github, label: "GitHub" },
  { icon: Linkedin, href: siteConfig.socials.linkedin, label: "LinkedIn" },
  { icon: Mail, href: siteConfig.socials.email, label: "Email" },
  { icon: Instagram, href: siteConfig.socials.instagram, label: "Instagram" },
  { icon: Twitter, href: siteConfig.socials.twitter, label: "X" },
];

/* Column heading — a stub of the brand gradient replaces the plain label so the
   footer's four columns read as a set rather than four stray captions. */
function ColHeading({ children }: { children: React.ReactNode }) {
  return (
    <p className="label relative pl-3">
      <span
        aria-hidden
        className="absolute left-0 top-1/2 h-3 w-px -translate-y-1/2 rounded-full bg-gradient-to-b from-[var(--primary-soft)] to-[var(--cyan)]"
      />
      {children}
    </p>
  );
}

/* Both link columns used to repeat the same markup. One component keeps the
   rule-grows-then-label-shifts hover identical across them. */
function FooterLink({
  href,
  download,
  children,
}: {
  href: string;
  download?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      download={download}
      className="group inline-flex items-center gap-1.5 text-sm text-[var(--muted)] transition-colors hover:text-foreground"
    >
      <span
        aria-hidden
        className="h-px w-0 bg-gradient-to-r from-[var(--primary-soft)] to-[var(--cyan)] transition-all duration-300 group-hover:w-3.5"
      />
      <span className="transition-transform duration-300 group-hover:translate-x-0.5">
        {children}
      </span>
    </a>
  );
}

/* Circular back-to-top with a scroll-progress ring */
function BackToTopRing() {
  const { scrollYProgress } = useScroll();
  const pathLength = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="group glass relative grid h-12 w-12 place-items-center rounded-full transition-shadow duration-300 hover:shadow-[0_0_28px_-6px_var(--glow-primary)]"
    >
      <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 48 48" aria-hidden>
        <circle cx="24" cy="24" r="21" fill="none" stroke="var(--glass-border)" strokeWidth="2" />
        <motion.circle
          cx="24"
          cy="24"
          r="21"
          fill="none"
          stroke="url(#btt-grad)"
          strokeWidth="2"
          strokeLinecap="round"
          style={{ pathLength }}
        />
        <defs>
          <linearGradient id="btt-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--primary-soft)" />
            <stop offset="100%" stopColor="var(--cyan)" />
          </linearGradient>
        </defs>
      </svg>
      <ArrowUp size={16} className="text-[var(--cyan)] transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const onSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) return;
    if (!siteConfig.formspreeId) {
      const subject = encodeURIComponent("Newsletter subscribe");
      const body = encodeURIComponent(`Please add ${value} to your updates list.`);
      window.location.href = `${siteConfig.socials.email}?subject=${subject}&body=${body}`;
      return;
    }
    try {
      const fd = new FormData();
      fd.append("email", value);
      fd.append("_subject", "Newsletter subscribe");
      const res = await fetch(`https://formspree.io/f/${siteConfig.formspreeId}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd,
      });
      if (res.ok) {
        setSubscribed(true);
        setEmail("");
      }
    } catch {
      /* silent — socials below still work */
    }
  };

  // Same reason as Navbar: these all target homepage sections, so on a subpage
  // they have to be prefixed or they resolve against a document that has none.
  const pathname = usePathname();
  const resolve = (href: string) =>
    href.startsWith("#") && pathname !== "/" ? `/${href}` : href;

  const contactRows = [
    { icon: MapPin, label: "Location", value: siteConfig.location },
    { icon: Clock, label: "Timezone", value: siteConfig.timezone },
    { icon: Timer, label: "Response", value: siteConfig.responseTime },
    { icon: Mail, label: "Email", value: siteConfig.email, href: siteConfig.socials.email },
    ...(siteConfig.phone
      ? [{ icon: Phone, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone}` }]
      : []),
  ];

  return (
    <footer className="relative overflow-hidden">
      {/* Animated glowing top border */}
      <div className="divider-flow" aria-hidden />

      {/* Floating background */}
      <div className="aurora opacity-50" aria-hidden />
      <div className="grid-texture" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--background-soft)]/60"
        aria-hidden
      />

      {/* Outlined wordmark — the same stroked display treatment the section
          numerals use, scaled up to anchor the page's last screen. Sized in vw
          and deliberately clipped by the footer's overflow, so it never
          reserves layout height of its own. */}
      <span
        aria-hidden
        className="index pointer-events-none absolute -bottom-[2vw] left-0 w-full select-none text-center text-[19vw] leading-none opacity-70"
      >
        MAHESH
      </span>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-8"
        >
          {/* Section 1 — brand, mission, newsletter, connect */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2">
              <Image src="/images/logo-mk.png" alt="MK logo" width={34} height={34} className="rounded-lg" />
              <span className="font-display text-base font-semibold">
                Mahesh<span className="text-[var(--cyan)]">.tech</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--muted)]">
              {siteConfig.role} — AWS certified, building automated infrastructure with
              Terraform, Docker and CI/CD.
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--muted)]">
              On a mission to make deployments boring: reproducible, observable, and safe to
              roll back.
            </p>

            {/* Newsletter */}
            <div className="mt-7">
              <ColHeading>Newsletter</ColHeading>
              {subscribed ? (
                <p className="mt-3 inline-flex items-center gap-2 text-sm text-[#34d399]">
                  <Check size={16} /> You&apos;re on the list — talk soon.
                </p>
              ) : (
                <form
                  onSubmit={onSubscribe}
                  className="glass mt-3 flex max-w-xs items-center gap-1 rounded-full p-1.5 pl-5 focus-within:border-[var(--primary-soft)]"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    placeholder="you@email.com"
                    aria-label="Email address"
                    className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--muted)]"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--electric)] px-4 py-2.5 text-xs font-semibold text-white transition-shadow hover:shadow-[0_0_24px_-4px_var(--glow-primary)]"
                  >
                    <Send size={13} /> Join
                  </button>
                </form>
              )}
            </div>

            {/* Connect */}
            <div className="mt-7">
              <ColHeading>Connect</ColHeading>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    // The old hover added a 6° tilt on top of the lift, which
                    // read as a wobble across five buttons in a row.
                    className="glass grid h-10 w-10 place-items-center rounded-full text-[var(--muted)] transition-all duration-300 hover:-translate-y-1 hover:text-[var(--cyan)] hover:shadow-[0_0_24px_-8px_var(--glow-cyan)]"
                  >
                    <s.icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Section 2 — Quick Links */}
          <nav className="lg:col-span-2" aria-label="Quick links">
            <ColHeading>Quick Links</ColHeading>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <FooterLink href={resolve(l.href)}>{l.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Section 3 — Resources */}
          <nav className="lg:col-span-2" aria-label="Resources">
            <ColHeading>Resources</ColHeading>
            <ul className="mt-4 space-y-2.5">
              {resources.map((r) => (
                <li key={r.label}>
                  <FooterLink href={resolve(r.href)} download={r.download}>
                    {r.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Section 5 — Contact card */}
          <div className="lg:col-span-4">
            <div className="glass gradient-border rounded-2xl p-6">
              <span className="inline-flex items-center gap-2">
                <span className="pulse-dot" aria-hidden />
                <span className="label">{siteConfig.seekingStatus}</span>
              </span>
              <div className="mt-5 space-y-3.5">
                {contactRows.map((row) => {
                  const content = (
                    <>
                      <span className="glass grid h-9 w-9 shrink-0 place-items-center rounded-lg text-[var(--cyan)]">
                        <row.icon size={15} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] uppercase tracking-widest text-[var(--muted)]">
                          {row.label}
                        </span>
                        <span className="mt-0.5 block truncate text-sm font-medium">{row.value}</span>
                      </span>
                    </>
                  );
                  return row.href ? (
                    <a key={row.label} href={row.href} className="flex items-center gap-3 transition-opacity hover:opacity-80">
                      {content}
                    </a>
                  ) : (
                    <div key={row.label} className="flex items-center gap-3">
                      {content}
                    </div>
                  );
                })}
              </div>
              <a
                href={resolve("#contact")}
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--cyan)]"
              >
                Start a conversation
                <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </motion.div>

        <VisitingCard />

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-[var(--glass-border)] py-7 sm:flex-row">
          <p className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--muted)]">
            © {year} {siteConfig.name}. Made with
            <Heart size={13} className="animate-heartbeat fill-red-500 text-red-500" aria-label="love" />
            using Next.js &amp; Three.js.
          </p>

          <div className="flex items-center gap-5">
            <span className="hidden items-center gap-2 text-xs text-[var(--muted)] sm:inline-flex">
              <span className="pulse-dot" aria-hidden /> {siteConfig.seekingStatus}
            </span>
            <BackToTopRing />
          </div>
        </div>
      </div>
    </footer>
  );
}
