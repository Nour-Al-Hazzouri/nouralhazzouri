# Web 02: Project Data & Zod Schema (`apps/web`)

## Goal
Create the typed portfolio dataset, Zod build-time validation schema, and category definitions from `portfolio-projects-content.md`.

## Read only
- `docs/PRD.md` (section 7)
- `docs/landing/portfolio-projects-context.md`
- `docs/landing/portfolio-projects-content.md`

## Sub-tasks
- [ ] Define `ProjectEntry` and category types (`internship`, `the-odin-project`, `personal`) with Zod schemas in `apps/web/src/data/schema.ts`.
- [ ] Validate `aiLevel` (`none` | `partial` | `full`, optional only for the `group` entry), `outcome` (`feature` | `list` | `group`), and repo URL base (`https://github.com/Nour-Al-Hazzouri/`).
- [ ] Populate `apps/web/src/data/projects.ts` using **only** facts from `portfolio-projects-content.md` (never invent descriptions, URLs, or dates; omit private repos).
- [ ] Populate category metadata (`slug`, `fullName`, `shortLabel` — mark unconfirmed short labels as TBD comments).
- [ ] Wire Zod validation to run at build/import time so invalid entries fail the build.
- [ ] Provide small helper selectors (`getFeaturedProjects`, `getProjectsByCategory`, `getProjectBySlug`, `getAllCategories`).

## Open items (do not invent)
- Short label wording for each category.
- Final text for project pages, Majorly data sources/frameworks, and demo-request status line wording.

## Acceptance criteria
- Build fails on invalid `ProjectEntry` data.
- No private repos or dead links are included.
- Featured entries are Majorly, Pharmy, and Battleship.
