import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const reasons: Array<{ label: string; title: string; body: string }> = [
  {
    label: "01 / Ships",
    title: "I finish and ship",
    body: "MealMate is live on GitHub Pages, and this portfolio is deployed on Vercel. Both are real, working products you can open right now.",
  },
  {
    label: "02 / Modern stack",
    title: "Current, typed tooling",
    body: "Next.js 16, React 19 and TypeScript, with Zod-validated server routes. Clean components that hold up in a real codebase.",
  },
  {
    label: "03 / Consistent",
    title: "CGPA 3.76 / 4.00",
    body: "Strong academic record in Computer Science & Engineering at AIUB, alongside volunteering with the AIUB Computer Club.",
  },
  {
    label: "04 / Growing",
    title: "Moving into backend",
    body: "Learning Node.js, REST API design and PostgreSQL so I can own a feature from the database to the browser.",
  },
];

export function WhyHire() {
  return (
    <section id="why" className="relative scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-5xl px-5 py-20 md:px-8 md:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Why hire me"
            title="What I bring to your team"
            description="Four quick reasons, all backed by work you can check."
          />
        </Reveal>

        <Reveal className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <article
              key={reason.label}
              className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-card"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-rust">
                {reason.label}
              </p>
              <h3 className="mt-4 font-display text-[19px] font-medium leading-snug text-foreground">
                {reason.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">
                {reason.body}
              </p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
