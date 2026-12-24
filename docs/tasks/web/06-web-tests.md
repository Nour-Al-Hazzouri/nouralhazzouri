# Web 06: `apps/web` Tests (Jest + Playwright)

## Goal
Cover `apps/web` data/validation logic with **Jest** and user flows/responsive a11y with **Playwright**.

## Read only
- `docs/PRD.md` (section 11 — milestone 4)
- `docs/landing/web-app-context.md` (sections 2–7)

## Sub-tasks
- [ ] **Jest unit tests:**
  - `ProjectEntry` Zod schema accepts valid entries and rejects missing required fields, bad `aiLevel`, invalid `category`, or non-matching repo base.
  - `getFeaturedProjects` returns Majorly, Pharmy, Battleship.
  - `getProjectsByCategory` and `getProjectBySlug` return accurate subsets and `undefined` for unknown slugs.
- [ ] **Playwright E2E tests (against `apps/web/out`):**
  - `/` loads with no projects listed, hero annotation + arrow visible, `"See my projects"` navigates to `/projects`.
  - `/projects` shows Featured, `"Show all projects"` reveals browser and updates URL to `/projects/<category>`, switching chips updates URL and `role="status"` text.
  - Direct load of `/projects/<category>` and `/projects/<category>/<project>` works with Back button returning to the open category.
  - Zero horizontal scroll at `250px` viewport width on `/`, `/projects`, `/projects/<category>`, and a detail page.
  - Keyboard-only check: SkipLink, `My sites`, `Index` pill, chip switcher, and `ExpandableRow`.
  - Verify no broken internal links (`<a href="/...">`).

## Acceptance criteria
- All Jest unit tests and Playwright E2E tests pass.
- Flag real-phone manual check and Nour's final copy/photo review as remaining launch items.
