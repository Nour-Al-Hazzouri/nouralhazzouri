# Shared 04: Site-Wide Navigation (`packages/ui`)

## Goal
Build the shared navigation system: `My sites` popover, desktop `SectionRail`, and mobile `IndexPill` + upward sheet.

## Read only
- `docs/general/shared-design-context.md` (sections 6, 7, 8)

## Sub-tasks
- [ ] Define the single shared sites list in `packages/ui` (`nouralhazzouri.com`, `resume.nouralhazzouri.com`, `notes.nouralhazzouri.com`).
- [ ] `MySitesPopover` — fixed top-right button (`16px` inset, 3x3 `--accent` dot icon + bold "My sites", `min-height: 44px`), disclosure pattern (`aria-expanded`, `aria-controls`, non-modal, `hidden` when closed), `aria-current="page"` on active site, screen-reader-only cross-site note.
- [ ] `SectionRail` — fixed left edge (`20px` inset), visible `≥1000px`; line indicator animated with `transform: scaleX` (not `width`); always-visible labels; `aria-current="true"` on active section.
- [ ] `IndexPill` — fixed bottom center (`14px` + `env(safe-area-inset-bottom)`), visible `<1000px`, max width `min(320px, 100vw - 24px)`, opens upward sheet.
- [ ] Shared scrollspy hook using `IntersectionObserver`.
- [ ] Mutual exclusion: opening `My sites` closes `Index` sheet and vice versa; `Esc` closes open panel and returns focus to its trigger; section link moves focus to target section (`tabindex="-1"`).
- [ ] Animate only `transform` and `opacity` (`0.16s`), disabled under `prefers-reduced-motion`.

## Open items (do not invent)
- Whether to display `Notes` in `My sites` before `apps/notes` exists.
- Whether to keep the current section name displayed on `IndexPill`.

## Acceptance criteria
- No `role="menu"` or `role="menuitem"`; pure WAI-ARIA disclosure pattern.
- Each link group is its own `<nav>` with an accessible name.
- Works cleanly down to `250px` viewport width with zero horizontal scroll.
