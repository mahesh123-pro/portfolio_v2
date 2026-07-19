// Client-side fetchers for the public GitHub API with graceful fallbacks.

import { siteConfig } from "./config";

export type GitHubStats = {
  followers: number;
  publicRepos: number;
  totalStars: number;
  topLanguages: { name: string; count: number }[];
  pinnedRepos: {
    name: string;
    description: string | null;
    stars: number;
    language: string | null;
    url: string;
  }[];
  live: boolean; // false when using fallback data
};

const FALLBACK: GitHubStats = {
  followers: 12,
  publicRepos: 24,
  totalStars: 30,
  topLanguages: [
    { name: "TypeScript", count: 8 },
    { name: "JavaScript", count: 7 },
    { name: "Python", count: 3 },
    { name: "HTML", count: 3 },
  ],
  pinnedRepos: [],
  live: false,
};

export async function fetchGitHubStats(): Promise<GitHubStats> {
  const user = siteConfig.githubUsername;
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${user}`),
      fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`),
    ]);
    if (!userRes.ok || !reposRes.ok) return FALLBACK;

    const userData = await userRes.json();
    const repos: {
      name: string;
      description: string | null;
      stargazers_count: number;
      language: string | null;
      html_url: string;
      fork: boolean;
    }[] = await reposRes.json();

    const own = repos.filter((r) => !r.fork);
    const totalStars = own.reduce((sum, r) => sum + r.stargazers_count, 0);

    const langCounts = new Map<string, number>();
    for (const r of own) {
      if (r.language) langCounts.set(r.language, (langCounts.get(r.language) ?? 0) + 1);
    }
    const topLanguages = [...langCounts.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    const pinnedRepos = [...own]
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 4)
      .map((r) => ({
        name: r.name,
        description: r.description,
        stars: r.stargazers_count,
        language: r.language,
        url: r.html_url,
      }));

    return {
      followers: userData.followers ?? 0,
      publicRepos: userData.public_repos ?? own.length,
      totalStars,
      topLanguages,
      pinnedRepos,
      live: true,
    };
  } catch {
    return FALLBACK;
  }
}
