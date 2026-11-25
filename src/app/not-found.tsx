import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="relative">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-subtle">
          404 / not found
        </p>
        <h1 className="mt-6 font-display text-[clamp(3rem,10vw,7rem)] font-medium leading-none tracking-[-0.01em]">
          Lost in
          <br />
          the network
        </h1>
        <p className="mx-auto mt-6 max-w-md text-[14.5px] leading-relaxed text-muted">
          This route doesn&apos;t exist — or hasn&apos;t been built yet. Either
          way, the home page is the right place to go from here.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-7 text-sm font-medium text-background transition-colors duration-200 hover:bg-foreground/85"
        >
          Back to Home
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}