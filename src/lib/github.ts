import "server-only";
import { cache } from "react";

export type GitHubRepo = {
  name: string;
  description: string | null;
  language: string | null;
  url: string;
  stars: number;
};

export type GitHubStats = {
  publicRepos: number;
  repos: GitHubRepo[];
};

const headers: Record<string, string> = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
};

if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

export const getGitHubProfile = cache(async (username: string) => {
  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${username}`, {
      headers,
      next: { revalidate: 3600 },
    }),
    fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`,
      { headers, next: { revalidate: 3600 } }
    ),
  ]);

  if (!userRes.ok || !reposRes.ok) {
    return null;
  }

  const user = (await userRes.json()) as { public_repos?: number };
  const repos = (await reposRes.json()) as Array<{
    name: string;
    description: string | null;
    language: string | null;
    html_url: string;
    stargazers_count: number;
    fork: boolean;
  }>;

  const own = repos.filter((r) => !r.fork);

  return {
    publicRepos: user.public_repos ?? 0,
    repos: own.slice(0, 4).map((r) => ({
      name: r.name,
      description: r.description,
      language: r.language,
      url: r.html_url,
      stars: r.stargazers_count,
    })),
  } satisfies GitHubStats;
});