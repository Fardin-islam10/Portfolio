import Image from "next/image";
import { Sun } from "lucide-react";
import { profile } from "@/data/profile";

function ReceiptRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="flex-1 border-b border-dotted border-line-strong"
      />
      <span className="font-medium text-foreground">{value}</span>
    </div>
  );
}

function Barcode() {
  const bars = [2, 1, 3, 1, 2, 1, 2, 3, 1, 2, 1, 2, 3, 1];
  return (
    <div
      aria-hidden="true"
      className="flex h-6 items-stretch gap-[2px]"
    >
      {bars.map((h, i) => (
        <span
          key={i}
          className="w-[2px] self-center bg-foreground/40"
          style={{ height: `${h * 6}px` }}
        />
      ))}
    </div>
  );
}

/**
 * The paper-card fan: a rotated "receipt" profile card under a warm-gradient
 * "welcome note" card. Fan apart on hover / keyboard focus / tap.
 */
export function PaperCardFan({
  hasPhoto,
}: {
  hasPhoto: boolean;
}) {
  return (
    <div className="group/fan relative mx-auto aspect-[4/5] w-full max-w-[400px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[50%] top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-[3rem] bg-noise opacity-[0.5]"
      />

      <div className="relative h-full w-full">
        {/* Receipt profile card */}
        <div
          className={
            "absolute left-0 top-[7%] w-[62%] rounded-2xl border border-line bg-surface p-7 shadow-card transition-all duration-[600ms] ease-[cubic-bezier(.2,.8,.2,1)] " +
            "-rotate-[4deg] group-hover/fan:-rotate-[8deg] group-hover/fan:-translate-x-3 group-focus-within/fan:-rotate-[8deg] group-focus-within/fan:-translate-x-3"
          }
        >
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-rust">
              Engineering profile
            </p>
            <Barcode />
          </div>

          <dl className="mt-6 flex flex-col gap-3.5">
            <ReceiptRow label="Role" value="Frontend Engineer" />
            <ReceiptRow label="Focus" value="Frontend → Backend" />
            <ReceiptRow label="Studying" value="CSE, AIUB" />
            <ReceiptRow label="Graduating" value="2027" />
            <ReceiptRow label="Based in" value="Bangladesh" />
          </dl>
        </div>

        {/* Warm-gradient welcome note card */}
        <div
          className={
            "absolute right-0 top-[16%] w-[58%] rotate-[3deg] rounded-2xl bg-gradient-warm p-2.5 shadow-lift transition-all duration-[600ms] ease-[cubic-bezier(.2,.8,.2,1)] " +
            "group-hover/fan:rotate-[6deg] group-hover/fan:translate-x-3 group-focus-within/fan:rotate-[6deg] group-focus-within/fan:translate-x-3"
          }
        >
          <div className="rounded-xl border border-foreground/10 bg-foreground/5 p-3">
            <div className="flex items-center justify-between">
              <Sun className="h-4 w-4 text-background" strokeWidth={1.5} />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-background/80">
                Welcome
              </span>
            </div>

            <div className="mx-auto mt-4 aspect-square w-[86%] overflow-hidden rounded-xl border border-foreground/15">
              {hasPhoto ? (
                <Image
                  src="/images/profile-card.jpg"
                  alt={`Portrait of ${profile.name}`}
                  width={240}
                  height={240}
                  priority
                  sizes="(min-width: 1024px) 240px, 55vw"
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="grid h-full w-full place-items-center bg-background/25">
                  <span className="font-display text-[3.2rem] font-medium italic leading-none text-background">
                    {profile.monogram}
                  </span>
                </div>
              )}
            </div>

            <p className="mt-4 text-center font-display text-[13px] italic leading-snug text-background">
              Crafting interfaces today, building the backend behind them next.
            </p>
          </div>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="absolute -bottom-7 left-0 hidden font-mono text-[10px] uppercase tracking-[0.22em] text-subtle sm:block group-hover/fan:opacity-0 group-focus-within/fan:opacity-0 transition-opacity"
      >
        hover to fan
      </p>
    </div>
  );
}