"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, FileDown, Mail } from "lucide-react";
import { Github, Linkedin, Twitter } from "@/components/ui/BrandIcons";
import MagneticButton from "@/components/ui/MagneticButton";
import TextReveal from "@/components/ui/TextReveal";
import { siteConfig } from "@/lib/config";
import { trustPoints } from "@/lib/data/services";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

const socials = [
  { icon: Github, href: siteConfig.socials.github, label: "GitHub" },
  { icon: Linkedin, href: siteConfig.socials.linkedin, label: "LinkedIn" },
  { icon: Mail, href: siteConfig.socials.email, label: "Email" },
  { icon: Twitter, href: siteConfig.socials.twitter, label: "Twitter / X" },
];

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Layer 0: aurora gradient + 3D scene */}
      <div className="aurora" />
      <div className="absolute inset-0" aria-hidden>
        <HeroScene />
      </div>

      {/* Layer 1: portrait, right side on desktop */}
      <motion.div
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.6, ease: "easeOut" }}
        className="pointer-events-none absolute inset-x-0 bottom-0 top-24 hidden justify-center lg:flex lg:justify-end lg:pr-[6vw]"
        aria-hidden
      >
        <div className="relative h-full w-[42vw] max-w-[640px]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--glow-primary)_0%,transparent_65%)]" />
          <Image
            src="/images/hero-portrait.png"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 42vw, 0px"
            className="object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_78%,transparent_100%)]"
          />
        </div>
      </motion.div>

      {/* Layer 2: copy */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-28 pb-16 lg:pt-0">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-4 py-1.5 text-xs font-medium backdrop-blur-md"
          >
            <span className="pulse-dot" aria-hidden />
            <span className="text-[var(--muted)]">Available for freelance projects</span>
            <span className="text-[var(--glass-border)]">|</span>
            <span className="text-[var(--cyan)]">Replies in 24h</span>
          </motion.div>

          <TextReveal
            as="h1"
            text="I build products your customers actually enjoy using."
            delay={1.6}
            className="font-display text-4xl font-bold leading-[1.1] sm:text-5xl md:text-6xl"
          />

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.0, duration: 0.7 }}
            className="mt-5 font-display text-base font-medium sm:text-lg"
          >
            <span className="text-gradient-animated">
              Mahesh Kumar — {siteConfig.role}
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 0.7 }}
            className="mt-4 max-w-xl leading-relaxed text-[var(--muted)]"
          >
            {siteConfig.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.4, duration: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="#contact">
              Start a project <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href="#projects" variant="ghost">
              See my work
            </MagneticButton>
            <a
              href={siteConfig.resumePath}
              download
              className="inline-flex items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--cyan)]"
            >
              <FileDown size={15} /> Resume
            </a>
          </motion.div>

          {/* Trust strip */}
          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.6, duration: 0.7 }}
            className="mt-10 grid max-w-lg grid-cols-2 gap-x-6 gap-y-5 border-t border-[var(--glass-border)] pt-7 sm:grid-cols-4"
          >
            {trustPoints.map((p) => (
              <div key={p.label}>
                <dt className="font-display text-2xl font-bold text-gradient">{p.value}</dt>
                <dd className="mt-0.5 text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  {p.label}
                </dd>
              </div>
            ))}
          </motion.dl>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.8, duration: 0.8 }}
            className="mt-8 flex items-center gap-4"
          >
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="glass rounded-full p-3 text-[var(--muted)] transition-all hover:-translate-y-1 hover:text-[var(--cyan)] hover:shadow-[0_0_20px_-4px_var(--glow-cyan)]"
              >
                <s.icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
        aria-hidden
      >
        <div className="flex h-9 w-6 items-start justify-center rounded-full border border-[var(--glass-border)] p-1.5">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="h-1.5 w-1.5 rounded-full bg-[var(--cyan)]"
          />
        </div>
      </motion.div>
    </section>
  );
}
