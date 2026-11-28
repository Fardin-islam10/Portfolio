import { alsoComfortable, skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { TechIcon } from "@/components/ui/TechIcon";

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-5xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Skills"
            title="Tools I Build With"
            description="Frontend is where I work every day; backend is where I'm growing next. No inflated percentages, just the tools behind the work."
          />
        </Reveal>

        <RevealGroup className="mt-14 grid items-start gap-6 md:grid-cols-3" stagger={0.05}>
          {skillGroups.map((group) => (
            <RevealItem key={group.category}>
              <article className="flex flex-col rounded-2xl border border-line bg-surface p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lift">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-[20px] font-medium italic tracking-[-0.01em] text-foreground">
                    {group.label}
                  </h3>
                  <span className="font-mono text-[12px] tracking-[0.2em] text-rust">
                    {group.index}
                  </span>
                </div>

                <ul className="mt-6 flex flex-col gap-5">
                  {group.skills.map((skill) => (
                    <li key={skill.name}>
                      <div className="flex items-start gap-3.5">
                        <span className="mt-0.5 grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-elevated text-rust">
                          <TechIcon name={skill.glyph} className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-[15px] font-medium text-foreground">
                            {skill.name}
                          </p>
                          <p className="mt-1 text-[13px] leading-relaxed text-muted">
                            {skill.note}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal>
          <p className="mt-8 font-mono text-[12px] uppercase tracking-[0.18em] text-muted">
            Also comfortable with: {alsoComfortable.join(" · ")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}