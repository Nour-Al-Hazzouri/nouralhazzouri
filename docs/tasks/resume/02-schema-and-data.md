# Resume 02: Schema, Privacy Gate & `resume.json` (`apps/resume`)

## Goal
Create the JSON Resume v1.0.0 schema, strict build-time privacy validation, and populate `apps/resume/resume.json` from `resume-content-context.md`.

## Read only
- `docs/resume/resume-app-context.md` (sections 4, 7, 8)
- `docs/resume/resume-content-context.md`

## Sub-tasks
- [ ] Define Zod schema in `apps/resume/src/data/schema.ts` for JSON Resume v1.0.0 sections used (`basics`, `work`, `volunteer`, `education`, `skills`, `certificates`, `languages`, `projects`, `meta`) plus custom fields `aiLevel` (`none` | `partial` | `full`) and `inPdf` (boolean).
- [ ] Enforce **privacy gate**: fail validation immediately if `basics.phone`, `basics.location.address`, or `basics.location.postalCode` is present (even as an empty string or null).
- [ ] Enforce ISO 8601 `YYYY-MM` date format; no proficiency `level` on `skills`.
- [ ] Populate `apps/resume/resume.json` strictly from `resume-content-context.md` — leave missing URLs/dates as omitted or `TBD` noted outside the file (never commit phone, street address, or postal code).
- [ ] Add loader helper `loadResume()` that reads and validates `resume.json` at build time and fails the build on any error.

## Open items (do not invent)
- TechTalks certificate URLs, EF SET URL and CEFR level, Champion dates.
- Official LT name, baccalaureate ranking wording, WhatsApp username availability test.

## Acceptance criteria
- Invalid JSON or any private field (`phone`, `address`, `postalCode`) fails the build.
- No private data is ever committed to Git history.
