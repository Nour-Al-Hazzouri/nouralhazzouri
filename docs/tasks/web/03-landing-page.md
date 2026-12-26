# Web 03: Landing Page (`/` in `apps/web`)

## Goal
Implement the `/` landing page introducing Nour and the ecosystem — **no projects on the landing page**.

## Read only
- `docs/landing/web-app-context.md` (sections 1–3)
- `docs/general/shared-design-context.md` (sections 3–6)

## Sub-tasks
- [ ] Wrap `apps/web/src/app/layout.tsx` with fonts, `tokens.css`, `SkipLink`, and `MySitesPopover` (current site: `web`).
- [ ] Build Hero section (`#home`): centered round photo placeholder (descriptive `alt`), handwritten `"This is me!"` text + decorative SVG arrow (`aria-hidden="true"`) on **every screen size** (beside photo ≥ 700 px, above pointing down < 700 px), `h1` name (`Nour Al Hazzouri`), one-line role/region subtitle, and primary button `"See my projects"` linking to `/projects`.
- [ ] Build `About me` section (`#about`) and `About this site` section (`#site`) listing the three sites (`nouralhazzouri.com`, `resume.nouralhazzouri.com`, `notes.nouralhazzouri.com`).
- [ ] Wire `SectionRail` and `IndexPill` with the three sections (`home`, `about`, `site`).
- [ ] Use clearly marked placeholder copy where Nour has not yet provided final text.

## Open items (do not invent)
- Hero photo asset from Nour.
- Final landing page copy.

## Acceptance criteria
- No projects rendered on `/`.
- Handwritten annotation and arrow remain visible on narrow screens (`250px`) with zero horizontal overflow.
- Skip link, focus order, and `SectionRail` / `IndexPill` work with keyboard only.
