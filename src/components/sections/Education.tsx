import { GraduationCap, Sun } from "lucide-react";
import { educationItems } from "@/data/education";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";

function ReceiptRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-2.5">
      <span className="shrink-0 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="flex-1 border-b border-dotted border-line-strong"
      />
      <span className="shrink-0 text-right font-medium text-foreground">{value}</span>
    </div>
  );
}

export function Education() {
  return (
    <section id="education" className="relative scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-5xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Education"
            title="Academic foundation"
            description="From school science to a CSE degree — the formal study behind the work I build in public."
          />
        </Reveal>

        <Reveal className="mt-14">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-8 shadow-card md:p-10">
            <div
              aria-hidden="true"
              className="absolute right-0 top-0 h-44 w-44 translate-x-1/3 -translate-y-1/3 rounded-full bg-[var(--accent-tint)]"
            />
            <div className="relative">
              {educationItems.map((item, i) => (
                <div
                  key={item.institution}
                  className={i > 0 ? "mt-10 border-t border-line pt-10" : undefined}
                >
                  <div className="flex flex-col-reverse gap-6 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-elevated text-rust">
                        <GraduationCap className="h-5 w-5" strokeWidth={1.5} />
                      </span>
                      <div>
                        <h3 className="font-display text-[clamp(1.3rem,3vw,1.7rem)] font-medium tracking-[-0.01em] text-foreground">
                          {item.institution}
                        </h3>
                        <p className="mt-1 text-[15px] text-muted">{item.degree}</p>
                      </div>
                    </div>
                    <span className="inline-flex w-fit items-center gap-2 rounded-full border border-sun/60 bg-sun px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-sun-ink">
                      <Sun className="h-3.5 w-3.5" strokeWidth={1.5} />
                      {item.period}
                    </span>
                  </div>

                  {item.rows && item.rows.length > 0 && (
                    <dl className="mt-8 flex flex-col gap-4">
                      {item.rows.map((row) => (
                        <ReceiptRow key={row.label} label={row.label} value={row.value} />
                      ))}
                    </dl>
                  )}

                  {item.detail && (
                    <p className="mt-7 text-[14.5px] leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  )}

                  {item.extras && item.extras.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {item.extras.map((extra) => (
                        <li key={extra}>
                          <Chip>{extra}</Chip>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}