# Resume 06: `apps/resume` Tests (Jest + Playwright)

## Goal
Verify `apps/resume` schema/privacy gate with **Jest**, the web view with **Playwright**, and the generated PDF with `pdftotext`.

## Read only
- `docs/PRD.md` (section 11 — milestone 5)
- `docs/resume/resume-app-context.md` (sections 4–7)

## Sub-tasks
- [ ] **Jest unit tests:**
  - Valid `resume.json` passes Zod schema.
  - Schema rejects `basics.phone`, `basics.location.address`, or `basics.location.postalCode` (even empty strings).
  - Schema rejects non-`YYYY-MM` dates, invalid `aiLevel`, or `skills[].level`.
  - Empty sections are excluded from rendered navigation list.
  - Entries with `inPdf: false` are excluded by the PDF data selector.
- [ ] **Playwright E2E tests (against `apps/resume/out`):**
  - First screen shows Nour's name and `"Download PDF"` link pointing to `/resume.pdf` (returns `200`).
  - All populated sections exist with matching IDs, `tabindex="-1"`, and working `SectionRail` / `IndexPill` links.
  - Zero horizontal scroll at `250px` viewport width.
  - Keyboard-only navigation works for SkipLink, `My sites`, and `Index` pill.
- [ ] **PDF verification:**
  - Run `pdftotext apps/resume/out/resume.pdf -` and confirm correct reading order, no private data, and page count ≤ 2 (`pdfinfo`).

## Acceptance criteria
- All Jest unit tests, Playwright E2E tests, and PDF checks pass.
- Flag Nour's second-phone WhatsApp username test as a manual pre-launch check.
