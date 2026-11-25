import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const tones = {
  neutral: "border-line bg-elevated text-muted",
  accent: "border-accent/30 bg-accent-tint text-rust",
  subtle: "border-line text-subtle",
} as const;

export function Chip({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-[12px] leading-none",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}