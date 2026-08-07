"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, FileDown, Mail } from "lucide-react";
import { siteConfig } from "@/lib/config";

// The one inverted band on this page, matching CTABand.tsx on the homepage.
// .band-paper flips with the theme, so its inner tokens (--band-fg/--band-muted)
// are what keep the buttons legible in both modes.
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
    <section id="hustle-cta" className="band-paper relative my-8 overflow-hidden py-20 sm:py-28">
      {/* Animated background — soft drifting blobs, scoped to the band */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden>
        <span className="animate-float-soft absolute -left-[10%] top-[-30%] block h-[45vw] w-[45vw] rounded-full bg-[var(--band-fg)] blur-[100px]" />
        <span className="animate-float-soft absolute -right-[10%] bottom-[-35%] block h-[45vw] w-[45vw] rounded-full bg-[var(--band-fg)] blur-[100px] [animation-delay:-3s]" />
      </div>

      <div className="relative mx-auto max-w-[92rem] px-6">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-baseline justify-between gap-4">
            <span className="label">Let&apos;s talk</span>
            <span className="label hidden sm:block">{siteConfig.responseTime}</span>
          </div>
          <hr className="rule my-6" />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <h2 className="display display-lg lg:col-span-7">
              Let&apos;s build something
              <br />
              amazing together
            </h2>

            <div className="lg:col-span-5">
              <p className="max-w-md text-base leading-relaxed text-[var(--band-muted)]">
                Whether it&apos;s a product to launch, a site that has to convert, or infrastructure
                that keeps falling over — tell me what you&apos;re building and I&apos;ll tell you
                what it actually takes.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={startHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--band-fg)] px-6 py-3.5 text-sm font-semibold text-[var(--band-bg)] transition-transform hover:-translate-y-0.5"
                >
                  <Mail size={16} aria-hidden /> Start a project
                </a>
                <a
                  href={siteConfig.resumePath}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--band-fg)]/25 px-6 py-3.5 text-sm font-semibold text-[var(--band-fg)] transition-colors hover:border-[var(--band-fg)]"
                >
                  <FileDown size={16} aria-hidden /> Hire me
                </a>
                <a
                  href={scheduleHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--band-fg)]/25 px-6 py-3.5 text-sm font-semibold text-[var(--band-fg)] transition-colors hover:border-[var(--band-fg)]"
                >
                  <CalendarDays size={16} aria-hidden /> Schedule a call
                </a>
              </div>

              <p className="mt-6 text-sm text-[var(--band-muted)]">
                Or go straight to the inbox —{" "}
                <a
                  href={siteConfig.socials.email}
                  className="font-medium text-[var(--band-fg)] underline underline-offset-4"
                >
                  {siteConfig.email}
                </a>
              </p>

              <Link
                href="/#projects"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--band-fg)] transition-opacity hover:opacity-70"
              >
                See the full body of work <ArrowRight size={15} aria-hidden />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
