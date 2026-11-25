import { learningCategories } from "@/data/learning";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";

export function Learning() {
  return (
    <section id="learning" className="relative scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-5xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Learning"
            title="Currently Learning"
            description="An evolving engineering roadmap — subjects in active study. Real direction, no invented courses, certificates or completion percentages."
          />
        </Reveal>

        <Reveal className="mt-14">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-sun/70 bg-sun px-6 py-5 text-sun-ink">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun-ink/50 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sun-ink" />
            </span>
            <p className="font-display text-[18px] font-medium tracking-[-0.01em]">
              Right now: Full-Stack Development, AI &amp; Machine Learning.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-12">
          <ol className="relative">
            <span
              aria-hidden="true"
              className="absolute bottom-2 left-[19px] top-2 w-[3px] rounded-full bg-gradient-journey md:left-[23px]"
            />
            {learningCategories.map((category) => (
              <li key={category.label} className="relative">
                <div className="flex gap-6 pb-10 last:pb-0 md:gap-10">
                  <span
                    aria-hidden="true"
                    className="relative z-10 mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-live/60 bg-surface shadow-[0_0_0_4px_var(--color-background)]"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-live" />
                  </span>

                  <article className="flex-1 rounded-2xl border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:border-accent/60 md:p-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-[20px] font-medium italic tracking-[-0.01em] text-foreground">
                        {category.label}
                      </h3>
                      <span className="font-mono text-[11px] tracking-[0.2em] text-rust">
                        {category.index}
                      </span>
                    </div>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {category.topics.map((topic) => (
                        <li key={topic}>
                          <Chip>{topic}</Chip>
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}