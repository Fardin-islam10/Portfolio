import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "flex scroll-mt-24 flex-col gap-5",
        align === "center" && "items-center text-center",
        className
      )}
    >
      <p className="font-display text-[15px] italic tracking-[0.02em] text-rust">
        {eyebrow}
      </p>
      <h2 className="font-display text-[clamp(1.9rem,4vw,2.7rem)] font-medium leading-[1.12] tracking-[-0.01em] text-foreground">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "max-w-2xl leading-relaxed text-muted",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}