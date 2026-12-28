---
id: testing-strategy
title: "Testing stack: Jest and Playwright"
category: decision
status: active
tags: [testing, jest, playwright, stack]
created: "2026-12-22T13:23:55"
updated: "2026-12-28T10:12:57"
---

<!-- compiled_truth -->
# Testing stack: Jest and Playwright

- **Unit testing:** Jest (Zod schemas, privacy gates, data selectors, helpers, component logic).
- **End-to-end testing:** Playwright against static exported `./out` builds (routing, navigation, keyboard-only operation, 250 px viewport reflow, `prefers-reduced-motion`). Prefer Chromium only to limit DSL download size.
- Run tests when requested by Nour or in dedicated test tasks (`docs/tasks/*/0*-tests.md`).


## Timeline

- time: 2026-12-22T13:23:55
  kind: decision
  summary: Decided Jest for unit tests and Playwright for end-to-end tests across the monorepo.
  source: created via brain create-page
  affects: [testing-strategy]

- time: 2026-12-22T13:24:15
  kind: decision
  summary: Record Jest for unit testing and Playwright for end-to-end testing.
  source: brain update-truth
  affects: [testing-strategy]

- time: 2026-12-26T16:03:19
  kind: note
  summary: "Added baseline Jest unit/SSR tests in tests/unit/ using react-dom/server without jsdom or @testing-library/react; interactive and Playwright checks remain deferred until apps/web renders @nour/ui components."
  source: "feat/shared-ui (abf0646)"
  affects: [testing-strategy]

- time: 2026-12-26T20:45:37
  kind: decision
  summary: "Override lane-development no-self-testing rule in AGENTS.md: run all relevant checks and tests on every code addition or modification, report findings, and fix/report any errors."
  source: AGENTS.md
  affects: [testing-strategy]

- time: 2026-12-26T20:57:33
  kind: note
  summary: "Added Jest schema/selector tests (tests/unit/projects.test.ts) and Playwright E2E suite (tests/e2e/web.spec.ts); all 17 Jest unit tests and 10 Playwright web E2E tests pass."
  source: "feat/web-landing (web/06-web-tests)"
  affects: [testing-strategy]

- time: 2026-12-27T10:57:47
  kind: decision
  summary: "Added resume Jest unit suite (tests/unit/resume.test.ts) and Playwright E2E suite (tests/e2e/resume.spec.ts); all 51 unit + 20 E2E tests pass."
  source: "feat/resume (resume/06-resume-tests)"
  affects: [testing-strategy]

- time: 2026-12-28T10:12:57
  kind: decision
  summary: "Pre-V1: added .github/workflows/ci.yml (lint, unit tests, builds, Playwright e2e on pushes/PRs to dev and PRs to main) and tests/unit/assets.test.ts"
  affects: [testing-strategy]
