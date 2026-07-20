import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Lightbulb,
  Rocket,
  Clock,
  MousePointerClick,
  Target,
} from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import { getProject, projects } from "@/lib/data/projects";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title: project.title,
      description: project.tagline,
      images: [{ url: project.image }],
    },
  };
}

function Block({
  title,
  children,
  icon: Icon,
}: {
  title: string;
  children: React.ReactNode;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
}) {
  return (
    <div className="glass rounded-2xl p-7">
      <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-[var(--cyan)]">
        {Icon && <Icon size={18} />} {title}
      </h2>
      <div className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{children}</div>
    </div>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <Navbar />
      <main className="relative mx-auto max-w-4xl px-6 pb-24 pt-28">
        <div className="aurora" />
        <div className="relative">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--cyan)]"
          >
            <ArrowLeft size={15} /> All projects
          </Link>

          {/* Header */}
          <header className="mt-6">
            <h1 className="font-display text-4xl font-bold sm:text-5xl">
              <span className="text-gradient">{project.title}</span>
            </h1>
            <p className="mt-3 text-lg text-[var(--muted)]">{project.tagline}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-3 py-1 text-xs text-[var(--muted)]"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition-colors hover:border-[var(--primary-soft)]"
                >
                  <Github size={15} /> GitHub
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--electric)] px-5 py-2.5 text-sm text-white glow-primary"
                >
                  Live Demo <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </header>

          {/* Hero image */}
          <div className="glass mt-10 overflow-hidden rounded-3xl">
            <Image
              src={project.image}
              alt={`${project.title} main screenshot`}
              width={1200}
              height={700}
              priority
              className="h-auto w-full object-cover"
            />
          </div>

          {/* Case study */}
          <div className="mt-10 grid gap-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Block title="The Problem">{project.problem}</Block>
              <Block title="The Solution">{project.solution}</Block>
            </div>

            <Block title="Key Features" icon={CheckCircle2}>
              <ul className="grid gap-2 sm:grid-cols-2">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[var(--primary-soft)]" />
                    {f}
                  </li>
                ))}
              </ul>
            </Block>

            {(project.howToUse || project.useCases) && (
              <div className="grid gap-6 md:grid-cols-2">
                {project.howToUse && (
                  <Block title="How to Use" icon={MousePointerClick}>
                    <ol className="space-y-2">
                      {project.howToUse.map((step, i) => (
                        <li key={step} className="flex items-start gap-2">
                          <span className="shrink-0 font-semibold text-[var(--primary-soft)]">
                            {i + 1}.
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </Block>
                )}
                {project.useCases && (
                  <Block title="Where to Use It" icon={Target}>
                    <ul className="space-y-2">
                      {project.useCases.map((u) => (
                        <li key={u} className="flex items-start gap-2">
                          <Target size={14} className="mt-0.5 shrink-0 text-[var(--primary-soft)]" />
                          {u}
                        </li>
                      ))}
                    </ul>
                  </Block>
                )}
              </div>
            )}

            <Block title="Architecture">{project.architecture}</Block>

            <div className="grid gap-6 md:grid-cols-2">
              <Block title="Results" icon={Rocket}>
                {project.results}
              </Block>
              <Block title="Timeline" icon={Clock}>
                {project.timeline}
              </Block>
            </div>

            <Block title="Lessons Learned" icon={Lightbulb}>
              <ul className="space-y-2">
                {project.lessons.map((l) => (
                  <li key={l}>· {l}</li>
                ))}
              </ul>
            </Block>

            <Block title="Future Improvements">
              <ul className="space-y-2">
                {project.future.map((f) => (
                  <li key={f}>· {f}</li>
                ))}
              </ul>
            </Block>

            {project.screenshots.length > 1 && (
              <div>
                <h2 className="mb-4 font-display text-lg font-semibold text-[var(--cyan)]">
                  Screenshots
                </h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  {project.screenshots.slice(1).map((s) => (
                    <div key={s} className="glass overflow-hidden rounded-2xl">
                      <Image
                        src={s}
                        alt={`${project.title} screenshot`}
                        width={800}
                        height={500}
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Next project */}
          <NextProject currentSlug={project.slug} />
        </div>
      </main>
      <Footer />
    </>
  );
}

function NextProject({ currentSlug }: { currentSlug: string }) {
  const idx = projects.findIndex((p) => p.slug === currentSlug);
  const next = projects[(idx + 1) % projects.length];
  return (
    <Link
      href={`/projects/${next.slug}`}
      className="glass mt-12 flex items-center justify-between rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-[0_0_40px_-12px_var(--glow-primary)]"
    >
      <div>
        <p className="text-xs uppercase tracking-widest text-[var(--muted)]">Next project</p>
        <p className="mt-1 font-display text-lg font-semibold">{next.title}</p>
      </div>
      <ArrowUpRight className="text-[var(--cyan)]" />
    </Link>
  );
}
