# Web 05: Project Detail Page (`/projects/[category]/[project]`)

## Goal
Build the static detail page for each project entry under `/projects/[category]/[project]`.

## Read only
- `docs/landing/web-app-context.md` (sections 2, 6, 7)
- `docs/landing/portfolio-projects-context.md` (sections 4–6)

## Sub-tasks
- [ ] Create `apps/web/src/app/projects/[category]/[project]/page.tsx` with `generateStaticParams` and `dynamicParams = false`.
- [ ] Render `Breadcrumb` (`Home / Projects / <Project name>`), `h1` title, and three visible tag axes (Stack, How it was built, Context).
- [ ] Highlight AI build-method tags (`partial`, `full`) with `--accent` border **and** explicit text (never color alone).
- [ ] Render structured project details: what it is, my role, stack/technologies, skills, links (live preview + repo, or status line when no live demo exists), and optional notes (e.g. data source attribution).
- [ ] Add `"Back to projects"` link returning to `/projects/<category>` so the visitor's category stays open.
- [ ] Render the `group` entry's course-exercise table when viewing its detail page.

## Open items (do not invent)
- Whether to hide `SectionRail` / `IndexPill` on single project pages.
- Final wording for each project page.

## Acceptance criteria
- Every project in `projects.ts` generates a static HTML page in `apps/web/out/`.
- Opening any project URL directly renders cleanly and `"Back to projects"` preserves its category.
- No dead demo links or private repo URLs.
