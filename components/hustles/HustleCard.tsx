"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Boxes,
  Brain,
  Building2,
  Cloud,
  Globe,
  Layout,
  Radio,
  Timer,
  Trophy,
  Users,
  Workflow,
} from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";
import StatusBadge from "@/components/ui/StatusBadge";
import ProgressBar from "@/components/ui/ProgressBar";
import { hustleHref, type Hustle } from "@/lib/data/hustles";

// Data files stay JSX-free, so icon names arrive as strings and resolve here.
const iconMap = {
  Boxes,
  Brain,
  Building2,
  Cloud,
  Globe,
  Layout,
  Radio,
  Timer,
  Trophy,
  Users,
  Workflow,
} as const;

export default function HustleCard({
  hustle,
  index = 0,
  compact = false,
}: {
  hustle: Hustle;
  index?: number;
  /** Trims tech chips and body copy for the homepage teaser. */
  compact?: boolean;
}) {
  const Icon = iconMap[hustle.icon as keyof typeof iconMap] ?? Boxes;
  const chips = compact ? hustle.tech.slice(0, 3) : hustle.tech.slice(0, 5);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.07, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <TiltCard className="h-full" max={6}>
        <div
          className="glass gradient-border group flex h-full flex-col rounded-2xl p-6 transition-shadow duration-300 hover:shadow-[0_0_50px_-12px_var(--glow-primary)]"
          style={{ ["--glow-primary" as string]: `${hustle.accent}55` }}
        >
          <div className="flex items-start justify-between gap-3">
            <span
              className="inline-flex rounded-xl border border-[var(--rule)] p-3 transition-transform duration-300 group-hover:-translate-y-0.5"
              style={{ color: hustle.accent }}
            >
              <Icon size={21} aria-hidden />
            </span>
            <StatusBadge status={hustle.status} />
          </div>

          <h3 className="display mt-5 text-lg">{hustle.name}</h3>
          <p className="label mt-1.5 !tracking-[0.14em]">{hustle.category}</p>

          <p
            className={`mt-3 text-sm leading-relaxed text-[var(--muted)] ${
              compact ? "line-clamp-3" : ""
            }`}
          >
            {hustle.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {chips.map((t) => (
              <span
                key={t}
                className="rounded-full border border-[var(--rule)] px-2.5 py-1 text-[11px] text-[var(--muted)]"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Spacer keeps the meta row and CTA aligned across a ragged grid */}
          <div className="flex-1" />

          <hr className="rule mt-6" />

          <dl className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <dt className="label !text-[10px]">Revenue model</dt>
              <dd className="mt-1 text-xs font-medium text-foreground">{hustle.revenueModel}</dd>
            </div>
            <div>
              <dt className="label !text-[10px]">Launched</dt>
              <dd className="mt-1 text-xs font-medium tabular-nums text-foreground">
                {hustle.launchYear}
              </dd>
            </div>
          </dl>

          <ProgressBar
            className="mt-5"
            value={hustle.progress}
            label="Roadmap shipped"
            accent={hustle.accent}
          />

          {/* --primary-soft rather than hustle.accent: the raw accents are
              tuned for the dark page and several drop under 3:1 on the light
              theme's near-white card. Same token Services.tsx uses for this
              link. The accent still identifies the card via the icon and bar. */}
          <Link
            href={hustleHref(hustle)}
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary-soft)] transition-colors hover:text-foreground"
          >
            View details
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </TiltCard>
    </motion.article>
  );
}
