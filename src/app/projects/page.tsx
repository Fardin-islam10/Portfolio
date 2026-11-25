import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectsGrid } from "@/components/sections/Projects";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by S M Fardin Islam — full-stack builds and AI experiments documented with source, live demos and case studies.",
};

export default function ProjectsPage() {
  return (
    <main className="relative">
      <section className="mx-auto max-w-5xl px-5 pb-16 pt-36 md:px-8 md:pt-44">
        <Reveal>
          <p className="font-mono text-[12px] uppercase tracking-[0.26em] text-muted">
            Selected work
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="mt-5 font-display text-[clamp(2.4rem,6vw,4rem)] font-medium leading-[1.05] tracking-[-0.01em] text-foreground">
            Selected work
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-5 max-w-xl leading-relaxed text-muted">
            Full-stack builds and AI experiments — documented with source,
            live links and the thinking behind them. This page grows as the
            work does.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-32 pt-6 md:px-8">
        <Reveal delay={0.08}>
          <ProjectsGrid projects={projects} />
        </Reveal>
      </section>
    </main>
  );
}