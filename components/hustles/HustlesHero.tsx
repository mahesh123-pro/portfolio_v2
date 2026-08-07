"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Rocket } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import Counter from "@/components/ui/Counter";
import { derived, hustles } from "@/lib/data/hustles";

// Keeps three.js out of the initial bundle; the scene never renders on the
// server and returns null entirely under prefers-reduced-motion.
const HustleScene = dynamic(() => import("@/components/three/HustleScene"), {
  ssr: false,
  loading: () => null,
});

const rise = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function HustlesHero() {
  const shipping = hustles.filter((h) => h.status === "Live" || h.status === "Scaling").length;

  const stats = [
    { value: hustles.length, label: "Active hustles" },
    { value: shipping, label: "Shipping today" },
    { value: derived.uniqueTech, label: "Technologies" },
  ];

  return (
    <section
      id="hustles-hero"
      className="relative flex min-h-[92vh] items-center overflow-hidden px-5 pb-20 pt-32 sm:px-6"
    >
      <HustleScene />
      <div className="aurora" />

      <div className="relative mx-auto w-full max-w-6xl">
        <motion.span
          variants={rise}
          initial="hidden"
          animate="show"
          custom={0}
          className="label inline-flex items-center gap-2 rounded-full border border-[var(--rule)] bg-[var(--glass)] px-3.5 py-1.5 backdrop-blur-md"
        >
          <Rocket size={12} className="text-[var(--primary-soft)]" aria-hidden />
          Side Hustles
        </motion.span>

        <motion.h1
          variants={rise}
          initial="hidden"
          animate="show"
          custom={1}
          className="display display-xl mt-7 max-w-4xl"
        >
          Building Beyond
          <br />
          <span className="text-gradient-animated">My 9-5</span>
        </motion.h1>

        <motion.p
          variants={rise}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-7 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg"
        >
          I love building products, solving real-world problems, and creating multiple income
          streams through technology.
        </motion.p>

        <motion.div
          variants={rise}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <MagneticButton href="#hustle-grid" ripple>
            Explore Hustles <ArrowDown size={16} />
          </MagneticButton>
          <MagneticButton href="/#contact" variant="outline">
            Work With Me <ArrowUpRight size={16} />
          </MagneticButton>
        </motion.div>

        {/* Three counters, all derived from the data file — see lib/data/hustles.ts */}
        <motion.dl
          variants={rise}
          initial="hidden"
          animate="show"
          custom={4}
          className="mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-[var(--rule)] pt-8"
        >
          {stats.map((s) => (
            <div key={s.label}>
              <dd className="font-display text-3xl font-bold text-gradient sm:text-4xl">
                <Counter value={s.value} />
              </dd>
              <dt className="mt-1.5 text-xs text-[var(--muted)]">{s.label}</dt>
            </div>
          ))}
        </motion.dl>

        <motion.p
          variants={rise}
          initial="hidden"
          animate="show"
          custom={5}
          className="mt-10 max-w-xl text-xs leading-relaxed text-[var(--muted)]/70"
        >
          Every figure on this page is counted from the projects listed on this site. Revenue is
          shown as a <span className="text-[var(--muted)]">model</span> — never an amount.{" "}
          <Link href="/#projects" className="underline underline-offset-4 hover:text-foreground">
            See the underlying work
          </Link>
          .
        </motion.p>
      </div>
    </section>
  );
}
