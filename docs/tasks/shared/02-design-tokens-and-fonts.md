# Shared 02: Design Tokens & Fonts (`packages/ui`)

## Goal
Establish the dark-mode CSS custom properties, typography rules, Tailwind v4 `@source` wiring, and self-hosted fonts in `packages/ui`.

## Read only
- `docs/general/shared-design-context.md` (sections 2–4)
- `docs/PRD.md` (sections 3, 5)

## Sub-tasks
- [ ] Convert `packages/ui/fonts/Nour Al Hazzouri's handwritten font.ttf` to `.woff2` using Debian `woff2` / `woff2_compress` (if unavailable, note as blocker for Nour).
- [ ] Define CSS variables in `packages/ui/src/tokens.css`: `--bg`, `--panel`, `--hover`, `--line`, `--text`, `--muted`, `--accent`, radii, focus ring (`3px solid var(--accent)`, offset `3px`), skip-link styles, and `prefers-reduced-motion` rules.
- [ ] Configure `Atkinson Hyperlegible` (400, 700) via `next/font/google` and the handwritten font via `next/font/local` with `font-display: swap`.
- [ ] Add Tailwind CSS v4 `@source` entry pointing at `packages/ui` in both `apps/web` and `apps/resume`.
- [ ] Define base centered column layout (`max-width: 46rem`, side padding `1.5rem`, extra bottom padding `<1000px`).

## Open items (do not invent)
- Final name for `--hover` token.
- Confirm `1rem` side padding below `400px` (currently Proposed).
- Stronger border token if a form control is added later (`--line` is 1.45:1).

## Acceptance criteria
- All text/background pairs retain ≥ 4.5:1 contrast.
- Animations disabled under `prefers-reduced-motion`.
- Handwritten font is never applied to body text, buttons, or navigation links.
