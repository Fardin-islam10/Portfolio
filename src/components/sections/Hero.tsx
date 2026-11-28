"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { TechIcon } from "@/components/ui/TechIcon";
import { HeroScene } from "@/components/3d/HeroScene";
import { PaperCardFan } from "@/components/3d/SceneFallback";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const nameParts = profile.name.split(" ");
const firstNamePart = nameParts.slice(0, -2).join(" ");
const middleName = nameParts.at(-2);
const lastName = nameParts.at(-1);

export function Hero({
  hasPhoto,
  hasResume,
}: {
  hasPhoto: boolean;
  hasResume: boolean;
}) {
  return (
    <section
      id="home"
      className="relative mx-auto grid min-h-dvh w-full max-w-5xl items-center gap-16 px-5 pb-24 pt-32 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-wash" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-30 bg-grid-fade"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative"
      >
        <motion.p
          variants={item}
          className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
          </span>
          <span className="text-foreground">Open to internships &amp; junior roles</span>
          <span aria-hidden="true" className="hidden text-subtle sm:inline">/</span>
          <span className="hidden sm:inline">{profile.heroLabel}</span>
        </motion.p>

        <motion.h1
          variants={item}
          aria-label={profile.name}
          className="font-display text-[clamp(2.7rem,7vw,4.9rem)] font-medium leading-[1.05] tracking-[-0.01em] text-foreground"
        >
          {firstNamePart} <em className="font-medium italic text-accent">{middleName}</em>{" "}
          {lastName}
          <span className="text-accent">.</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-5 font-display text-[clamp(1.25rem,3vw,1.6rem)] font-medium tracking-[-0.01em] text-foreground"
        >
          {profile.title}
        </motion.p>

        <motion.p variants={item} className="mt-2 text-[15px] text-muted">
          {profile.tagline}
        </motion.p>

        <motion.p
          variants={item}
          className="mt-6 max-w-lg text-[17px] leading-relaxed text-muted"
        >
          {profile.summary}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-9 flex flex-wrap items-center gap-5"
        >
          <Button href="#projects" size="md">
            View My Work
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </Button>
          {hasResume ? (
            <Button href={profile.resumePath} download variant="outline" size="md">
              <Download className="h-4 w-4" strokeWidth={1.75} />
              Download CV
            </Button>
          ) : (
            <span
              title="CV coming soon"
              className="inline-flex h-11 cursor-not-allowed items-center gap-2 rounded-full border border-border px-6 text-sm text-subtle"
            >
              <Download className="h-4 w-4" strokeWidth={1.75} />
              CV coming soon
            </span>
          )}
          <Button href="#contact" variant="ghost" size="md">
            Let&apos;s Connect
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </Button>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3"
        >
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-2 text-[13.5px] text-muted transition-colors hover:text-rust"
          >
            <TechIcon name="github" className="h-4 w-4" />
            @{profile.githubHandle}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-2 text-[13.5px] text-muted transition-colors hover:text-rust"
          >
            <TechIcon name="linkedin" className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-3 text-[13.5px] text-muted transition-colors hover:text-rust"
          >
            <ArrowUpRight
              className="h-3.5 w-3.5 opacity-50 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
            {profile.email}
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        variants={item}
        className="relative mx-auto w-full max-w-[460px] pb-10"
      >
        <div
          aria-hidden="true"
          className="absolute -inset-12 hidden lg:block"
        >
          <HeroScene />
        </div>
        <div className="relative">
          <PaperCardFan hasPhoto={hasPhoto} />
        </div>
      </motion.div>
    </section>
  );
}