"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, FileDown, CalendarClock } from "lucide-react";
import { Mail } from "lucide-react";
import { Github, Linkedin, Twitter, Instagram } from "@/components/ui/BrandIcons";
import MagneticButton from "@/components/ui/MagneticButton";
import RotatingText from "@/components/ui/RotatingText";
import Counter from "@/components/ui/Counter";
import { useRevealed } from "@/lib/appReady";
import { siteConfig } from "@/lib/config";
import { achievements } from "@/lib/data/profile";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

const socials = [
  { icon: Github, href: siteConfig.socials.github, label: "GitHub", external: true },
  { icon: Linkedin, href: siteConfig.socials.linkedin, label: "LinkedIn", external: true },
  { icon: Mail, href: siteConfig.socials.email, label: "Email", external: false },
  { icon: Instagram, href: siteConfig.socials.instagram, label: "Instagram", external: true },
  { icon: Twitter, href: siteConfig.socials.twitter, label: "X", external: true },
];

// One shared, quick staggered entrance.
const rise = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const NAME = siteConfig.name;

export default function Hero() {
  // Held until the preloader's curtain parts. Every entrance below is timed off
  // this rather than off mount, so the hero assembles itself in front of the
  // visitor instead of finishing behind the overlay. See lib/appReady.ts — it
  // flips on its own after a few seconds if the splash never reports in.
  const revealed = useRevealed();
  const show = revealed ? "show" : "hidden";

  // Portrait tilt driven by the pointer.
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const rotateX = useSpring(mvX, { stiffness: 150, damping: 15 });
  const rotateY = useSpring(mvY, { stiffness: 150, damping: 15 });

  const onTilt = (e: React.MouseEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    mvY.set(px * 14);
    mvX.set(-py * 14);
  };
  const resetTilt = () => {
    mvX.set(0);
    mvY.set(0);
  };

  return (
    <section id="home" className="relative flex min-h-svh flex-col overflow-hidden">
      <div className="aurora" aria-hidden />
      <div className="grid-texture" aria-hidden />
      <div className="absolute inset-0" aria-hidden>
        <HeroScene />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[92rem] flex-1 grid-cols-1 items-center gap-12 px-6 pt-28 pb-24 lg:grid-cols-12 lg:gap-8 lg:pt-24">
        {/* Left — the introduction */}
        <div className="flex flex-col lg:col-span-7">
          <motion.span
            variants={rise}
            initial="hidden"
            animate={show}
            custom={0}
            className="inline-flex w-max items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-4 py-1.5 text-xs backdrop-blur-md"
          >
            <span className="pulse-dot" aria-hidden />
            <span className="text-[var(--muted)]">{siteConfig.seekingStatus}</span>
          </motion.span>

          <motion.p
            variants={rise}
            initial="hidden"
            animate={show}
            custom={1}
            className="mt-7 text-lg text-[var(--muted)] sm:text-xl"
          >
            Hello, I&apos;m
          </motion.p>

          <h1 className="display display-xl mt-1" aria-label={NAME}>
            {NAME.split("").map((ch, i) => (
              <motion.span
                key={`${ch}-${i}`}
                aria-hidden
                initial={{ opacity: 0, y: "0.5em" }}
                animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: "0.5em" }}
                transition={{
                  duration: 0.6,
                  delay: 0.25 + i * 0.035,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {ch === " " ? " " : ch}
              </motion.span>
            ))}
          </h1>

          <motion.div
            variants={rise}
            initial="hidden"
            animate={show}
            custom={5}
            className="mt-5 flex items-baseline gap-3 text-2xl font-semibold sm:text-3xl"
          >
            <span className="text-[var(--muted)]">I&apos;m a</span>
            <RotatingText words={[...siteConfig.roles]} className="text-gradient-animated font-display" />
          </motion.div>

          <motion.p
            variants={rise}
            initial="hidden"
            animate={show}
            custom={6}
            className="measure mt-7 text-base leading-relaxed text-[var(--muted)] sm:text-lg"
          >
            {siteConfig.description}
          </motion.p>

          <motion.p
            variants={rise}
            initial="hidden"
            animate={show}
            custom={6}
            className="mt-4 text-sm text-[var(--muted)]/80"
          >
            {siteConfig.roleLong}
          </motion.p>

          <motion.div
            variants={rise}
            initial="hidden"
            animate={show}
            custom={7}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <MagneticButton href="#projects" ripple>
              View Projects <ArrowUpRight size={16} />
            </MagneticButton>
            <MagneticButton href={siteConfig.resumePath} download variant="outline">
              <FileDown size={15} /> Download résumé
            </MagneticButton>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-3 py-3 text-sm text-[var(--muted)] transition-colors hover:text-foreground"
            >
              <CalendarClock size={15} /> Get in touch
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </motion.div>

          {/* Proof on the first screen. A recruiter should not have to scroll to
              find out whether the claims above are backed by anything — these
              are derived counts from lib/data/profile.ts, not hand-typed. */}
          <motion.dl
            variants={rise}
            initial="hidden"
            animate={show}
            custom={8}
            className="mt-10 grid max-w-lg grid-cols-2 gap-x-6 gap-y-5 border-t border-[var(--rule)] pt-7 sm:grid-cols-4"
          >
            {achievements.map((a) => (
              <div key={a.label}>
                <dd className="display text-2xl tabular-nums sm:text-[1.75rem]">
                  <Counter value={a.value} suffix={a.suffix} />
                </dd>
                <dt className="mt-1 text-[11px] leading-tight text-[var(--muted)]">
                  {a.label}
                </dt>
              </div>
            ))}
          </motion.dl>

          {/* Socials with tooltips */}
          <motion.div
            variants={rise}
            initial="hidden"
            animate={show}
            custom={9}
            className="mt-9 flex items-center gap-3"
          >
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.external ? "_blank" : undefined}
                rel={s.external ? "noopener noreferrer" : undefined}
                aria-label={s.label}
                className="group relative grid h-10 w-10 place-items-center rounded-full border border-[var(--glass-border)] bg-[var(--glass)] text-[var(--muted)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:rotate-6 hover:text-[var(--cyan)] hover:shadow-[0_0_26px_-6px_var(--glow-cyan)]"
              >
                <s.icon size={17} />
                <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 scale-90 rounded-md border border-[var(--glass-border)] bg-[var(--card)] px-2 py-1 text-[10px] font-medium text-foreground opacity-0 shadow-lg transition-all duration-200 group-hover:-translate-y-0.5 group-hover:scale-100 group-hover:opacity-100">
                  {s.label}
                </span>
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right — portrait in a rotating glow ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={revealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="hidden items-center justify-center lg:col-span-5 lg:flex"
        >
          <div className="animate-float-soft">
            <motion.div
              onMouseMove={onTilt}
              onMouseLeave={resetTilt}
              style={{ rotateX, rotateY, transformPerspective: 900 }}
              className="relative aspect-square w-[min(30rem,32vw)]"
            >
              {/* soft rotating halo */}
              <div className="glow-ring animate-ring absolute -inset-6 rounded-full opacity-40 blur-2xl" aria-hidden />
              {/* rotating gradient ring */}
              <div className="glow-ring animate-ring absolute inset-0 rounded-full" aria-hidden />
              {/* photo */}
              <div className="glass absolute inset-[5px] overflow-hidden rounded-full">
                <Image
                  src="/images/about-portrait.png"
                  alt={siteConfig.name}
                  fill
                  priority
                  sizes="(min-width: 1024px) 30rem, 0px"
                  className="object-cover"
                />
                {/* light reflection */}
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_30%_8%,rgba(255,255,255,0.3),transparent_46%)]"
                  aria-hidden
                />
              </div>
              {/* floating status chip */}
              <div className="glass absolute -bottom-2 left-1/2 flex w-max -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2 text-xs backdrop-blur-md">
                <span className="pulse-dot" aria-hidden />
                <span>{siteConfig.seekingShort}</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator — animated mouse */}
      {/* Points at whatever is directly below, not at a fixed section — About
          took that slot from Projects. */}
      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: revealed ? 1 : 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[var(--muted)] transition-colors hover:text-foreground"
      >
        <span className="label text-[10px]">Scroll</span>
        <span className="flex h-9 w-[22px] justify-center rounded-full border border-[var(--rule)] pt-2">
          <span className="scroll-wheel-dot h-1.5 w-1.5 rounded-full bg-[var(--cyan)]" />
        </span>
      </motion.a>
    </section>
  );
}
