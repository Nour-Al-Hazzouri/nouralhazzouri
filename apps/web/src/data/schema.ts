import { z } from "zod";

export const REPO_URL_BASE = "https://github.com/Nour-Al-Hazzouri/";

export const projectCategorySlugSchema = z.enum([
  "internship",
  "the-odin-project",
  "personal",
]);

export const projectOutcomeSchema = z.enum(["feature", "list", "group"]);

export const projectAiLevelSchema = z.enum(["none", "partial", "full"]);

export const groupedRepoSchema = z.object({
  name: z.string().min(1),
  summary: z.string().min(1).optional(),
  repoUrl: z.url().startsWith(REPO_URL_BASE),
  liveUrl: z.url().optional(),
});

export const categorySchema = z.object({
  slug: projectCategorySlugSchema,
  fullName: z.string().min(1),
  shortLabel: z.string().min(1),
});

export const projectEntrySchema = z
  .object({
    slug: z.string().min(1),
    name: z.string().min(1),
    outcome: projectOutcomeSchema,
    category: projectCategorySlugSchema,
    sourceLabel: z.string().min(1).optional(),
    summary: z.string().min(1),
    featuredReason: z.string().min(1).optional(),
    highlights: z.array(z.string().min(1)).optional(),
    role: z.string().min(1),
    aiLevel: projectAiLevelSchema.optional(),
    stack: z.array(z.string().min(1)),
    skills: z.array(z.string().min(1)),
    repoUrl: z.url().startsWith(REPO_URL_BASE).optional(),
    liveUrl: z.url().optional(),
    status: z.string().min(1).optional(),
    notes: z.string().min(1).optional(),
    dates: z.string().min(1).optional(),
    groupedRepos: z.array(groupedRepoSchema).min(1).optional(),
  })
  .superRefine((entry, ctx) => {
    if (entry.outcome !== "group" && entry.aiLevel === undefined) {
      ctx.addIssue({
        code: "custom",
        path: ["aiLevel"],
        message: "aiLevel is required for feature and list entries",
      });
    }
    if (entry.outcome === "group" && entry.aiLevel !== undefined) {
      ctx.addIssue({
        code: "custom",
        path: ["aiLevel"],
        message: "aiLevel must be omitted for group entries",
      });
    }
  });

export const projectsArraySchema = z
  .array(projectEntrySchema)
  .superRefine((entries, ctx) => {
    const seen = new Set<string>();
    entries.forEach((entry, index) => {
      if (seen.has(entry.slug)) {
        ctx.addIssue({
          code: "custom",
          path: [index, "slug"],
          message: `Duplicate project slug: ${entry.slug}`,
        });
      }
      seen.add(entry.slug);
    });
  });

export type ProjectCategorySlug = z.infer<typeof projectCategorySlugSchema>;
export type ProjectOutcome = z.infer<typeof projectOutcomeSchema>;
export type ProjectAiLevel = z.infer<typeof projectAiLevelSchema>;
export type GroupedRepo = z.infer<typeof groupedRepoSchema>;
export type Category = z.infer<typeof categorySchema>;
export type ProjectEntry = z.infer<typeof projectEntrySchema>;
