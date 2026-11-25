"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[70vh] w-full place-items-center px-5 py-24 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent-soft">
        / error
      </p>
      <h1 className="mt-4 font-display text-[clamp(1.9rem,4vw,2.8rem)] font-semibold leading-tight text-foreground">
        Something went wrong.
      </h1>
      <p className="mx-auto mt-4 max-w-md leading-relaxed text-muted">
        The signal was interrupted. Try again — if it keeps happening, email me
        directly.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-7 text-sm font-medium text-background transition-colors duration-200 hover:bg-foreground/85"
      >
        Try again
      </button>
    </div>
  );
}