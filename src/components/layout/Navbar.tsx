"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Menu, Sun, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks } from "@/data/navigation";
import { profile } from "@/data/profile";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

function Brand() {
  return (
    <a href="#home" className="group flex items-center gap-2.5" aria-label="Back to top">
      <span className="grid h-8 w-8 place-items-center rounded-full border border-terra bg-surface text-terra transition-colors duration-200 group-hover:bg-terra group-hover:text-background">
        <Sun className="h-[15px] w-[15px]" strokeWidth={1.75} />
      </span>
      <span className="font-display text-[17px] font-medium italic tracking-[-0.01em] text-foreground">
        {profile.shortName}
      </span>
      <span className="hidden font-display text-[17px] font-normal italic tracking-[-0.01em] text-muted sm:inline">
        Islam
      </span>
    </a>
  );
}

export function Navbar({ hasResume }: { hasResume: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((el): el is Element => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      const firstLink = document.querySelector<HTMLAnchorElement>("#mobile-menu a");
      firstLink?.focus();
    }
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-line bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 md:px-8"
      >
        <Brand />

        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.href ? "true" : undefined}
                className={cn(
                  "text-[13.5px] transition-colors duration-200",
                  active === link.href
                    ? "font-medium text-foreground underline decoration-accent/70 decoration-2 underline-offset-8"
                    : "text-muted hover:text-rust"
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <ThemeToggle />
          {hasResume ? (
            <a
              href={profile.resumePath}
              download
              className="group hidden items-center gap-1 text-[13.5px] font-medium text-foreground transition-colors duration-200 hover:text-rust sm:inline-flex"
            >
              Download CV
              <Download
                className="h-3.5 w-3.5 opacity-50 transition-transform duration-200 group-hover:translate-y-[1px]"
                strokeWidth={1.75}
              />
            </a>
          ) : (
            <span
              title="CV coming soon"
              className="hidden cursor-not-allowed items-center gap-1 text-[13.5px] text-subtle sm:inline-flex"
            >
              CV coming soon
            </span>
          )}
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="group hidden items-center gap-1 text-[13.5px] font-medium text-foreground transition-colors duration-200 hover:text-rust lg:inline-flex"
          >
            Let&apos;s talk
            <ArrowUpRight
              className="h-3.5 w-3.5 opacity-50 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
              strokeWidth={1.75}
            />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-9 w-9 place-items-center text-foreground transition-colors hover:text-muted lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-line bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-6 px-6 py-8">
              <ul className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="text-[17px] font-medium text-foreground transition-colors hover:text-rust"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-4 border-t border-line pt-6">
                {hasResume ? (
                  <a
                    href={profile.resumePath}
                    download
                    onClick={() => setOpen(false)}
                    className="text-[15px] text-foreground transition-colors hover:text-muted"
                  >
                    Download CV
                  </a>
                ) : (
                  <span className="text-[15px] text-subtle">CV coming soon</span>
                )}
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  onClick={() => setOpen(false)}
                  className="text-[15px] text-foreground transition-colors hover:text-muted"
                >
                  LinkedIn
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  onClick={() => setOpen(false)}
                  className="text-[15px] text-foreground transition-colors hover:text-muted"
                >
                  Email
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}