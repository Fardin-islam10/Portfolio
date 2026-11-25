export default function Loading() {
  return (
    <div
      className="grid min-h-[70vh] w-full place-items-center"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-4">
        <span className="relative grid h-9 w-9 place-items-center">
<span className="absolute inset-0 animate-ping rounded-full bg-accent/30" />
        <span className="relative h-3 w-3 animate-pulse rounded-full bg-accent" />
        </span>
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-subtle">
          Loading&hellip;
        </p>
      </div>
    </div>
  );
}