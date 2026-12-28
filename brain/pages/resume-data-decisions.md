---
id: resume-data-decisions
title: Resume data schema and privacy gate decisions
category: decision
status: active
tags: [resume, data, zod, privacy]
created: "2026-12-27T09:35:26"
updated: "2026-12-28T10:12:57"
---

<!-- compiled_truth -->
# Resume data schema and privacy gate decisions

- Resume data lives in `apps/resume/resume.json` (JSON Resume v1.0.0) and is validated at build/import time by Zod v4 (`apps/resume/src/data/schema.ts`) via `loadResume()` (`apps/resume/src/data/loadResume.ts`).
- Privacy gate uses `z.looseObject` + `superRefine` checking own properties so `basics.phone`, `basics.location.address`, and `basics.location.postalCode` fail validation immediately even when empty string, `null`, or `undefined`.
- Entry dates (`startDate`, `endDate`, `date`) enforce ISO 8601 `YYYY-MM` (`endDate` also allows `""` for ongoing entries); `meta.lastModified` allows `YYYY-MM` or `YYYY-MM-DD`.
- Custom fields kept shallow: `aiLevel` (`none` | `partial` | `full`) on `work` and `projects`, `inPdf` (boolean) on entries, `credentialId` on `certificates`, and `repoUrl` on `projects`.
- `skills` disallow proficiency `level` (checked via `z.looseObject` + `superRefine`).
- Open content items intentionally omitted (not invented): TechTalks certificate URLs, EF SET URL and CEFR level, TechTalks Champion dates.


## Timeline

- time: 2026-12-27T09:35:26
  kind: decision
  summary: "Record JSON Resume v1.0.0 schema, privacy gate, and content rules for apps/resume."
  source: "feat/resume (resume/02-schema-and-data)"
  affects: [resume-data-decisions]

- time: 2026-12-27T09:35:35
  kind: decision
  summary: "Capture Zod v4 JSON Resume schema, privacy gate, date format, and skills rules."
  source: brain update-truth
  affects: [resume-data-decisions]

- time: 2026-12-28T10:12:57
  kind: decision
  summary: "Pre-V1: made resumeSchema.projects optional and removed stale projects list from resume.json in favor of shared FEATURED_PROJECTS; folded Champion into Ambassador; standardized Coursera (IBM); set inPdf: false on all languages"
  affects: [resume-data-decisions]
