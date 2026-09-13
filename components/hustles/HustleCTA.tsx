"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, FileDown, Mail } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { EASE_REVEAL, VIEWPORT } from "@/lib/motion";

/**
 * The one inverted band on this page.
 *
 * It was painted with --band-fg, --band-bg and --band-muted, three variables
 * that are not defined anywhere in globals.css — the tokens were renamed to
 * --inverse-* and this file was never updated. An undefined var() with no
 * fallback makes the declaration invalid at computed-value time, so the "Start
 * a project" button rendered with *no background* on top of the inverted band
 * and its label took the band's own foreground: dark text on a dark ground.
 * The primary call to action on the page was effectively invisible.
 *
 * `.band-invert` rescopes --foreground/--muted/--rule for everything inside it,
 * so the ordinary .btn classes come out correct on the flipped ground with no
 * band-specific variants at all.
 */
export default function HustleCTA() {
  const scheduleHref = `${siteConfig.socials.email}?subject=${encodeURIComponent(
    "Scheduling a call"
  )}&body=${encodeURIComponent(
    "Hi Mahesh,\n\nI'd like to schedule a call to discuss a project.\n\nA couple of times that work for me:\n- \n- \n"
  )}`;

  const startHref = `${siteConfig.socials.email}?subject=${encodeURIComponent(
    "Starting a project"
  )}`;

  return (
    <section id="hustle-cta" className="band-invert py-24 sm:py-32">
      <div className="shell">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.55, ease: EASE_REVEAL }}
        >
          <div className="flex items-baseline justify-between gap-4">
            <span className="label">Let&apos;s talk</span>
            <span className="label hidden sm:block">{siteConfig.responseTime}</span>
          </div>
          <hr className="rule my-8" />

          <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
            <h2 className="display-2 lg:col-span-7">
              Let&apos;s build something
              <br />
              amazing together
            </h2>

            <div className="lg:col-span-5">
              <p className="measure text-base leading-relaxed text-[var(--muted)]">
                Whether it&apos;s a product to launch, a site that has to convert, or infrastructure
                that keeps falling over — tell me what you&apos;re building and I&apos;ll tell you
                what it actually takes.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href={startHref} className="btn btn-solid hl-group">
                  <Mail size={16} aria-hidden /> Start a project
                </a>
                <a href={siteConfig.resumePath} download className="btn btn-outline">
                  <FileDown size={16} aria-hidden /> Hire me
                </a>
                <a href={scheduleHref} className="btn btn-outline">
                  <CalendarDays size={16} aria-hidden /> Schedule a call
                </a>
              </div>

              <p className="mt-8 text-sm text-[var(--muted)]">
                Or go straight to the inbox —{" "}
                <a
                  href={siteConfig.socials.email}
                  className="link-underline font-medium text-[var(--foreground)]"
                >
                  {siteConfig.email}
                </a>
              </p>

              <Link
                href="/#projects"
                className="hl-group link-underline mt-5 inline-flex items-center gap-1.5 text-sm font-medium"
              >
                See the full body of work
                <ArrowRight size={15} className="hl-arrow" aria-hidden />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
