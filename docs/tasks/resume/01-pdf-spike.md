# Resume 01: Static Build PDF Spike (`apps/resume`)

## Goal
Validate early (before building the full resume) that `@react-pdf/renderer` works inside Next.js 16 static export and outputs a PDF whose extracted text reads in the correct order.

## Read only
- `docs/PRD.md` (sections 8, 11 — milestone 2)
- `docs/resume/resume-app-context.md` (section 5)

## Sub-tasks
- [x] Install `@react-pdf/renderer` in `apps/resume`.
- [x] Test the proposed route `apps/resume/src/app/resume.pdf/route.ts` with `export const dynamic = 'force-static'` outputting a minimal 1-page dummy PDF.
- [x] Run `pnpm --filter @nour/resume build` and verify `apps/resume/out/resume.pdf` is created.
- [x] Verify copied/extracted text order using Debian `pdftotext` (`poppler-utils`): `pdftotext apps/resume/out/resume.pdf -`.
- [x] If Next.js static route handler fails with `@react-pdf/renderer`, switch to a small build-time Node script run before/after `next build` that writes `apps/resume/public/resume.pdf` (record the decision in `brain`). *(Not needed: static route handler succeeded locally and on Cloudflare.)*

## Acceptance criteria
- Static build succeeds and emits a valid PDF file.
- `pdftotext` output reads in exact single-column visual order.
