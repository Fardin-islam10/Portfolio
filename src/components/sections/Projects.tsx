import { ArrowUpRight, ArrowRight, ExternalLink, FolderGit2 } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { Chip } from "@/components/ui/Chip";
import { TechIcon } from "@/components/ui/TechIcon";

function CaseStudyLink({ project }: { project: Project }) {
  if (!project.caseStudy || !project.slug) return null;
  return (
    <a
      href={`/projects/${project.slug}`}
      className="group/link inline-flex items-center gap-1.5 text-[14px] text-muted transition-colors hover:text-rust"
    >
      Case study
      <ArrowUpRight
        className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
        strokeWidth={1.75}
      />
    </a>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="group">
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-surface shadow-card transition-all duration-300 group-hover:border-line-strong">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-surface">
            <div className="absolute inset-0 bg-grid" />
            <FolderGit2
              className="h-12 w-12 text-line-strong transition-colors duration-300 group-hover:text-subtle"
              strokeWidth={1}
            />
          </div>
        )}

        <span className="absolute left-4 top-4 font-mono text-[11px] uppercase tracking-[0.24em] text-subtle">
          {String(index + 1).padStart(2, "0")}
        </span>

        {project.liveUrl && (
          <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full border border-line bg-background/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Live
          </span>
        )}
      </div>

      {project.screenshots && project.screenshots.length > 1 && (
        <ul className="mt-4 grid grid-cols-2 gap-4">
          {project.screenshots.map((shot) => (
            <li
              key={shot.src}
              className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-surface"
            >
              <a href={shot.src} target="_blank" rel="noreferrer noopener">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
              </a>
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-col gap-3 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-[22px] font-medium tracking-[-0.01em] text-foreground">
            {project.title}
          </h3>
        </div>

        <p className="leading-relaxed text-muted">{project.description}</p>

        {project.technologies.length > 0 && (
          <ul className="flex flex-wrap gap-x-2 gap-y-1.5">
            {project.technologies.map((tech) => (
              <li key={tech}>
                <Chip>{tech}</Chip>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2.5">
{project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="group/link inline-flex items-center gap-1.5 text-[14px] font-medium text-foreground transition-colors hover:text-rust"
            >
              Live
              <ExternalLink
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                strokeWidth={1.75}
              />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="group/link inline-flex items-center gap-1.5 text-[14px] text-muted transition-colors hover:text-rust"
            >
              <TechIcon name="github" className="h-4 w-4" />
              Source
            </a>
          )}
          <CaseStudyLink project={project} />
        </div>
      </div>
    </article>
  );
}

export function ProjectsEmptyState() {
  return (
    <div className="relative flex min-h-[320px] flex-col items-start justify-between overflow-hidden rounded-2xl border border-dashed border-line-strong bg-surface/40 p-8 md:p-12">
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-line" />

      <p className="relative font-mono text-[11px] uppercase tracking-[0.26em] text-subtle">
        00 / selected work
      </p>

      <div className="relative max-w-md">
        <h3 className="font-display text-[24px] font-medium tracking-[-0.01em] text-foreground">
          Selected projects ship here.
        </h3>
        <p className="mt-3 leading-relaxed text-muted">
          In progress — the frontend work I&apos;m building, and the backend
          pieces behind it, will be documented here with source and live links.
          Until then, all active code lives on GitHub.
        </p>
      </div>

      <a
        href={profile.github}
        target="_blank"
        rel="noreferrer noopener"
        className="group relative inline-flex items-center gap-2 text-[14.5px] font-medium text-foreground transition-colors hover:text-rust"
      >
        Explore my GitHub
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
          strokeWidth={1.75}
        />
      </a>
    </div>
  );
}

export function ProjectsGrid({
  projects,
  className,
}: {
  projects: Project[];
  className?: string;
}) {
  if (projects.length === 0) {
    return <ProjectsEmptyState />;
  }
  return (
    <div
      className={cn(
        "grid gap-x-10 gap-y-16 md:grid-cols-2",
        projects.length === 1 && "md:grid-cols-1",
        className
      )}
    >
      {projects.map((project, i) => (
        <ProjectCard key={project.title} project={project} index={i} />
      ))}
    </div>
  );
}