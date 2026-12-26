---
id: projects-browser-routing
title: Projects browser client-side URL sync under static export
category: decision
status: active
tags: [web, routing, static-export, projects]
created: "2026-12-26T20:31:23"
updated: "2026-12-26T20:57:33"
---

<!-- compiled_truth -->
# Projects browser client-side URL sync under static export

- `/projects` and `/projects/[category]` share `apps/web/src/components/ProjectsBrowser.tsx`, with `/projects/[category]` pre-rendered via `generateStaticParams` and `dynamicParams = false`.
- Toggling `"Show all projects (N)"` / `"Hide all projects"` and switching category `Chip`s updates the URL via `window.history.pushState` and syncs state on `popstate`, avoiding full reloads or lost client state under Next.js static export while preserving Browser Back/Forward.
- Build-method display labels (`By hand`, `Hand-built with AI help`, `AI-built from my specification`) live once in `apps/web/src/data/labels.ts` and are reused across the browser and detail pages.


## Timeline

- time: 2026-12-26T20:31:23
  kind: decision
  summary: "Use history.pushState + popstate for /projects and /projects/<category> switching and shared aiLevel label mapping."
  source: "feat/web-landing (web/04-projects-browser)"
  affects: [projects-browser-routing]

- time: 2026-12-26T20:31:31
  kind: decision
  summary: "Document pushState + popstate routing for /projects and shared AI_LEVEL_LABELS mapping."
  source: brain update-truth
  affects: [projects-browser-routing]

- time: 2026-12-26T20:57:33
  kind: decision
  summary: "Enabled trailingSlash: true in apps/web/next.config.ts so Next.js static export emits index.html per route directory (fixes static servers serving directory listings for /projects/*)."
  source: "feat/web-landing (web/06-web-tests)"
  affects: [projects-browser-routing]
