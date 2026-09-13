"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import Counter from "@/components/ui/Counter";
import { derived, hustles } from "@/lib/data/hustles";
import { EASE_REVEAL } from "@/lib/motion";

const rise = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.08 * i, ease: EASE_REVEAL },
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
    <section id="hustles-hero" className="relative flex min-h-[92vh] items-center pt-32 pb-20">
      <div className="shell w-full">
        <motion.span variants={rise} initial="hidden" animate="show" custom={0} className="chip">
          <span className="dot-live" aria-hidden />
          Side Hustles
        </motion.span>

        <motion.h1
          variants={rise}
          initial="hidden"
          animate="show"
          custom={1}
          className="display-1 mt-8 max-w-4xl"
        >
          Building beyond
          <br />
          my 9-5
        </motion.h1>

        <motion.p
          variants={rise}
          initial="hidden"
          animate="show"
          custom={2}
          className="lead measure mt-8"
        >
          I love building products, solving real-world problems, and creating multiple income
          streams through technology.
        </motion.p>

        <motion.div
          variants={rise}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-11 flex flex-wrap items-center gap-3"
        >
          <MagneticButton href="#hustle-grid">
            Explore hustles <ArrowDown size={16} className="hl-arrow-down" aria-hidden />
          </MagneticButton>
          <MagneticButton href="/#contact" variant="outline">
            Work with me <ArrowUpRight size={16} className="hl-arrow-ne" aria-hidden />
          </MagneticButton>
        </motion.div>

        {/* Three counters, all derived from the data file — see lib/data/hustles.ts */}
        <motion.dl
          variants={rise}
          initial="hidden"
          animate="show"
          custom={4}
          className="mt-16 grid max-w-2xl grid-cols-3 gap-8 border-t border-[var(--rule)] pt-10"
        >
          {stats.map((s) => (
            <div key={s.label}>
              <dd className="display-2 text-3xl tabular-nums sm:text-4xl">
                <Counter value={s.value} />
              </dd>
              <dt className="label mt-2">{s.label}</dt>
            </div>
          ))}
        </motion.dl>

        <motion.p
          variants={rise}
          initial="hidden"
          animate="show"
          custom={5}
          className="mt-12 max-w-xl text-xs leading-relaxed text-[var(--muted)]"
        >
          Every figure on this page is counted from the projects listed on this site. Revenue is
          shown as a <span className="text-[var(--foreground)]">model</span> — never an amount.{" "}
          <Link href="/#projects" className="link-underline font-medium text-[var(--foreground)]">
            See the underlying work
          </Link>
          .
        </motion.p>
      </div>
    </section>
  );
}
