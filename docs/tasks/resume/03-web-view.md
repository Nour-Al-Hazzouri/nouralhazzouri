# Resume 03: Public Web View (`apps/resume`)

## Goal
Build the single-page, designed, navigable web view of the resume using `packages/ui` and validated `resume.json`.

## Read only
- `docs/resume/resume-app-context.md` (sections 6, 7, 8)
- `docs/general/shared-design-context.md` (sections 3–7)

## Sub-tasks
- [ ] Wrap `apps/resume/src/app/layout.tsx` with fonts, `tokens.css`, `SkipLink`, and `MySitesPopover` (current site: `resume`).
- [ ] Implement the 9 sections in exact order with stable IDs and `tabindex="-1"`:
  1. `top` — handwritten greeting, `h1` name, role + city/region, **Download PDF** primary button (visible above the fold), contact row (Email, LinkedIn, GitHub, WhatsApp username link, Portfolio).
  2. `summary` — verbatim summary paragraph.
  3. `experience` — role entries with org, dates, 2–4 bullets, and text `aiLevel` label when not `none`.
  4. `education` — degree, institution, dates (no bullets).
  5. `skills` — category subheadings + keyword pills (no proficiency level).
  6. `certificates` — name, issuer, date, `"Verify"` link when URL present.
  7. `languages` — language names as tags (fluency/EF SET score are PDF-only).
  8. `volunteering` — role, organization, dates.
  9. `projects` — curated subset (Odin Battleship, Pharmy, Majorly) with one-line summary, `aiLevel` label, link to `nouralhazzouri.com`.
- [ ] Omit empty sections from both the page and the navigation list.
- [ ] Wire `SectionRail` and `IndexPill` to the active section list.
- [ ] Render muted footer showing `"Last updated"` from `meta.lastModified`.
- [ ] Do **not** include a photo on the resume page.

## Open items (do not invent)
- Handwritten note wording above each section heading.
- Final `"Used with AI assistance"` wording.
- WhatsApp link fallback if Nour's second-phone test leaks his number.

## Acceptance criteria
- First screen shows Nour's identity and `"Download PDF"` without scrolling.
- Zero horizontal scroll at `250px` viewport width.
- Full keyboard navigation and `aria-current` scrollspy work.
