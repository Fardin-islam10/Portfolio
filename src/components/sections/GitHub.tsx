import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TechIcon } from "@/components/ui/TechIcon";
import { getGitHubProfile } from "@/lib/github";

export async function GitHub() {
  const stats = await getGitHubProfile(profile.githubHandle);

  return (
    <section id="github" className="relative scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-5xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Open source"
            title="Most of my work is in the open."
            description="Every project I build lands on GitHub — live data, no invented contribution numbers."
          />
        </Reveal>

        <Reveal className="mt-14">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-8 shadow-card md:p-12">
            <div className="absolute inset-0 bg-grid opacity-40" />
            <div
              aria-hidden="true"
              className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,var(--color-accent-tint),transparent_70%)]"
            />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-md">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-elevated text-rust">
                  <TechIcon name="github" className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-display text-[26px] font-medium tracking-[-0.01em] text-foreground">
                  Explore my code
                </h3>
                <p className="mt-3 leading-relaxed text-muted">
                  Live from GitHub as{" "}
                  <span className="font-medium text-foreground">
                    @{profile.githubHandle}
                  </span>
                  {stats
                    ? ` — ${stats.publicRepos} public repos, most recently active below.`
                    : " — the API is unavailable right now, but the code is always there."}
                </p>
              </div>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-foreground px-7 text-[15px] font-medium text-background transition-all duration-200 hover:bg-foreground/85 hover:shadow-lift"
              >
                Visit GitHub
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </a>
            </div>

            {stats && stats.repos.length > 0 && (
              <ul className="relative mt-10 grid gap-3 md:grid-cols-2">
                {stats.repos.map((repo) => (
                  <li key={repo.name}>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group block rounded-xl border border-line bg-background/40 p-5 transition-all duration-200 hover:border-accent/60 hover:bg-background/70"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="flex min-w-0 items-center gap-2 font-display text-[15px] font-medium text-foreground">
                          <span className="truncate">{repo.name}</span>
                          {repo.stars > 0 && (
<span className="rounded-full border border-accent/30 bg-accent-tint px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-rust">
  ★ {repo.stars}
</span>
                          )}
                        </p>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-subtle transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                          strokeWidth={1.75}
                        />
                      </div>
                      {repo.description && (
                        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted">
                          {repo.description}
                        </p>
                      )}
                      {repo.language && (
                        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                          {repo.language}
                        </p>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}