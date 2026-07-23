"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import { Star, Users, FolderGit2, ExternalLink } from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Counter from "@/components/ui/Counter";
import { fetchGitHubStats, type GitHubStats as Stats } from "@/lib/github";
import { siteConfig } from "@/lib/config";

export default function GitHubStats() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetchGitHubStats().then(setStats);
  }, []);

  const cards = [
    { label: "Public Repos", value: stats?.publicRepos ?? 0, icon: FolderGit2 },
    { label: "Total Stars", value: stats?.totalStars ?? 0, icon: Star },
    { label: "Followers", value: stats?.followers ?? 0, icon: Users },
  ];

  return (
    <section id="github" className="section-pad relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="GitHub"
          index="11"
          title="Live from my keyboard"
          description={`Real-time activity from github.com/${siteConfig.githubUsername}${
            stats && !stats.live ? " (cached snapshot — API rate limited)" : ""
          }`}
        />

        <div className="grid gap-5 sm:grid-cols-3">
          {cards.map((c, i) => (
            <GlassCard key={c.label} delay={i * 0.08} className="p-6 text-center">
              <c.icon className="mx-auto mb-3 text-[var(--cyan)]" size={22} aria-hidden />
              <p className="font-display text-3xl font-bold text-gradient">
                <Counter value={c.value} />
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">{c.label}</p>
            </GlassCard>
          ))}
        </div>

        {/* Contribution graph */}
        <GlassCard className="mt-6 overflow-x-auto p-6" hover={false}>
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
            Contribution Graph
          </p>
          <img
            src={`https://ghchart.rshah.org/7C3AED/${siteConfig.githubUsername}`}
            alt={`GitHub contribution graph for ${siteConfig.githubUsername}`}
            className="min-w-[640px] w-full"
            loading="lazy"
          />
        </GlassCard>

        <div className="mt-6 grid gap-5 lg:grid-cols-[2fr_1fr]">
          {/* Top repos */}
          <GlassCard className="p-6" hover={false}>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
              Top Repositories
            </p>
            {stats === null ? (
              <p className="text-sm text-[var(--muted)]">Loading repositories…</p>
            ) : stats.pinnedRepos.length === 0 ? (
              <p className="text-sm text-[var(--muted)]">
                Visit my GitHub profile to explore all repositories.
              </p>
            ) : (
              <ul className="space-y-3">
                {stats.pinnedRepos.map((repo) => (
                  <li key={repo.name}>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 rounded-xl border border-[var(--glass-border)] p-4 transition-colors hover:border-[var(--primary-soft)]"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium group-hover:text-[var(--cyan)]">
                          {repo.name}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-[var(--muted)]">
                          {repo.description ?? "No description"}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-3 text-xs text-[var(--muted)]">
                        {repo.language && <span>{repo.language}</span>}
                        <span className="flex items-center gap-1">
                          <Star size={12} /> {repo.stars}
                        </span>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </GlassCard>

          {/* Languages */}
          <GlassCard className="p-6" hover={false}>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
              Top Languages
            </p>
            {stats === null ? (
              <p className="text-sm text-[var(--muted)]">Loading…</p>
            ) : (
              <ul className="space-y-3">
                {stats.topLanguages.map((lang) => {
                  const max = stats.topLanguages[0]?.count ?? 1;
                  return (
                    <li key={lang.name}>
                      <div className="mb-1 flex justify-between text-xs">
                        <span>{lang.name}</span>
                        <span className="text-[var(--muted)]">{lang.count} repos</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[var(--glass)]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--cyan)]"
                          style={{ width: `${(lang.count / max) * 100}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm text-[var(--cyan)] hover:underline"
            >
              <Github size={15} /> View full profile <ExternalLink size={12} />
            </a>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
