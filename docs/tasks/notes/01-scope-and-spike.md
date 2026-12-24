# Notes 01: Scope Document & Fumadocs Spike (`apps/notes`)

> **Do not start until `apps/web` and `apps/resume` are complete.**

## Goal
Scope the `notes.nouralhazzouri.com` Quartz rebuild in its own dedicated context document and run a small spike on the first candidate stack (`Fumadocs` + `fumadocs-obsidian`).

## Read only
- `docs/PRD.md` (sections 10, 11 — milestone 6)
- `docs/general/nour-ecosystem-project-context.md` (section 5.3)

## Sub-tasks
- [ ] Create `docs/notes/notes-app-context.md` defining routes, markdown folder location, publishing rules (no teacher slides/PDFs without permission), and parity targets with the current Quartz site (wikilinks, callouts, backlinks, graph, search).
- [ ] Spike `Fumadocs` with `fumadocs-obsidian` in a temporary branch/prototype: verify static export compatibility, wikilinks, and callouts.
- [ ] Document feasibility of backlinks, graph, and client-side search under static export (all currently **Unverified**).
- [ ] Integrate `packages/ui` navigation (`My sites`, tokens, fonts) once the stack decision is approved by Nour.
- [ ] Break implementation into small task files (`docs/tasks/notes/02-...`) after scope approval.

## Acceptance criteria
- Written scope document approved by Nour before building `apps/notes`.
- Clear go/no-go finding on `Fumadocs` + `fumadocs-obsidian`.
