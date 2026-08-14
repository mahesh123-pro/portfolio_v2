"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  Cloud,
  Code2,
  FileCode,
  FileText,
  GitBranch,
  MousePointer,
  Package,
  Palette,
  PenTool,
  Send,
  Server,
  Shuffle,
  Sparkles,
  Terminal,
  Triangle,
  Workflow,
} from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillCategories, techStack } from "@/lib/data/skills";
import { toolGroups } from "@/lib/data/toolbox";

// Replaces three separate sections — Skills (orbit rings), Tech Stack (marquee)
// and Toolbox (a card per tool) — which all answered the same question: what
// does he actually know, and how well?
//
// One section, two tiers: proficiency by category, then the daily toolbox as a
// dense strip. The orbit rings and the marquee were the site's most decorative
// moments but carried the least information per pixel; the hero's 3D scene is
// now the one signature flourish and everything here stays disciplined.

const toolIcons: Record<string, React.ComponentType<{ size?: number }>> = {
  aws: Cloud,
  terraform: FileCode,
  linux: Server,
  actions: Workflow,
  nginx: Shuffle,
  vscode: Code2,
  cursor: MousePointer,
  terminal: Terminal,
  git: GitBranch,
  figma: PenTool,
  canva: Palette,
  docker: Package,
  vercel: Triangle,
  postman: Send,
  claude: Sparkles,
  chatgpt: Bot,
  notion: FileText,
  github: Github,
};

export default function SkillsStack() {
  // techStack carries years/projects for a subset of the skills. Index it so a
  // skill chip can show its depth inline instead of needing a separate section.
  const depth = useMemo(() => new Map(techStack.map((t) => [t.name, t])), []);

  const [active, setActive] = useState(skillCategories[0].name);
  const category = skillCategories.find((c) => c.name === active) ?? skillCategories[0];
  const detail = depth.get(active) ?? null;

  const toolCount = toolGroups.reduce((n, g) => n + g.tools.length, 0);

  return (
    <section id="skills" className="section-pad section-alt relative overflow-hidden">
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills & Stack"
          index="04"
          title="What I build with"
          description={`Six disciplines, ${techStack.length} technologies, and the ${toolCount} tools I open every day.`}
        />

        {/* Tier 1 — proficiency by category */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {skillCategories.map((c) => {
                const isActive = c.name === active;
                return (
                  <li key={c.name}>
                    <button
                      type="button"
                      onClick={() => setActive(c.name)}
                      onMouseEnter={() => setActive(c.name)}
                      aria-pressed={isActive}
                      className={`group relative flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left text-sm transition-colors ${
                        isActive
                          ? "text-foreground"
                          : "text-[var(--muted)] hover:text-foreground"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="skill-category-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-xl border border-[var(--glass-border)] bg-[var(--glass)]"
                        />
                      )}
                      <span className="flex items-center gap-2.5 font-medium">
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-150"
                          style={{ background: c.color }}
                          aria-hidden
                        />
                        {c.name}
                      </span>
                      <span className="label !text-[10px] tabular-nums">
                        {String(c.skills.length).padStart(2, "0")}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Skill chips for the active category, annotated with real depth */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => {
                    const d = depth.get(skill);
                    return (
                      <span
                        key={skill}
                        className="glass inline-flex items-baseline gap-2 rounded-xl px-3.5 py-2.5 text-sm transition-colors duration-300 hover:border-[var(--primary-soft)]/50"
                        style={{ borderLeftColor: category.color, borderLeftWidth: 2 }}
                      >
                        <span className="font-medium">{skill}</span>
                        {d && (
                          <span className="text-[11px] tabular-nums text-[var(--muted)]">
                            {d.years}
                          </span>
                        )}
                      </span>
                    );
                  })}
                </div>

                {detail && (
                  <p className="measure mt-6 text-sm leading-relaxed text-[var(--muted)]">
                    {detail.description}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Depth table — the years/projects that used to live in the marquee */}
            <div className="mt-10">
              <div className="mb-4 flex items-center gap-4">
                <span className="label shrink-0">Depth</span>
                <hr className="rule w-full" />
              </div>

              <ul className="grid gap-x-8 gap-y-0 sm:grid-cols-2">
                {techStack.slice(0, 10).map((t, i) => (
                  <motion.li
                    key={t.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(i * 0.03, 0.24),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-baseline justify-between gap-4 border-b border-[var(--rule)] py-2.5 text-sm"
                  >
                    <span className="font-medium">{t.name}</span>
                    <span className="flex shrink-0 items-baseline gap-3 text-[11px] tabular-nums text-[var(--muted)]">
                      <span>{t.years}</span>
                      <span aria-hidden>·</span>
                      <span>{t.projects} projects</span>
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Tier 2 — the daily toolbox, as a dense strip rather than 18 cards */}
        <div className="mt-16">
          <div className="mb-6 flex items-center gap-4">
            <span className="label shrink-0">Daily toolbox</span>
            <hr className="rule w-full" />
            <span className="label shrink-0 tabular-nums">{toolCount}</span>
          </div>

          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {toolGroups.map((group, gi) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(gi * 0.05, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <p className="label mb-3">{group.category}</p>
                <ul className="flex flex-col gap-2.5">
                  {group.tools.map((tool) => {
                    const Icon = toolIcons[tool.icon] ?? Code2;
                    return (
                      <li key={tool.name} className="group flex items-center gap-3">
                        <span
                          className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-transform duration-300 group-hover:-translate-y-0.5"
                          style={{
                            borderColor: `${tool.color}38`,
                            background: `${tool.color}12`,
                            color: tool.color,
                          }}
                          aria-hidden
                        >
                          <Icon size={15} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-medium leading-tight">
                            {tool.name}
                          </span>
                          <span className="block truncate text-[11px] text-[var(--muted)]">
                            {tool.role}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
