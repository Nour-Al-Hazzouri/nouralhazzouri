import { z } from "zod";

export const aiLevelSchema = z.enum(["none", "partial", "full"]);

// Strict ISO 8601 year-month (YYYY-MM) for resume entry dates.
export const isoYearMonthSchema = z
  .string()
  .regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Date must use ISO 8601 YYYY-MM format");

// Empty string represents an ongoing entry per JSON Resume convention.
const optionalEndDateSchema = isoYearMonthSchema.or(z.literal("")).optional();

// meta.lastModified allows YYYY-MM or YYYY-MM-DD.
const isoDateOrMonthSchema = z
  .string()
  .regex(
    /^\d{4}-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?$/,
    "Date must use ISO 8601 YYYY-MM or YYYY-MM-DD format",
  );

const profileSchema = z.object({
  network: z.string().min(1),
  username: z.string().min(1),
  url: z.url(),
});

// Privacy gate: reject private location keys even when empty, null, or undefined.
const locationSchema = z
  .looseObject({
    city: z.string().min(1).optional(),
    region: z.string().min(1).optional(),
    countryCode: z.string().min(2).max(2).optional(),
  })
  .superRefine((loc, ctx) => {
    for (const forbidden of ["address", "postalCode"] as const) {
      if (Object.prototype.hasOwnProperty.call(loc, forbidden)) {
        ctx.addIssue({
          code: "custom",
          path: [forbidden],
          message: `Privacy gate: basics.location.${forbidden} must not be present`,
        });
      }
    }
  });

// Privacy gate: reject basics.phone even when empty, null, or undefined.
const basicsSchema = z
  .looseObject({
    name: z.string().min(1),
    label: z.string().min(1),
    email: z.email(),
    url: z.url().optional(),
    summary: z.string().min(1),
    location: locationSchema,
    profiles: z.array(profileSchema),
  })
  .superRefine((basics, ctx) => {
    if (Object.prototype.hasOwnProperty.call(basics, "phone")) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: "Privacy gate: basics.phone must not be present",
      });
    }
  });

const workSchema = z.object({
  name: z.string().min(1),
  position: z.string().min(1),
  location: z.string().min(1).optional(),
  url: z.url().optional(),
  startDate: isoYearMonthSchema,
  endDate: optionalEndDateSchema,
  summary: z.string().min(1).optional(),
  highlights: z.array(z.string().min(1)).optional(),
  aiLevel: aiLevelSchema,
  inPdf: z.boolean().optional(),
});

const volunteerSchema = z.object({
  organization: z.string().min(1),
  position: z.string().min(1),
  url: z.url().optional(),
  startDate: isoYearMonthSchema.optional(),
  endDate: optionalEndDateSchema,
  summary: z.string().min(1).optional(),
  highlights: z.array(z.string().min(1)).optional(),
  inPdf: z.boolean().optional(),
});

const educationSchema = z.object({
  institution: z.string().min(1),
  area: z.string().min(1),
  studyType: z.string().min(1),
  startDate: isoYearMonthSchema,
  endDate: optionalEndDateSchema,
  score: z.string().min(1).optional(),
  url: z.url().optional(),
  inPdf: z.boolean().optional(),
});

// Disallow proficiency level on skills per project convention.
const skillSchema = z
  .looseObject({
    name: z.string().min(1),
    keywords: z.array(z.string().min(1)).min(1),
    inPdf: z.boolean().optional(),
  })
  .superRefine((skill, ctx) => {
    if (Object.prototype.hasOwnProperty.call(skill, "level")) {
      ctx.addIssue({
        code: "custom",
        path: ["level"],
        message: "Skill proficiency level is not allowed",
      });
    }
  });

const certificateSchema = z.object({
  name: z.string().min(1),
  issuer: z.string().min(1),
  date: isoYearMonthSchema,
  url: z.url().optional(),
  credentialId: z.string().min(1).optional(),
  inPdf: z.boolean().optional(),
});

const languageSchema = z.object({
  language: z.string().min(1),
  fluency: z.string().min(1),
  inPdf: z.boolean().optional(),
});

const projectSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  startDate: isoYearMonthSchema.optional(),
  endDate: optionalEndDateSchema,
  url: z.url().optional(),
  repoUrl: z.url().optional(),
  highlights: z.array(z.string().min(1)).optional(),
  keywords: z.array(z.string().min(1)).optional(),
  aiLevel: aiLevelSchema,
  inPdf: z.boolean().optional(),
});

const metaSchema = z.object({
  version: z.string().min(1).optional(),
  lastModified: isoDateOrMonthSchema,
});

export const resumeSchema = z.object({
  $schema: z.url().optional(),
  basics: basicsSchema,
  work: z.array(workSchema),
  volunteer: z.array(volunteerSchema),
  education: z.array(educationSchema),
  skills: z.array(skillSchema),
  certificates: z.array(certificateSchema),
  languages: z.array(languageSchema),
  projects: z.array(projectSchema).optional(),
  meta: metaSchema,
});

export type AiLevel = z.infer<typeof aiLevelSchema>;
export type ResumeBasics = z.infer<typeof basicsSchema>;
export type ResumeWork = z.infer<typeof workSchema>;
export type ResumeVolunteer = z.infer<typeof volunteerSchema>;
export type ResumeEducation = z.infer<typeof educationSchema>;
export type ResumeSkill = z.infer<typeof skillSchema>;
export type ResumeCertificate = z.infer<typeof certificateSchema>;
export type ResumeLanguage = z.infer<typeof languageSchema>;
export type ResumeProject = z.infer<typeof projectSchema>;
export type ResumeMeta = z.infer<typeof metaSchema>;
export type Resume = z.infer<typeof resumeSchema>;
