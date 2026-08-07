"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import { DOMAINS, projects, type DomainId, type Project } from "@/lib/data/projects";
import { siteConfig } from "@/lib/config";

function LiveBadge({ live }: { live?: string }) {
  if (!live) return null;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34d399]/30 bg-[#34d399]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#34d399]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" aria-hidden />
      Live
    </span>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: Math.min(index * 0.05, 0.3) }}
      className="group flex flex-col"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-[var(--rule)] bg-[var(--glass)] transition-colors duration-300 hover:border-[var(--primary-soft)]/45"
      >
        <div className="relative h-48 overflow-hidden sm:h-52">
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(min-width: 1024px) 31vw, (min-width: 640px) 45vw, 92vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent" />
          <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-white/15 bg-[#0b0a0d]/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f5f1ea] backdrop-blur-sm">
              Case Study
            </span>
            <LiveBadge live={project.live} />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="display text-lg transition-colors group-hover:text-[var(--primary-soft)]">
                {project.title}
              </h3>
              <p className="mt-1.5 text-sm text-[var(--muted)]">{project.tagline}</p>
            </div>
            <ArrowUpRight
              className="mt-1 shrink-0 text-[var(--muted)] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--primary-soft)]"
              size={20}
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="rounded-full border border-[var(--rule)] px-2.5 py-1 text-[11px] text-[var(--muted)]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </Link>

      {(project.live || project.github) && (
        <div className="mt-3 flex flex-wrap items-center gap-4 px-1">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--primary-soft)] transition-opacity hover:opacity-80"
            >
              <ExternalLink size={13} /> Visit live site
            </a>
          )}
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)] transition-colors hover:text-foreground"
            >
              <Github size={13} /> Source
            </a>
          ) : (
            project.repoStatus === "private" && (
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)]/70">
                <Github size={13} /> Private repo
              </span>
            )
          )}
        </div>
      )}
    </motion.article>
  );
}

function DomainHeader({ label, description, count }: { label: string; description: string; count: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-7 flex flex-col gap-2 border-l border-[var(--rule)] pl-5"
    >
      <div className="flex flex-wrap items-baseline gap-3">
        <h3 className="display text-xl sm:text-2xl">{label}</h3>
        <span className="label">
          {count} {count === 1 ? "project" : "projects"}
        </span>
      </div>
      <p className="max-w-2xl text-sm text-[var(--muted)]">{description}</p>
    </motion.div>
  );
}

export default function Projects() {
  const [active, setActive] = useState<DomainId | "all">("all");

  // Featured work leads inside each domain group.
  const byDomain = useMemo(() => {
    const sorted = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured));
    return DOMAINS.map((d) => ({
      ...d,
      items: sorted.filter((p) => p.domain === d.id),
    })).filter((d) => d.items.length > 0);
  }, []);

  const groups = active === "all" ? byDomain : byDomain.filter((d) => d.id === active);
  const liveCount = projects.filter((p) => p.live).length;

  return (
    <section id="projects" className="section-pad relative overflow-hidden">
      <div className="aurora" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Featured Work"
          index="01"
          title="Infrastructure, products, and the pipelines between"
          description={`${projects.length} builds across ${byDomain.length} domains — ${liveCount} of them live right now. Click any card for the full case study.`}
        />

        {/* Domain filters */}
        <div className="mb-14 flex flex-wrap justify-center gap-2">
          {[{ id: "all" as const, label: "All Work", count: projects.length }, ...byDomain.map((d) => ({ id: d.id, label: d.label, count: d.items.length }))].map(
            (chip) => {
              const isActive = active === chip.id;
              return (
                <button
                  key={chip.id}
                  onClick={() => setActive(chip.id)}
                  aria-pressed={isActive}
                  className={`relative rounded-full border border-[var(--rule)] px-4 py-2 text-sm transition-colors ${
                    isActive ? "text-white" : "text-[var(--muted)] hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-domain-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--primary)]"
                    />
                  )}
                  {chip.label}
                  <span className={`ml-1.5 text-[11px] ${isActive ? "text-white/70" : "text-[var(--muted)]"}`}>
                    {chip.count}
                  </span>
                </button>
              );
            }
          )}
        </div>

        <div className="flex flex-col gap-16">
          <AnimatePresence mode="popLayout">
            {groups.map((group) => (
              <motion.div
                key={group.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <DomainHeader
                  label={group.label}
                  description={group.description}
                  count={group.items.length}
                />
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((project, i) => (
                    <ProjectCard key={project.slug} project={project} index={i} />
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <p className="mt-16 text-center text-sm text-[var(--muted)]">
          More experiments and source code on{" "}
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--primary-soft)] underline-offset-4 hover:underline"
          >
            GitHub
          </a>
          .
        </p>
      </div>
    </section>
  );
}
