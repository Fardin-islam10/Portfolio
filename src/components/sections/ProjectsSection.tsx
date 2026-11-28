import { projects } from "@/data/projects";
import { ProjectsGrid } from "@/components/sections/Projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-20">
      <div className="mx-auto max-w-5xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Selected Work"
            description="Frontend builds and early backend work — documented with source and live links as they ship."
          />
        </Reveal>

        <Reveal delay={0.06} className="mt-14">
          <ProjectsGrid projects={projects} />
        </Reveal>
      </div>
    </section>
  );
}