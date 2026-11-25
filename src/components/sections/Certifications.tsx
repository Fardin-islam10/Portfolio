import { Award } from "lucide-react";
import { certifications } from "@/data/certifications";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";

export function Certifications() {
  if (certifications.length === 0) {
    return null;
  }

  return (
    <section id="certifications" className="relative scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-5xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Credentials"
            title="Certifications"
            description="Verified credentials, listed as they are earned. Nothing appears here before it exists."
          />
        </Reveal>

        <Reveal className="mt-14 grid gap-6 md:grid-cols-2">
          {certifications.map((cert) => (
            <article
              key={cert.title}
              className="flex h-full flex-col rounded-2xl border border-line bg-surface p-7 shadow-card"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-[19px] font-medium text-foreground">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-muted">{cert.organization}</p>
                </div>
                <Award className="h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {cert.date && <Chip tone="subtle">{cert.date}</Chip>}
                {cert.credentialId && <Chip tone="subtle">{cert.credentialId}</Chip>}
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-[13px] font-medium text-rust underline-offset-4 hover:underline"
                  >
                    View credential ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}