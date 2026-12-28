---
id: portfolio-data-decisions
title: Portfolio data schema and content decisions
category: decision
status: active
tags: [portfolio, data, zod, web]
created: "2026-12-26T16:42:20"
updated: "2026-12-28T10:12:57"
---

<!-- compiled_truth -->
# Portfolio data schema and content decisions

- Portfolio entries and categories live in `apps/web/src/data/projects.ts` and are validated at import/build time with Zod v4 (`apps/web/src/data/schema.ts`).
- `aiLevel` (`none` | `partial` | `full`) is required for `feature` and `list` entries and must be omitted for `group` entries; duplicate slugs fail validation.
- Category `shortLabel` values are `Internship`, `Odin`, and `Personal`.
- No demo-request flow is offered on the site; when a demo is unavailable, show a one-line status and the repository link.
- Do not mention deployment on any public page for GiveLeb (`donation-platform`).
- `skills` arrays remain empty (`[]`) as TBD until finalized in a later pass.


## Timeline

- time: 2026-12-26T16:42:20
  kind: decision
  summary: "Record Zod v4 portfolio schema rules, category short labels, and demo-status policy."
  source: "feat/web-landing (web/02-project-data-and-schema)"
  affects: [portfolio-data-decisions]

- time: 2026-12-26T16:42:25
  kind: decision
  summary: "Capture Zod schema rules, category labels, demo-status policy, and GiveLeb deployment constraint."
  source: brain update-truth
  affects: [portfolio-data-decisions]

- time: 2026-12-28T10:12:57
  kind: decision
  summary: "Pre-V1: unified FEATURED_PROJECTS (nouralhazzouri, Majorly, Pharmy) in @nour/ui; split TechTalks assignments (sourceLabel: TechTalks) and Todo List out of Foundations (18 Odin repos, 11 live); populated README-grounded skills and Majorly data sources"
  affects: [portfolio-data-decisions]
