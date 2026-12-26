import type { ProjectAiLevel } from "./schema";

export const AI_LEVEL_LABELS: Record<ProjectAiLevel, string> = {
  none: "By hand",
  partial: "Hand-built with AI help",
  full: "AI-built from my specification",
};

export function isAiAssisted(aiLevel: ProjectAiLevel): boolean {
  return aiLevel === "partial" || aiLevel === "full";
}
