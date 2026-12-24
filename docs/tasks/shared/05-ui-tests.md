# Shared 05: `packages/ui` Tests (Jest + Playwright)

## Goal
Verify `packages/ui` primitives and navigation logic with **Jest** unit tests and **Playwright** browser tests.

## Read only
- `docs/general/shared-design-context.md` (sections 2, 5, 6, 7)
- `docs/tasks/shared/03-ui-primitives.md`
- `docs/tasks/shared/04-ui-navigation.md`

## Sub-tasks
- [ ] **Jest unit tests:**
  - `ExpandableRow` toggles `aria-expanded`, swaps `+`/`−`, and hides content when closed.
  - `MySitesPopover` and `IndexPill` mutual exclusion and `Esc` focus return.
  - `Chip` applies `aria-current="page"` when active.
  - Shared sites list exports expected URLs and flags current site.
- [ ] **Playwright checks (run against `apps/web` or test page):**
  - Keyboard-only navigation: `Tab` reaches SkipLink first, opens/closes panels with `Enter`/`Space`/`Esc`, focus moves to section target.
  - Viewport width `250px`: zero horizontal scroll (`document.documentElement.scrollWidth <= 250`).
  - `prefers-reduced-motion: reduce`: transitions/animations are disabled.
  - Touch targets: navigation buttons and chips are ≥ 44 px tall.

## Acceptance criteria
- All Jest unit tests pass.
- All Playwright checks pass at `250px` and desktop (`≥1000px`).
- Flag real-device iPhone Safari bottom-pill check as manual verification for Nour.
