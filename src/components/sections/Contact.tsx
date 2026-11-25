import { ArrowUpRight, Download, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/ui/ContactForm";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Reveal } from "@/components/ui/Reveal";
import { TechIcon } from "@/components/ui/TechIcon";
import { hasResume } from "@/lib/files";

export function Contact() {
  const resumeAvailable = hasResume();

  return (
    <section id="contact" className="relative scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-5xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something meaningful."
            description="I'm open to internship and junior-level opportunities, software development, collaborations, freelance work and research. Tell me about your project — I usually reply within a day."
            align="center"
          />
        </Reveal>

        <Reveal className="mt-14">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-warm px-6 py-14 text-center shadow-lift md:px-14 md:py-16">
            <div aria-hidden="true" className="absolute inset-0 bg-noise opacity-[0.06]" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[rgba(244,217,138,0.28)] blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-[rgba(91,99,211,0.16)] blur-3xl"
            />

            <div className="relative">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-background/75">
                let&apos;s talk
              </p>
              <h3 className="mx-auto mt-3 max-w-xl font-display text-[clamp(1.8rem,4vw,2.6rem)] font-medium italic leading-[1.1] tracking-[-0.01em] text-background">
                Have a project in mind?
              </h3>
              <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-background/85">
                I&apos;m open to internships, collaborations and interesting
                problems — email is the fastest way to reach me.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-background px-7 text-[15px] font-medium text-rust transition-transform duration-200 hover:scale-[1.03]"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.75} />
                  {profile.email}
                </a>
                {resumeAvailable ? (
                  <a
                    href={profile.resumePath}
                    download
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-background/45 px-7 text-[15px] font-medium text-background transition-colors duration-200 hover:border-background/75 hover:bg-background/10"
                  >
                    <Download className="h-4 w-4" strokeWidth={1.75} />
                    Download CV
                  </a>
                ) : (
                  <span
                    title="CV coming soon"
                    className="inline-flex h-12 cursor-not-allowed items-center gap-2 rounded-full border border-background/35 px-7 text-[15px] font-medium text-background/60"
                  >
                    <Download className="h-4 w-4" strokeWidth={1.75} />
                    CV coming soon
                  </span>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-16 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-subtle">
              / Direct lines
            </p>
            <ul className="mt-6 space-y-4">
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2.5 text-[15px] text-foreground transition-colors hover:text-rust"
                >
                  <TechIcon name="linkedin" className="h-4 w-4" />
                  LinkedIn
                  <ArrowUpRight
                    className="h-4 w-4 text-subtle transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </a>
              </li>
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2.5 text-[15px] text-foreground transition-colors hover:text-rust"
                >
                  <TechIcon name="github" className="h-4 w-4" />
                  @{profile.githubHandle}
                  <ArrowUpRight
                    className="h-4 w-4 text-subtle transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </a>
              </li>
              <li>
                <CopyEmail />
              </li>
            </ul>

            <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.24em] text-subtle">
              / Availability
            </p>
            <p className="mt-4 max-w-xs leading-relaxed text-muted">
              Currently focused on finishing my CSE degree and shipping
              aggressively — open to internships, freelance and cool ideas.
            </p>
          </div>

          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}