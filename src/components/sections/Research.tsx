import { FlaskConical } from "lucide-react";
import { research, researchInterests } from "@/data/research";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Research() {
  return (
    <section id="research" className="relative scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-5xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Research"
            title="Research & Exploration"
            description="Directions I'm actively exploring. Formal entries land here as topics mature into real work — nothing is published before it exists."
          />
        </Reveal>

        <Reveal className="mt-14 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-8 shadow-card">
<span className="grid h-11 w-11 place-items-center rounded-lg border border-line bg-elevated">
  <FlaskConical className="h-5 w-5 text-indigo-accent" strokeWidth={1.5} />
</span>
            <h3 className="font-display text-[20px] font-medium tracking-[-0.01em] text-foreground">
              Research interests
            </h3>
            <p className="text-[14px] leading-relaxed text-muted">
              The fields I read, prototype and build toward. These shape how I
              choose problems and projects.
            </p>
          </div>

          <div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {researchInterests.map((interest) => (
                <li
                  key={interest}
                  className="group rounded-xl border border-line bg-surface/60 px-5 py-5 transition-all duration-300 hover:border-accent/40 hover:bg-surface"
                >
                  <span className="font-mono text-[11px] tracking-[0.2em] text-subtle">
                    INT
                  </span>
                  <p className="mt-2 font-display text-[16px] font-medium italic tracking-[-0.01em] text-foreground group-hover:text-rust">
                    {interest}
                  </p>
                </li>
              ))}
            </ul>

            {research.length > 0 && (
              <ul className="mt-8 divide-y divide-line border-t border-line">
                {research.map((entry) => (
                  <li key={entry.title} className="flex flex-col gap-2 py-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-[19px] font-medium text-foreground">
                        {entry.title}
                      </h3>
<span className="rounded-full border border-accent/30 bg-accent-tint px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-rust">
  {entry.status}
</span>
                    </div>
                    <p className="text-[14.5px] leading-relaxed text-muted">
                      {entry.description}
                    </p>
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