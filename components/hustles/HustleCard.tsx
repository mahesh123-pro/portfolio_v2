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
import { EASE_REVEAL, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/cn";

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

/** Writes --mx/--my so the wash and the lit border follow the pointer. */
function track(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  el.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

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
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      viewport={VIEWPORT}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.07, 0.3),
        ease: EASE_REVEAL,
      }}
      className="h-full"
    >
      {/* Tilt on top of the lift: the card leans toward the pointer while the
          lift raises it. Both are compositor transforms on separate elements,
          so they compose instead of overwriting each other. */}
      <TiltCard className="h-full" max={5}>
        <div
          onPointerMove={track}
          className="surface hl-group hl-lift spotlight hl-edge flex h-full flex-col p-6"
        >
          <div className="flex items-start justify-between gap-3">
            <span
              className="hl-tile inline-flex rounded-xl border border-[var(--rule)] p-3"
              style={{ color: hustle.accent }}
            >
              <Icon size={21} aria-hidden />
            </span>
            <StatusBadge status={hustle.status} />
          </div>

          <h3 className="display-3 mt-5 text-lg">{hustle.name}</h3>
          <p className="label mt-1.5">{hustle.category}</p>

          <p
            className={cn(
              "mt-3 text-sm leading-relaxed text-[var(--muted)]",
              compact && "line-clamp-3"
            )}
          >
            {hustle.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {chips.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>

          {/* Spacer keeps the meta row and CTA aligned across a ragged grid */}
          <div className="flex-1" />

          <hr className="rule mt-6" />

          <dl className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <dt className="label">Revenue model</dt>
              <dd className="mt-1 text-xs font-medium">{hustle.revenueModel}</dd>
            </div>
            <div>
              <dt className="label">Launched</dt>
              <dd className="mt-1 text-xs font-medium tabular-nums">{hustle.launchYear}</dd>
            </div>
          </dl>

          {/* The bar is deliberately not tinted with hustle.accent. A 100%-wide
              violet or green fill is the loudest element on an otherwise
              monochrome card, and it encodes nothing the number beside it does
              not already say. The accent still identifies the card, in the
              glyph above, at 21px. */}
          <ProgressBar className="mt-5" value={hustle.progress} label="Roadmap shipped" />

          <Link
            href={hustleHref(hustle)}
            className="link-underline mt-6 inline-flex w-max items-center gap-1.5 text-sm font-medium"
          >
            View details
            <ArrowUpRight size={15} className="hl-arrow-ne" aria-hidden />
          </Link>
        </div>
      </TiltCard>
    </motion.article>
  );
}
