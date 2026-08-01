"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillCategories } from "@/lib/data/skills";

// Orbit geometry — two radii so categories with many skills don't collide.
const R_OUTER = 110;
const R_INNER = 74;
const Y = 0.6; // squash into an ellipse for an orbital-plane feel

// Math.sin/cos are NOT spec'd to a fixed precision, so V8 in Node (SSR) and V8
// in the browser can disagree in the last ULP — enough to render a different
// transform string on each side and trip a React hydration mismatch. Rounding
// to 2 dp (sub-pixel) collapses that divergence so both serialize identically.
const px = (n: number) => Math.round(n * 100) / 100;

// Each category is its own little solar system: a glowing core with skills
// orbiting on two rings. Pure CSS transforms — no extra WebGL.
function OrbitSystem({
  name,
  color,
  skills,
  index,
}: {
  name: string;
  color: string;
  skills: string[];
  index: number;
}) {
  const dur = 26 + index * 4; // vary the spin speed per system
  const reverse = index % 2 === 1; // alternate direction for variety
  const ringClass = reverse ? "orbit-counter" : "orbit-rotate";
  const labelClass = reverse ? "orbit-rotate" : "orbit-counter";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.08, 0.4), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="orbit-stage glass gradient-border group relative flex h-80 items-center justify-center overflow-hidden rounded-2xl transition-shadow duration-300 hover:shadow-[0_0_60px_-14px_var(--cat)]"
      style={{ ["--cat"]: color, ["--orbit-dur"]: `${dur}s` } as React.CSSProperties}
    >
      {/* category-colour backdrop glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(circle at 50% 46%, ${color}22, transparent 68%)` }}
        aria-hidden
      />

      {/* faint dashed orbit paths */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-dashed"
        style={{ width: R_OUTER * 2, height: R_OUTER * 2 * Y, borderColor: `${color}26` }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-dashed"
        style={{ width: R_INNER * 2, height: R_INNER * 2 * Y, borderColor: `${color}20` }}
        aria-hidden
      />

      {/* glowing core */}
      <div className="relative z-10 grid place-items-center">
        <span
          className="orbit-core-glow pointer-events-none absolute h-24 w-24 rounded-full"
          style={{ background: `radial-gradient(circle, ${color}, transparent 70%)` }}
          aria-hidden
        />
        <div
          className="relative grid h-24 w-24 place-items-center rounded-full border text-center"
          style={{
            borderColor: `${color}59`,
            background: `radial-gradient(circle at 34% 28%, ${color}30, var(--background) 68%)`,
            boxShadow: `0 0 28px -8px ${color}`,
          }}
        >
          <span className="display text-sm leading-tight">{name}</span>
          <span className="mt-0.5 text-[10px] text-[var(--muted)]">{skills.length} skills</span>
        </div>
      </div>

      {/* rotating ring of skill nodes */}
      <div className={`absolute left-1/2 top-1/2 z-10 h-0 w-0 ${ringClass}`} aria-hidden>
        {skills.map((skill, i) => {
          const angle = (i / skills.length) * 2 * Math.PI;
          const r = i % 2 === 0 ? R_OUTER : R_INNER;
          const x = px(Math.cos(angle) * r);
          const y = px(Math.sin(angle) * r * Y);
          return (
            <span
              key={skill}
              className="absolute"
              style={{ transform: `translate(${x}px, ${y}px) translate(-50%, -50%)` }}
            >
              {/* counter-spin keeps the label upright while the ring rotates */}
              <span className={`${labelClass} block`}>
                <span
                  className="orbit-node block cursor-default whitespace-nowrap rounded-full border bg-[var(--background)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)]"
                  style={{ borderColor: `${color}40` }}
                >
                  {skill}
                </span>
              </span>
            </span>
          );
        })}
      </div>

      {/* static list for screen readers */}
      <span className="sr-only">{`${name}: ${skills.join(", ")}`}</span>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative">
      <div className="aurora" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          index="03"
          title="My technology universe"
          description="Orbiting constellations of the tools I work with every day — hover a system to explore it."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <OrbitSystem
              key={cat.name}
              name={cat.name}
              color={cat.color}
              skills={cat.skills}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
