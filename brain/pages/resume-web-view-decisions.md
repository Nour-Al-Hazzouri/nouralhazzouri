---
id: resume-web-view-decisions
title: Resume web view and mobile navigation decisions
category: decision
status: active
tags: [resume, ui, navigation, a11y]
created: "2026-12-27T10:25:32"
updated: "2026-12-27T10:25:49"
---

<!-- compiled_truth -->
# Resume web view and mobile navigation decisions

- `apps/resume/src/app/page.tsx` renders 9 ordered sections (`top`, `summary`, `experience`, `education`, `skills`, `certificates`, `languages`, `volunteering`, `projects`) from `loadResume()`, omitting empty sections from both page and navigation.
- No photo is rendered on the resume page; `<SkipLink />` is wired in `apps/resume/src/app/layout.tsx` and `SiteNavigation` (`MySitesPopover`, `SectionRail`, `IndexPill`) is wired with `currentSite="resume"`.
- Languages display names only on the web view (fluency and EF SET score are PDF-only); certificates show `"Verify"` only when `url` is present.
- `aiLevel` tags match `apps/web` wording (`Hand-built with AI help` / `AI-built from my specification`) and are omitted when `none`.
- Placeholder handwritten `note` props sit above each section below `top` until final wording is chosen.
- `packages/ui/src/navigation/IndexPill.tsx` constrains the mobile menu with `max-h-[calc(100dvh-5.5rem-env(safe-area-inset-bottom))] overflow-y-auto overscroll-contain` and locks `document.body.style.overflow = "hidden"` while open so scrolling inside the menu does not scroll the main page.


## Timeline

- time: 2026-12-27T10:25:32
  kind: decision
  summary: Record resume web view section rules and IndexPill mobile scroll fix.
  source: "feat/resume (resume/03-web-view)"
  affects: [resume-web-view-decisions]

- time: 2026-12-27T10:25:49
  kind: decision
  summary: "Capture resume web view layout rules, placeholder section notes, and IndexPill scroll fix."
  source: brain update-truth
  affects: [resume-web-view-decisions]
