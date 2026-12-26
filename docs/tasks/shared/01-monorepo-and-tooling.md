# Shared 01: Monorepo Tooling & Test Baseline

## Goal
Set up shared linting, formatting, TypeScript config (`packages/config`), **Jest** (unit tests), and **Playwright** (E2E tests) at the monorepo level.

## Read only
- `docs/PRD.md` (sections 3–4)
- `package.json`, `pnpm-workspace.yaml`, `packages/config/package.json`

## Sub-tasks
- [x] Add shared TypeScript base config (`tsconfig.base.json`) in `packages/config` and extend it in `apps/web`, `apps/resume`, and `packages/ui`.
- [x] Configure ESLint (flat config) and Prettier at the root; expose root scripts (`lint`, `format`, `test`, `test:e2e`).
- [x] Install and configure **Jest** for unit tests (TypeScript support, workspace-friendly).
- [x] Install and configure **Playwright** for E2E tests against static `./out` builds (Chromium only to minimize DSL download size; note any extra browser install before running).
- [x] Verify `packages/ui` exports raw TypeScript cleanly and `transpilePackages: ['@nour/ui']` is set in each Next.js app.

## Acceptance criteria
- `pnpm lint` and root scripts resolve cleanly.
- Jest config runs a smoke unit test when invoked.
- Playwright config targets static exported `./out` directories cleanly.
- No Vercel/Netlify/paid tooling introduced.
