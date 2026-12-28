---
id: shared-styling-and-fonts
title: Cross-package styling tokens and local fonts
category: decision
status: active
tags: [ui, css, tailwind, fonts]
created: "2026-12-26T16:03:20"
updated: "2026-12-28T10:12:57"
---

<!-- compiled_truth -->
# Cross-package styling tokens and local fonts

- Export design tokens from `packages/ui/package.json` as `"./tokens.css": "./src/tokens.css"` and import via `@nour/ui/tokens.css`.
- Do not use `@/` across packages: `@/` only aliases each app's own `src/`. Tailwind v4 `@source` and `next/font/local` require literal relative paths (`../../../../packages/ui/...`).
- Keep the converted handwriting font at `packages/ui/fonts/nour-handwriting.woff2` (no apostrophe in the filename — an apostrophe breaks CSS string generation in `next/font/local`).


## Timeline

- time: 2026-12-26T16:03:20
  kind: decision
  summary: "Record @nour/ui/tokens.css export, relative path constraint for @source and next/font/local, and handwriting woff2 filename."
  source: created via brain create-page
  affects: [shared-styling-and-fonts]

- time: 2026-12-26T16:03:20
  kind: decision
  summary: "Record cross-package CSS token export, relative path rules, and woff2 font naming."
  source: brain update-truth
  affects: [shared-styling-and-fonts]

- time: 2026-12-28T10:12:57
  kind: decision
  summary: "Pre-V1: added scattered 720x720 lebanon-map.svg background pattern in tokens.css, flex-column .page-column for sticky footer, and rounded-[var(--radius-link)] wrapping for mobile Tag labels"
  affects: [shared-styling-and-fonts]
