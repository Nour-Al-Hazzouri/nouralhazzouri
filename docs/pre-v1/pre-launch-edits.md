# Pre-V1 Final Edits (Status Checklist)

Status: **Implemented on `pre-v1` — ready for final review and PR**

## 1. Content accuracy (all pages)

- [x] Applied finalized copy across landing (`apps/web`), projects (`apps/web`), and resume (`apps/resume`) from `docs/private/pre-v1/all-site-content.md`.
- [x] Re-fetched GitHub READMEs and repo metadata via `gh` to populate Majorly's 4 data sources (`O*NET 29.1`, `CIP 2020 – SOC 2018 Crosswalk`, `ESCO v1.2.1`, `Lightcast Open Skills API`), soft-skill/PM lists for AI-built projects, and all 19 Odin Foundations summaries + 12 live links.
- [x] Featured projects ordered as `nouralhazzouri` (no live link), `majorly`, `pharmy` with natural prose context, unified via `FEATURED_PROJECTS` in `packages/ui/src/lib/featured-projects.ts` across `apps/web`, `apps/resume`, and `ResumePdf`.
- [x] Made `resumeSchema.projects` optional and removed the stale `projects` array from `apps/resume/resume.json`.
- [x] Removed redundant `Portfolio` link from `apps/resume` header contact links.
- [x] Split `techtalks-next.js-assignments` out of Foundations into `internship` with a `TechTalks` label.
- [x] Moved `odin_todo-list` out of Foundations into its own `Todo List` entry under `Battleship` (18 Odin repos, 11 with live URLs).
- [x] Differentiated full project detail pages from preview rows with `Context` and `Highlights & details`.
- [x] Updated Foundations responsive table: short names everywhere, 2 columns on mobile (`Project` links to live preview in new tab when deployed) + stacked `Repo Links` section below.
- [x] Added `Preview PDF` button, `CopyIdButton` + `Verify on TechTalks` link (`verify.techtalkslb.com`), Ambassador LinkedIn post link, consistent `Coursera (IBM)` naming, folded `Champion` into `Ambassador`, set `inPdf: false` on languages, and improved `Tag` padding + cursor/hover state.

## 2. Section spacing

- [x] Reduced excessive vertical scroll in `packages/ui/src/components/Section.tsx` (`py-[3rem] min-[700px]:py-[3.5rem]`, `compact` `py-[1.75rem]`) and tightened hero height (`min-h-[82vh]`).

## 3. Background pattern (personal touch)

- [x] Turned the uploaded Lebanon flag pin photo into `packages/ui/assets/lebanon-map.svg` (copied to `apps/web/public` and `apps/resume/public`), keeping lightened red/white/green flag colors and a subtle accent outline.
- [x] Converted to a scattered `720×720` tile with 4 spaced instances at varied scales and subtle rotations.

## 4. "About this site" links & shared footer

- [x] Switched site cards from raw hostnames to clean labels (`Home`, `Resume`).
- [x] Replaced `#site` with a shared `SiteFooter` component (`packages/ui/src/components/SiteFooter.tsx`) featuring a top divider line across `apps/web` and `apps/resume`.
- [x] Positioned the handwritten `"You're currently here"` note + downward SVG arrow above the active site, with the accent underline strictly on the active page.

## 5. Testing & CI

- [x] Added unit tests (`tests/unit/assets.test.ts`, expanded `tests/unit/projects.test.ts` and `tests/unit/resume.test.ts`).
- [x] Updated Playwright e2e tests (`tests/e2e/web.spec.ts`, `tests/e2e/resume.spec.ts`).
- [x] Added `.github/workflows/ci.yml` running lint, unit tests, builds, and Playwright e2e on pushes/PRs to `dev` and PRs to `main`.
