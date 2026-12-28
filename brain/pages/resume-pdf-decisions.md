---
id: resume-pdf-decisions
title: Resume ATS PDF renderer decisions
category: decision
status: active
tags: [resume, pdf, react-pdf, ats]
created: "2026-12-27T10:44:13"
updated: "2026-12-28T10:12:57"
---

<!-- compiled_truth -->
# Resume ATS PDF renderer decisions

- `apps/resume/src/components/ResumePdf.tsx` renders a separate, single-column, ATS-friendly `@react-pdf/renderer` document (Helvetica/Helvetica-Bold, standard section headings, no icons/photos/tables/multi-column grids).
- `apps/resume/src/app/resume.pdf/route.ts` calls `ResumePdf({ resume })` directly to satisfy `renderToBuffer`'s `ReactElement<DocumentProps>` type.
- All links use short clickable `<Link>` labels (`mailto:` email, `LinkedIn`, `GitHub`, `WhatsApp`, `Portfolio`, `Verify`, `Live Demo`, `Repository`) instead of raw URLs.
- PDF is web-dev tailored: `Freelance / PC Technician` and `IT support` skills use `inPdf: false` in `apps/resume/resume.json` (kept on the web view).
- No hard page break before `Skills`; content flows naturally across 2 pages (Page 1: Header, Summary, Experience, Education, Skills, Certificates; Page 2: Languages, Volunteering, Projects).


## Timeline

- time: 2026-12-27T10:44:13
  kind: decision
  summary: "Record ATS-friendly PDF layout, clickable links, and web-dev filtering rules."
  source: "feat/resume (resume/04-pdf-renderer)"
  affects: [resume-pdf-decisions]

- time: 2026-12-27T10:44:21
  kind: decision
  summary: "Capture PDF layout, clickable link labels, and web-dev tailoring decisions."
  source: brain update-truth
  affects: [resume-pdf-decisions]

- time: 2026-12-28T10:12:57
  kind: decision
  summary: "Pre-V1: switched ResumePdf to read FEATURED_PROJECTS from @nour/ui so web and PDF featured lists cannot drift"
  affects: [resume-pdf-decisions]
