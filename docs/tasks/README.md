# Project Task Index

Tasks are split by app/layer so each AI session reads only the files it needs and never exhausts its context window.

## Folder Structure

| Folder | Scope | Order |
| --- | --- | --- |
| [shared/](./shared/) | Monorepo tooling, `packages/config`, `packages/ui`, fonts, Jest & Playwright baseline | 1 (interleaved with `web/01` and `resume/01`) |
| [web/](./web/) | `apps/web` — `nouralhazzouri.com` (landing + portfolio) | 2 |
| [resume/](./resume/) | `apps/resume` — `resume.nouralhazzouri.com` (web view + PDF) | 3 |
| [notes/](./notes/) | `apps/notes` — `notes.nouralhazzouri.com` (scoped last) | 4 |

## Recommended Execution Order

1. `web/01-scaffold-and-deploy.md` — validate static export and Cloudflare setup early
2. `resume/01-pdf-spike.md` — validate build-time PDF generation early (before building full resume)
3. `shared/01-monorepo-and-tooling.md` — ESLint, Prettier, `packages/config`, Jest, Playwright baseline
4. `shared/02-design-tokens-and-fonts.md`
5. `shared/03-ui-primitives.md`
6. `shared/04-ui-navigation.md`
7. `shared/05-ui-tests.md`
8. `web/02-project-data-and-schema.md`
9. `web/03-landing-page.md`
10. `web/04-projects-browser.md`
11. `web/05-project-detail-page.md`
12. `web/06-web-tests.md`
13. `resume/02-schema-and-data.md`
14. `resume/03-web-view.md`
15. `resume/04-pdf-renderer.md`
16. `resume/05-cloudflare-config.md`
17. `resume/06-resume-tests.md`
18. `notes/01-scope-and-spike.md` (only after `web` and `resume` are complete)

## Testing Policy

- **Unit testing:** **Jest** (schemas, data validation, privacy gate, helpers, component logic).
- **End-to-end testing:** **Playwright** (static build verification, navigation, keyboard-only operation, 250 px viewport reflow, `prefers-reduced-motion`, direct route loading & Back button).
- Testing is run only when requested by Nour or inside the dedicated test tasks; do not self-test repeatedly on unrelated edits.

## Rules for Every Task

- Follow [../branching-strategy.md](../branching-strategy.md) — one branch per feature (not per prompt); commit and push only when requested by Nour.
- Follow [../PRD.md](../PRD.md) constraints: no backend, static export only, free/open-source only, pnpm, Debian Linux, limited DSL, no capture media, no Vercel/Netlify.
- Never invent facts, URLs, copy, or private data. Leave `TBD` markers where input from Nour is required.
- Read only the docs listed under **Read only** in each task file.
