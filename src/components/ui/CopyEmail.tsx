"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/data/profile";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className="group inline-flex items-center gap-2 text-[13.5px] text-muted transition-colors hover:text-rust"
    >
      {copied ? (
        <Check
          className="h-4 w-4 text-success"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      ) : (
        <Copy
          className="h-4 w-4 transition-transform duration-200 group-hover:scale-105"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      )}
      <span className="sr-only">{profile.email}</span>
      {copied ? "Copied" : "Copy email"}
    </button>
  );
}