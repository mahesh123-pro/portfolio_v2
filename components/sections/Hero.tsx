"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, FileDown, Mail } from "lucide-react";
import { Github, Linkedin, Twitter } from "@/components/ui/BrandIcons";
import MagneticButton from "@/components/ui/MagneticButton";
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

// Discrete disciplines read far better than one pipe-separated résumé line.
const disciplines = ["Full Stack", "Cloud", "AI", "Tech Lead"];

// One shared, quick entrance. Nothing on screen waits longer than ~0.5s.
const rise = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-svh flex-col overflow-hidden">
      <div className="aurora" />
      <div className="absolute inset-0" aria-hidden>
        <HeroScene />
      </div>

      {/* Editorial masthead rule */}
      <motion.div
        variants={rise}
        initial="hidden"
        animate="show"
        custom={0}
        className="relative z-10 mx-auto mt-24 flex w-full max-w-[92rem] items-center justify-between gap-4 px-6 pb-5 sm:mt-28"
      >
        <span className="label">Portfolio — {new Date().getFullYear()}</span>
        <span className="label hidden sm:block">{siteConfig.location}</span>
        <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em]">
          <span className="pulse-dot" aria-hidden />
          <span className="text-[var(--muted)]">Available for work</span>
        </span>
      </motion.div>
      <hr className="rule relative z-10 mx-auto w-full max-w-[92rem]" />

      {/* Main editorial block */}
      <div className="relative z-10 mx-auto grid w-full max-w-[92rem] flex-1 grid-cols-1 gap-10 px-6 pt-10 pb-12 lg:grid-cols-12 lg:gap-8 lg:pt-14">
        {/* Left: the statement */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <motion.h1
            variants={rise}
            initial="hidden"
            animate="show"
            custom={1}
            className="display display-xl"
          >
            I build products
            <br />
            people actually
            <br />
            <span className="accent">enjoy using.</span>
          </motion.h1>

          <motion.p
            variants={rise}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-8 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg"
          >
            {siteConfig.description}
          </motion.p>

          <motion.div
            variants={rise}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <MagneticButton href="#contact">
              Start a project <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href="#projects" variant="ghost">
              See selected work
            </MagneticButton>
            <a
              href={siteConfig.resumePath}
              download
              className="inline-flex items-center gap-2 px-2 py-3 text-sm text-[var(--muted)] underline-offset-4 transition-colors hover:text-[var(--foreground)] hover:underline"
            >
              <FileDown size={15} /> Resume
            </a>
          </motion.div>

          <motion.div
            variants={rise}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-10 flex items-center gap-3"
          >
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="rounded-full border border-[var(--rule)] p-2.5 text-[var(--muted)] transition-colors hover:border-[var(--primary-soft)] hover:text-[var(--foreground)]"
              >
                <s.icon size={16} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right: portrait floats free — no frame, no backing plate. The source PNG
            has an alpha channel, so object-contain keeps the cut-out uncropped. */}
        <motion.div
          variants={rise}
          initial="hidden"
          animate="show"
          custom={2}
          className="relative hidden lg:col-span-5 lg:flex lg:flex-col lg:justify-end"
        >
          <div className="relative min-h-[26rem] flex-1">
            <Image
              src="/images/hero-portrait.png"
              alt="Mahesh Kumar"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 0px"
              // Fade the cut-out's bottom edge, otherwise the PNG's boundary
              // reads as a hard rectangle now that there's no frame around it.
              className="object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_80%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_80%,transparent_100%)]"
            />
          </div>

          {/* Caption sits below the portrait now, as plain type */}
          <div className="mt-5">
            <p className="display text-xl">Mahesh Kumar</p>
            <p className="mt-1 text-xs text-[var(--muted)]">Tech Lead · GKLT Global Solutions</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {disciplines.map((d) => (
                <span
                  key={d}
                  className="rounded-full border border-[var(--rule)] px-2.5 py-1 text-[10px] uppercase tracking-wider text-[var(--muted)]"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer rail: stats on a single consistent baseline */}
      <div className="relative z-10 mx-auto w-full max-w-[92rem] px-6 pb-8">
        <hr className="rule mb-5" />
        <motion.div
          variants={rise}
          initial="hidden"
          animate="show"
          custom={5}
          className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5"
        >
          <dl className="grid flex-1 grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4">
            {trustPoints.map((p) => (
              <div key={p.label} className="min-w-0">
                <dt className="display text-3xl sm:text-4xl">{p.value}</dt>
                <dd className="label mt-1.5 whitespace-nowrap">{p.label}</dd>
              </div>
            ))}
          </dl>
          <a
            href="#about"
            className="hidden shrink-0 items-center gap-2 text-xs uppercase tracking-[0.18em] text-[var(--muted)] transition-colors hover:text-[var(--foreground)] sm:inline-flex"
          >
            Scroll
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            >
              <ArrowDown size={14} />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
