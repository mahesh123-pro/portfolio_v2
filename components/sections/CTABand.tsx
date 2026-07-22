"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileDown } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import { siteConfig } from "@/lib/config";

// Final conversion block, sits between Contact and the Footer.
export default function CTABand() {
  return (
    <section className="relative px-6 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="glass gradient-border relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] px-8 py-14 text-center sm:px-14"
      >
        <div className="aurora" />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-4 py-1.5 text-xs font-medium text-[var(--muted)]">
            <span className="pulse-dot" aria-hidden />
            Currently taking on new projects
          </span>

          <h2 className="mt-6 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Have an idea worth <span className="text-gradient-animated">building</span>?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[var(--muted)]">
            Tell me what you&apos;re trying to launch. You&apos;ll get an honest assessment, a clear
            plan, and a fixed quote — usually within two working days.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href="#contact">
              Start a project <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href={siteConfig.resumePath} download variant="ghost">
              <FileDown size={16} /> Download Resume
            </MagneticButton>
          </div>

          <p className="mt-7 text-xs text-[var(--muted)]">
            Prefer email? <a
              href={siteConfig.socials.email}
              className="text-[var(--cyan)] underline-offset-4 hover:underline"
            >
              {siteConfig.email}
            </a>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
