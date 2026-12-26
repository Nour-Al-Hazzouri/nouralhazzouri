# Shared 03: UI Primitives (`packages/ui`)

## Goal
Build the shared, flat, accessible primitive components used across `apps/web` and `apps/resume`.

## Read only
- `docs/general/shared-design-context.md` (sections 2, 4, 5)

## Sub-tasks
- [x] `Button` — Primary (`--accent` bg, `--bg` text, hover `#f5cd74`) and Secondary (transparent, `--line` border, hover `--hover`); pill radius; min height `44px`.
- [x] `Card` — `--panel` bg, `1px --line` border, `12px` radius, default and large variants.
- [x] `Tag` — non-interactive pill label (`0.85rem`); highlighted variant (`--accent` border, `--text` color) for AI labels.
- [x] `Chip` — interactive pill link (`--panel` bg, `1px --line` border, `min-height: 44px`); current state (`--accent` border, `--hover` bg, bold, `aria-current="page"`).
- [x] `ExpandableRow` — disclosure button (`aria-expanded`, `aria-controls`), `+`/`−` in `--accent`, hidden panel when closed, definition list slot for details.
- [x] `Breadcrumb` — inline list with `/` separator and `aria-current="page"` on current item.
- [x] `SkipLink` — first focusable element, `--accent` bg / `--bg` text on focus.
- [x] `Section` — `<section>` wrapper with stable `id`, `aria-labelledby`, `tabindex="-1"`, optional decorative handwritten note (`aria-hidden` on SVG), `h2`, lead, content slot.

## Acceptance criteria
- Every interactive control has visible text, visible focus ring, and ≥ 44 px touch target.
- No shadows; flat `1px --line` borders only.
- Exported cleanly from `packages/ui/src/index.ts`.
