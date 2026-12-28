---
id: web-landing-decisions
title: Web landing page UI and workspace wiring decisions
category: decision
status: active
tags: [web, ui, a11y, responsive]
created: "2026-12-26T17:28:19"
updated: "2026-12-28T10:12:57"
---

<!-- compiled_truth -->
# Web landing page UI and workspace wiring decisions

- Hide the `notes` site until the app exists: pass `includeNotes={false}` to `SiteNavigation` and filter `site.id !== "notes"` in `#site`.
- `SectionRail` reserves `w-[30px]` layout width for its active indicator line (`scale-x-[0.47]` inactive to `scale-x-100` active) so the GPU-only `transform` transition never overlaps the section label.
- Narrow-screen (`250px`) reflow: `.page-column` uses `padding-inline: 1rem` below `400px`, and long hostnames in `#site` use `[overflow-wrap:anywhere]`.
- Keep `packages/ui/nour_al_hazzouri_pfp.png` stripped of non-essential metadata chunks (removed `caBX` / C2PA chunk) so only `IHDR`, `IDAT`, and `IEND` remain.
- Every app consuming `@nour/ui` must declare `"@nour/ui": "workspace:*"` in its `package.json`, and `packages/ui/package.json` declares `react` as `peerDependency` and `react` / `@types/react` as `devDependencies`.


## Timeline

- time: 2026-12-26T17:28:19
  kind: decision
  summary: "Record hiding notes site, SectionRail line width reservation, 250px wrapping, image metadata stripping, and @nour/ui workspace dependencies."
  source: "feat/web-landing (4698099)"
  affects: [web-landing-decisions]

- time: 2026-12-26T17:28:31
  kind: decision
  summary: "Capture landing page decisions: hide notes, SectionRail layout width, 250px overflow fix, stripped profile image, and @nour/ui dependencies."
  source: brain update-truth
  affects: [web-landing-decisions]

- time: 2026-12-28T10:12:57
  kind: decision
  summary: "Pre-V1: replaced #site section with shared SiteFooter, finalized #about copy, removed redundant Portfolio link on resume, and tightened hero/section spacing"
  affects: [web-landing-decisions]
