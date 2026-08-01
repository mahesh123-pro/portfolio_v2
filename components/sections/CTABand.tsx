"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileDown } from "lucide-react";
import { siteConfig } from "@/lib/config";

// The one inverted band on the page — cream on ink, for contrast and rhythm.
export default function CTABand() {
  return (
    <section className="band-paper relative my-8 overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-[92rem] px-6">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-baseline justify-between gap-4">
            <span className="label">Next step</span>
            <span className="label hidden sm:block">{siteConfig.responseTime}</span>
          </div>
          <hr className="rule my-6" />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <h2 className="display display-lg lg:col-span-7">
              Looking for a
              <br />
              Cloud/DevOps engineer?
            </h2>

            <div className="lg:col-span-5">
              <p className="max-w-md text-base leading-relaxed text-[var(--band-muted)]">
                {siteConfig.seekingStatus}, based in {siteConfig.workPreference}. Start with
                the resume — it has the full stack, certifications, and project detail.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={siteConfig.resumePath}
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--band-fg)] px-7 py-3.5 text-sm font-semibold text-[var(--band-bg)] transition-transform hover:-translate-y-0.5"
                >
                  <FileDown size={16} /> Download Resume
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--band-fg)]/25 px-7 py-3.5 text-sm font-semibold text-[var(--band-fg)] transition-colors hover:border-[var(--band-fg)]"
                >
                  Get in touch <ArrowRight size={16} />
                </a>
              </div>

              <p className="mt-6 text-sm text-[var(--band-muted)]">
                Or email me directly —{" "}
                <a
                  href={siteConfig.socials.email}
                  className="font-medium text-[var(--band-fg)] underline underline-offset-4"
                >
                  {siteConfig.email}
                </a>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
