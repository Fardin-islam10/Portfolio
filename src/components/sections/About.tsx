import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";

const facts: Array<{ label: string; value: string }> = [
  { label: "University", value: "AIUB" },
  { label: "Program", value: "Computer Science & Engineering" },
  { label: "Graduating", value: "2027" },
  { label: "Focus", value: "Frontend → Backend" },
  { label: "Based in", value: profile.basedIn },
];

const barcode = [2, 1, 3, 1, 2, 1, 2, 3, 1, 2, 1, 2, 3, 1];

export function About() {
  return (
    <section id="about" className="relative scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-5xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="Frontend engineer. Growing into backend."
            description="A short view of where I am today and where I'm heading."
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <Reveal>
            <div className="flex flex-col gap-6">
              <p className="font-display text-[clamp(1.35rem,2.6vw,1.75rem)] font-medium leading-[1.4] tracking-[-0.01em] text-foreground">
                I&apos;m a{" "}
                <span className="italic text-accent">
                  Computer Science &amp; Engineering student
                </span>{" "}
                at AIUB and a frontend engineer. I build fast, accessible
                interfaces with React and Next.js, and I&apos;m now learning the
                backend side: Node.js, APIs and databases.
              </p>
              <p className="leading-relaxed text-muted">
                My focus today is frontend craft: typed components, responsive
                layouts, performance and accessibility that hold up in real
                use. Next, I&apos;m working through a backend roadmap so I can
                build the APIs and data layers behind my interfaces too, and
                own a feature from the database to the browser.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="rounded-2xl border border-line bg-surface p-8 shadow-card">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-rust">
                  At a glance
                </p>
                <div aria-hidden="true" className="flex h-6 items-stretch gap-[2px]">
                  {barcode.map((h, i) => (
                    <span
                      key={i}
                      className="w-[2px] self-center bg-foreground/40"
                      style={{ height: `${h * 5}px` }}
                    />
                  ))}
                </div>
              </div>

              <dl className="mt-7 flex flex-col gap-4">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex items-baseline gap-2.5">
                    <dt className="shrink-0 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted">
                      {fact.label}
                    </dt>
                    <span
                      aria-hidden="true"
                      className="flex-1 border-b border-dotted border-line-strong"
                    />
                    <dd className="shrink-0 text-right font-medium text-foreground">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 border-t border-line pt-6">
                <ul className="flex flex-wrap gap-2">
                  <li>
                    <Chip tone="neutral">Frontend Engineering</Chip>
                  </li>
                  <li>
                    <Chip tone="neutral">React &amp; Next.js</Chip>
                  </li>
                  <li>
                    <Chip tone="neutral">Accessibility</Chip>
                  </li>
                  <li>
                    <Chip tone="accent">Backend (learning)</Chip>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}