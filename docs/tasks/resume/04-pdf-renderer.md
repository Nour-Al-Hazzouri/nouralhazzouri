# Resume 04: ATS-Friendly PDF Renderer (`apps/resume`)

## Goal
Build the separate, single-column, ATS-friendly PDF template generated at build time from `resume.json` (max 2 pages).

## Read only
- `docs/resume/resume-app-context.md` (sections 4, 5, 7)
- `docs/resume/resume-content-context.md` (PDF page split section)

## Sub-tasks
- [ ] Implement the PDF template using `@react-pdf/renderer` (separate layout from the web view — never reuse web layout).
- [ ] Use single-column layout, real selectable text, standard ATS section headings, simple formatting, no icons/photos/tables/multi-column grids.
- [ ] Respect `inPdf: false` (omit entries excluded from PDF).
- [ ] Include fluency and EF SET score in the PDF `Languages` section (unlike web view which shows names only).
- [ ] Verify public-safe data only (no phone number, no street address, no postal code).
- [ ] Wire the web view's `"Download PDF"` button to `/resume.pdf`.
- [ ] Keep output to **at most 2 pages** matching the page split in `resume-content-context.md`.

## Acceptance criteria
- `apps/resume/out/resume.pdf` is ≤ 2 pages.
- `pdftotext apps/resume/out/resume.pdf -` outputs text in clean, logical reading order with no garbled characters.
