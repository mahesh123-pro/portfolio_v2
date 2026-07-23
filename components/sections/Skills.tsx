"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillCategories } from "@/lib/data/skills";

// Each category renders as a "skill sphere": a glowing core with skills
// orbiting on an animated ring (pure CSS transforms — no extra WebGL).
function SkillSphere({
  name,
  color,
  skills,
  delay,
}: {
  name: string;
  color: string;
  skills: string[];
  delay: number;
}) {
  const radius = 92;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex h-64 flex-col items-center justify-center overflow-hidden rounded-2xl border border-[var(--rule)] bg-[var(--glass)] p-4"
    >
      {/* faint tint backdrop */}
      <div
        className="absolute inset-0 opacity-[0.09]"
        style={{ background: `radial-gradient(circle at 50% 50%, ${color}, transparent 70%)` }}
        aria-hidden
      />
      {/* core */}
      <div className="display relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-[var(--rule)] bg-[var(--background)] text-center text-sm">
        {name}
      </div>
      {/* orbit ring */}
      <div
        className="absolute left-1/2 top-1/2 h-0 w-0"
        style={{ animation: "orbit-spin 26s linear infinite" }}
        aria-hidden
      >
        {skills.map((skill, i) => {
          const angle = (i / skills.length) * 2 * Math.PI;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius * 0.72;
          return (
            <span
              key={skill}
              className="absolute"
              style={{ transform: `translate(${x}px, ${y}px) translate(-50%, -50%)` }}
            >
              {/* counter-spin keeps the label upright while the ring rotates */}
              <span
                className="block whitespace-nowrap rounded-full border border-[var(--rule)] bg-[var(--background)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)]"
                style={{ animation: "orbit-spin 26s linear infinite reverse" }}
              >
                {skill}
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
          index="07"
          title="My technology universe"
          description="Orbiting constellations of the tools I work with every day."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <SkillSphere
              key={cat.name}
              name={cat.name}
              color={cat.color}
              skills={cat.skills}
              delay={Math.min(i * 0.06, 0.3)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
