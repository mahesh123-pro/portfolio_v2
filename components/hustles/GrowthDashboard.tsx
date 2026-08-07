"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  GitBranch,
  Globe,
  Info,
  Layers,
  TrendingUp,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Counter from "@/components/ui/Counter";
import { dashboardYears, growthMetrics, type Metric } from "@/lib/data/hustles";

const iconMap = { CheckCircle2, Clock, GitBranch, Globe, Layers, TrendingUp } as const;

// Charts are hand-rolled SVG rather than a charting library: the repo ships no
// chart dependency (GitHubStats.tsx uses CSS meters), and six sparklines do not
// justify adding one to the bundle on a page targeting 95+ Lighthouse.

/** Rounded so the server and client agree — float noise trips hydration. */
const r = (n: number) => Math.round(n * 100) / 100;

function toPoints(series: number[], w: number, h: number, pad = 3) {
  const max = Math.max(...series);
  const min = Math.min(...series);
  const span = max - min || 1;
  const stepX = (w - pad * 2) / (series.length - 1 || 1);
  return series.map(
    (v, i) => [r(pad + i * stepX), r(h - pad - ((v - min) / span) * (h - pad * 2))] as const
  );
}

const toLine = (pts: readonly (readonly [number, number])[]) =>
  `M ${pts.map(([x, y]) => `${x} ${y}`).join(" L ")}`;

const toArea = (pts: readonly (readonly [number, number])[], w: number, h: number) =>
  `${toLine(pts)} L ${r(w)} ${r(h)} L ${pts[0][0]} ${r(h)} Z`;

/** Screen-reader equivalent of any chart on this page. */
function ChartTable({ label, series }: { label: string; series: number[] }) {
  return (
    <table className="sr-only">
      <caption>{label} by year</caption>
      <thead>
        <tr>
          {dashboardYears.map((y) => (
            <th key={y} scope="col">
              {y}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr>
          {series.map((v, i) => (
            <td key={dashboardYears[i]}>{v}</td>
          ))}
        </tr>
      </tbody>
    </table>
  );
}

function Sparkline({ metric }: { metric: Metric }) {
  const id = useId();
  const W = 220;
  const H = 56;
  const pts = toPoints(metric.series, W, H);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="mt-4 h-14 w-full"
      preserveAspectRatio="none"
      role="img"
      aria-label={`${metric.label} trend from ${dashboardYears[0]} to ${dashboardYears[dashboardYears.length - 1]}`}
    >
      <defs>
        <linearGradient id={`fill-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={metric.accent} stopOpacity="0.28" />
          <stop offset="100%" stopColor={metric.accent} stopOpacity="0" />
        </linearGradient>
      </defs>

      <motion.path
        d={toArea(pts, W, H)}
        fill={`url(#fill-${id})`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
      />
      <motion.path
        d={toLine(pts)}
        fill="none"
        stroke={metric.accent}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cx={pts[pts.length - 1][0]}
        cy={pts[pts.length - 1][1]}
        r={3}
        fill={metric.accent}
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.3, delay: 1.1 }}
      />
    </svg>
  );
}

export default function GrowthDashboard() {
  const featured = growthMetrics[0];
  const W = 640;
  const H = 200;
  const pts = toPoints(featured.series, W, H, 8);

  return (
    <section id="growth" className="section-pad relative overflow-hidden">
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="By The Numbers"
          index="08"
          title="Growth, measured honestly"
          description="Five of these six figures are counted straight from the projects on this site. The one that isn't says so."
        />

        {/* Featured area chart */}
        <GlassCard className="p-6 sm:p-8" hover={false}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="label">{featured.caption}</span>
              <p className="mt-2 font-display text-4xl font-bold text-gradient sm:text-5xl">
                <Counter value={featured.value} />
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34d399]/30 bg-[#34d399]/10 px-3 py-1.5 text-xs font-medium text-[#34d399]">
              <TrendingUp size={13} aria-hidden />
              {dashboardYears[0]} → {dashboardYears[dashboardYears.length - 1]}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="mt-8 h-40 w-full sm:h-52"
            preserveAspectRatio="none"
            role="img"
            aria-label={`${featured.label}: cumulative builds shipped per year`}
          >
            <defs>
              <linearGradient id="hero-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.35" />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="hero-stroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--primary-soft)" />
                <stop offset="50%" stopColor="var(--electric)" />
                <stop offset="100%" stopColor="var(--cyan)" />
              </linearGradient>
            </defs>

            {/* Horizontal guides */}
            {[0.25, 0.5, 0.75].map((f) => (
              <line
                key={f}
                x1="0"
                x2={W}
                y1={r(H * f)}
                y2={r(H * f)}
                stroke="var(--rule)"
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
            ))}

            <motion.path
              d={toArea(pts, W, H)}
              fill="url(#hero-fill)"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
            />
            <motion.path
              d={toLine(pts)}
              fill="none"
              stroke="url(#hero-stroke)"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            />
            {pts.map(([x, y], i) => (
              <motion.circle
                key={dashboardYears[i]}
                cx={x}
                cy={y}
                r={4}
                fill="var(--background)"
                stroke="var(--cyan)"
                strokeWidth={2}
                vectorEffect="non-scaling-stroke"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.3, delay: 0.5 + i * 0.2 }}
              />
            ))}
          </svg>

          <div className="mt-3 flex justify-between text-[11px] tabular-nums text-[var(--muted)]">
            {dashboardYears.map((y) => (
              <span key={y}>{y}</span>
            ))}
          </div>

          <ChartTable label={featured.label} series={featured.series} />
        </GlassCard>

        {/* Metric grid */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {growthMetrics.slice(1).map((metric, i) => {
            const Icon = iconMap[metric.icon as keyof typeof iconMap] ?? TrendingUp;
            return (
              <GlassCard key={metric.label} delay={Math.min(i * 0.06, 0.3)} className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <span
                    className="inline-flex rounded-xl border border-[var(--rule)] p-2.5"
                    style={{ color: metric.accent }}
                  >
                    <Icon size={18} aria-hidden />
                  </span>
                  <span className="label">{metric.label}</span>
                </div>

                {/* Theme-aware gradient rather than metric.accent, which the
                    light theme's near-white card washes out. The sparkline
                    below still carries the accent. */}
                <p className="mt-5 font-display text-3xl font-bold text-gradient">
                  <Counter value={metric.value} suffix={metric.suffix} />
                </p>

                <Sparkline metric={metric} />
                <ChartTable label={metric.label} series={metric.series} />

                <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[var(--muted)]">
                  {!metric.derived && <Info size={11} aria-hidden />}
                  {metric.caption}
                </p>
              </GlassCard>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs leading-relaxed text-[var(--muted)]/70">
          Counted from the projects listed on this site — nothing is rounded up. Where a figure
          can&apos;t be counted, it is marked self-reported rather than dressed up as data.
        </p>
      </div>
    </section>
  );
}
