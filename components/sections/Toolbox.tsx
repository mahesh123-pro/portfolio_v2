"use client";

import { motion } from "framer-motion";
import {
  Code2,
  MousePointer,
  Terminal,
  GitBranch,
  PenTool,
  Palette,
  Package,
  Triangle,
  Send,
  Sparkles,
  Bot,
  FileText,
  Cloud,
  FileCode,
  Server,
  Workflow,
  Shuffle,
} from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { toolGroups } from "@/lib/data/toolbox";

// Map the string keys in the data file to real icon components so the data
// stays serialisable and free of JSX.
const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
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

export default function Toolbox() {
  const total = toolGroups.reduce((n, g) => n + g.tools.length, 0);

  return (
    <section id="toolbox" className="section-pad relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Toolbox"
          index="09"
          title="The workspace behind the work"
          description={`The ${total} tools I reach for every day — from first keystroke to production deploy.`}
        />

        {toolGroups.map((group) => (
          <div key={group.category} className="mt-14 first:mt-0">
            {/* Category rail: label — hairline — count */}
            <div className="mb-5 flex items-center gap-4">
              <span className="label shrink-0">{group.category}</span>
              <hr className="rule w-full" />
              <span className="label shrink-0 tabular-nums">
                {String(group.tools.length).padStart(2, "0")}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {group.tools.map((tool, i) => {
                const Icon = iconMap[tool.icon] ?? Code2;
                return (
                  <GlassCard
                    key={tool.name}
                    delay={Math.min(i * 0.05, 0.3)}
                    className="group relative overflow-hidden p-4 sm:p-5"
                  >
                    {/* Signature colour bar — each tool announces itself on hover */}
                    <span
                      className="absolute inset-x-5 top-0 h-[2px] origin-left scale-x-0 rounded-full transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                      style={{ background: tool.color }}
                      aria-hidden
                    />
                    <div className="flex items-center gap-4">
                      <motion.span
                        whileHover={{ rotate: -6, scale: 1.08 }}
                        transition={{ type: "spring", stiffness: 300, damping: 18 }}
                        className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border"
                        style={{
                          borderColor: `${tool.color}40`,
                          background: `${tool.color}14`,
                          color: tool.color,
                        }}
                        aria-hidden
                      >
                        <Icon size={20} />
                      </motion.span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-semibold">{tool.name}</p>
                        <p className="truncate text-xs text-[var(--muted)]">{tool.role}</p>
                      </div>
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
