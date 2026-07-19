"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import { featuredProjects } from "@/lib/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="section-pad relative">
      <div className="aurora" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Products, not just projects"
          description="Real applications shipped for real users — click any card for the full case study."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {featuredProjects.map((project, i) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
              className="group"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="glass block overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_60px_-14px_var(--glow-primary)]"
              >
                <div className="relative h-56 overflow-hidden sm:h-64">
                  <Image
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    fill
                    sizes="(min-width: 768px) 45vw, 92vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent" />
                  <span
                    className="absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white"
                    style={{ background: `${project.accent}cc` }}
                  >
                    Case Study
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-semibold transition-colors group-hover:text-[var(--primary-soft)]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--muted)]">{project.tagline}</p>
                    </div>
                    <ArrowUpRight
                      className="mt-1 shrink-0 text-[var(--muted)] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--cyan)]"
                      size={20}
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[var(--glass-border)] px-2.5 py-1 text-[11px] text-[var(--muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs text-[var(--muted)] transition-colors hover:text-[var(--cyan)]"
                >
                  <Github size={13} /> Source on GitHub
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
