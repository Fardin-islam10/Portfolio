import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { Chip } from "@/components/ui/Chip";
import { TechIcon } from "@/components/ui/TechIcon";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects
    .filter((p) => p.caseStudy)
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug && p.caseStudy);
  if (!project) return {};
  return {
    title: `${project.title} — Case Study`,
    description: project.description,
  };
}

const sections: Array<{
  key: keyof ReturnType<typeof pickStudy>;
  title: string;
  kind: "text" | "list";
}> = [
  { key: "problem", title: "The problem", kind: "text" },
  { key: "goal", title: "The goal", kind: "text" },
  { key: "solution", title: "The solution", kind: "text" },
  { key: "architecture", title: "Architecture", kind: "text" },
  { key: "development", title: "Development process", kind: "list" },
  { key: "challenges", title: "Challenges", kind: "list" },
  { key: "results", title: "Results", kind: "list" },
  { key: "lessons", title: "Lessons learned", kind: "list" },
];

function pickStudy(p: NonNullable<(typeof projects)[number]["caseStudy"]>) {
  return p;
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug && p.caseStudy);
  const study = project?.caseStudy;
  if (!project || !study) notFound();

  const content = pickStudy(study);
  const studyTech = study.technologies;

  return (
    <main className="relative">
      <div className="mx-auto max-w-3xl px-5 pb-24 pt-36 md:px-8 md:pt-44">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-rust">
          Case study
        </p>
        <h1 className="mt-4 font-display text-[clamp(2.4rem,6vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.01em] text-foreground">
          {project.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {project.technologies.map((tech) => (
            <Chip key={tech}>{tech}</Chip>
          ))}
          {studyTech?.map((tech) => (
            <Chip key={tech}>{tech}</Chip>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-foreground transition-colors hover:text-rust"
            >
              Live demo
              <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-1.5 text-[14.5px] text-muted transition-colors hover:text-rust"
            >
              <TechIcon name="github" className="h-4 w-4" />
              Source code
            </a>
          )}
          <a
            href={`mailto:${profile.email}?subject=About ${project.title}`}
            className="group inline-flex items-center gap-1.5 text-[14.5px] text-muted transition-colors hover:text-rust"
          >
            Ask me about this project
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </a>
        </div>

        <div className="mt-14 flex flex-col gap-12 border-t border-line pt-12">
          {sections.map(({ key, title, kind }) => {
            const value = content[key];
            const hasValue = Array.isArray(value) ? value.length > 0 : Boolean(value);
            if (!hasValue) return null;
            return (
              <section key={key}>
                <h2 className="font-display text-[1.25rem] font-medium italic tracking-[-0.01em] text-foreground">
                  {title}
                </h2>
                {kind === "text" ? (
                  <p className="mt-4 leading-relaxed text-muted">{String(value)}</p>
                ) : (
                  <ul className="mt-4 flex flex-col gap-3">
                    {(value as string[]).map((line) => (
                      <li key={line} className="flex gap-3 leading-relaxed text-muted">
                        <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {line}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}