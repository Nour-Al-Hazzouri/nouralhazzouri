---
id: ui-package-architecture
title: Shared UI package folder structure
category: decision
status: active
tags: [ui, architecture, packages]
created: "2026-12-26T16:03:20"
updated: "2026-12-28T10:12:57"
---

<!-- compiled_truth -->
# Shared UI package folder structure

Organize `packages/ui/src/` by concern instead of a flat folder:
- `components/` — reusable pure UI primitives (`Button`, `Card`, `Tag`, `Chip`, `ExpandableRow`, `Breadcrumb`, `SkipLink`, `Section`).
- `navigation/` — site-wide navigation UI (`MySitesPopover`, `SectionRail`, `IndexPill`, `SiteNavigation`).
- `hooks/` — React hooks and DOM/focus helpers (`useActiveSection`, `focusSection`).
- `lib/` — framework-agnostic data and helpers (`sites.ts`).

Re-export public symbols from `packages/ui/src/index.ts`.


## Timeline

- time: 2026-12-26T16:03:20
  kind: decision
  summary: "Organize packages/ui/src/ by concern into components/, navigation/, hooks/, and lib/."
  source: created via brain create-page
  affects: [ui-package-architecture]

- time: 2026-12-26T16:03:20
  kind: decision
  summary: "Record packages/ui/src/ separation into components/, navigation/, hooks/, and lib/."
  source: brain update-truth
  affects: [ui-package-architecture]

- time: 2026-12-28T10:12:57
  kind: decision
  summary: "Pre-V1: added SiteFooter (sticky bottom, active-page underline, downward current-site arrow), featured-projects.ts, and assets/lebanon-map.svg synced to both apps' public/ dirs"
  affects: [ui-package-architecture]
