import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { cache } from "react";

export const hasProfilePhoto = cache(() => {
  try {
    return existsSync(join(process.cwd(), "public", "images", "profile-card.jpg"));
  } catch {
    return false;
  }
});

export const hasResume = cache(() => {
  try {
    return existsSync(
      join(process.cwd(), "public", "resume", "Fardin-Islam-CV.pdf")
    );
  } catch {
    return false;
  }
});