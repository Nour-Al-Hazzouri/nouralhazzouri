---
id: shared-not-found-page
title: Shared themed NotFound component in packages/ui
category: decision
status: active
tags: [ui, shared, 404, theme]
created: "2026-12-27T10:57:47"
updated: "2026-12-27T10:57:52"
---

<!-- compiled_truth -->
# Shared themed NotFound component in packages/ui

- `packages/ui/src/components/NotFound.tsx` provides a framework-agnostic 404 page component shared by `apps/web/src/app/not-found.tsx` and `apps/resume/src/app/not-found.tsx` (uses `<a>` rather than `next/link`).
- Initial design matches the dark theme using existing tokens (`--accent`, `--text`, `--muted`, `font-handwriting`, `buttonClasses("primary")`) with a handwritten `"oops, wrong turn"` accent, large `404`, decorative SVG underline, heading, message, and back link; customizable later via props (`title`, `note`, `message`, `href`, `linkLabel`).


## Timeline

- time: 2026-12-27T10:57:47
  kind: decision
  summary: Share dark-themed NotFound component with handwritten accent across web and resume apps.
  source: "feat/resume (resume/05-cloudflare-config)"
  affects: [shared-not-found-page]

- time: 2026-12-27T10:57:52
  kind: decision
  summary: Record shared NotFound component architecture and usage in web and resume apps.
  source: brain update-truth
  affects: [shared-not-found-page]
