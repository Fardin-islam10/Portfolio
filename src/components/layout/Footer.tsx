import { ArrowUpRight, Sun } from "lucide-react";
import { profile } from "@/data/profile";

const footerLinks = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Email", href: `mailto:${profile.email}` },
];

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-full border border-terra bg-surface text-terra">
            <Sun className="h-[15px] w-[15px]" strokeWidth={1.75} />
          </span>
          <p className="font-display text-[16px] font-medium italic tracking-[-0.01em] text-foreground">
            {profile.name}
          </p>
        </div>

        <ul className="flex flex-wrap items-center gap-6">
          {footerLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer noopener" : undefined}
                className="group inline-flex items-center gap-1 text-[13.5px] text-muted transition-colors hover:text-rust"
              >
                {link.label}
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-50 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                  strokeWidth={1.75}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-5 font-mono text-[11px] uppercase tracking-[0.22em] text-subtle sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>{profile.tagline}</p>
        </div>
      </div>
    </footer>
  );
}