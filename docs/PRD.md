# PRD: nouralhazzouri.com Personal Ecosystem

Version 1.0, 2026-12-22. Owner: Nour Al Hazzouri.

**Status words.** **Decided** (default for anything unmarked) · **Proposed** = suggested, not confirmed by Nour · **TBD** = undecided, ask · **Unverified** = not checked or tested.

**How to read this document.** This PRD is the entry point and master index for the project. Detailed specs, content, and reasoning live in the smaller files under `docs/general/`, `docs/landing/`, and `docs/resume/` (mapped in section 16). Follow only the file(s) relevant to your current task. If a detail differs between this PRD and a linked file, flag the difference to Nour.

---

## 1. Rules for any AI working on this project

Full rules live in [nour-ecosystem-project-context.md](./general/nour-ecosystem-project-context.md) (section 8). In short: no backend, free/open-source only, pnpm, Debian Linux, limited DSL, no capture media, no Vercel/Netlify, never invent facts, discuss one app at a time.

## 2. Product overview

| Address                     | App           | Purpose                          | Order |
| --------------------------- | ------------- | -------------------------------- | ----- |
| `nouralhazzouri.com`        | `apps/web`    | Landing page and portfolio       | 1     |
| `resume.nouralhazzouri.com` | `apps/resume` | Web resume and PDF CV            | 2     |
| `notes.nouralhazzouri.com`  | `apps/notes`  | Rebuild of the Quartz notes site | 3     |

Owner, audience, goal, and non-goals: see [nour-ecosystem-project-context.md](./general/nour-ecosystem-project-context.md) (sections 1–2).

## 3. Architecture

No backend, GitHub repo as data store, privacy constraints, and pnpm monorepo layout: see [nour-ecosystem-project-context.md](./general/nour-ecosystem-project-context.md) (section 3).

PRD-only implementation note: Tailwind CSS v4 needs an `@source` entry pointing at `packages/ui`.

## 4. Technical approach (Proposed)

See [nour-ecosystem-project-context.md](./general/nour-ecosystem-project-context.md) (sections 3–4) for hosting rationale and Cloudflare free-plan limits.

| Need       | Choice                                            |
| ---------- | ------------------------------------------------- |
| Framework  | Next.js 16 (App Router, latest patch), TypeScript |
| Styling    | Tailwind CSS v4 with CSS variables                |
| Components | shadcn/ui, sparingly (Base UI is its default)     |
| Data       | Typed TypeScript files; `resume.json`             |
| Validation | Zod at build time                                 |
| PDF        | `@react-pdf/renderer` at build time               |
| Fonts      | `next/font/google` and `next/font/local`          |
| Quality    | ESLint, Prettier, Jest                            |
| Runtime    | Node 24 LTS                                       |

**Static export constraints:** no Server Actions, cookies, ISR, redirects or headers from Next config (use Cloudflare `_headers` / `_redirects` if needed); `images: { unoptimized: true }`; dynamic routes need `generateStaticParams` and `dynamicParams = false`.

**Hosting config (`apps/web/wrangler.jsonc`):**

```jsonc
{
  "name": "nour-web",
  "compatibility_date": "2026-12-22",
  "assets": { "directory": "./out", "not_found_handling": "404-page" },
}
```

## 5. Design system (`packages/ui`)

All tokens, shape, focus, motion, typography (`Atkinson Hyperlegible` + `Nour Al Hazzouri's handwritten font.ttf`), layout, components, navigation (`My sites`, section rail, Index pill), disclosure pattern, accessibility, and mobile baseline (250 px min width) live in:

→ [shared-design-context.md](./general/shared-design-context.md)

Visual prototype: https://mx5syr76fp2oo.kimi.page/ · Font file: [Nour Al Hazzouri's handwritten font.ttf](./Nour%20Al%20Hazzouri's%20handwritten%20font.ttf) (convert to `woff2` with Debian `woff2` / `woff2_compress`).

## 6. `web` app requirements

Routes, landing page, hero, projects page, category switcher, expandable rows, project page, tags, and rejected UI options:

→ [web-app-context.md](./landing/web-app-context.md)

Proposed category slugs: `internship`, `the-odin-project`, `personal`.

## 7. Portfolio content rules and entries

- **Rules** (selection criteria, outcomes, `aiLevel` labels, entry structure, demo rules, exclusions): → [portfolio-projects-context.md](./landing/portfolio-projects-context.md)
- **Data** (per-repo decisions for all 30 public repos, Majorly, Pharmy, Battleship, GiveLeb, Jezdan, Foundations, omitted repos): → [portfolio-projects-content.md](./landing/portfolio-projects-content.md)

PRD-only TypeScript shape and repo base:

```ts
type ProjectEntry = {
  slug: string;
  name: string;
  outcome: "feature" | "list" | "group";
  category: "internship" | "the-odin-project" | "personal";
  summary: string;
  role: string;
  aiLevel?: "none" | "partial" | "full"; // omitted for the group entry
  stack: string[];
  skills: string[];
  repoUrl?: string;
  liveUrl?: string;
  status?: string;
  notes?: string;
  dates?: string;
};
```

Repo base: `https://github.com/Nour-Al-Hazzouri/`.

## 8. `resume` app requirements

Page structure, section order/IDs, `resume.json` schema/validation/privacy rules, WhatsApp research, and PDF spec:

→ [resume-app-context.md](./resume/resume-app-context.md)

PRD-only implementation note: proposed PDF route is `app/resume.pdf/route.ts` with `export const dynamic = 'force-static'` (**Unverified: test first**).

## 9. Resume content

Basics, verbatim summary, experience, education, skills, certificates, languages, volunteering, featured projects, PDF page split, and supporting research:

→ [resume-content-context.md](./resume/resume-content-context.md)

## 10. `notes` app (scope later)

See [nour-ecosystem-project-context.md](./general/nour-ecosystem-project-context.md) (section 5.3). First candidate to test: Fumadocs with `fumadocs-obsidian` (wikilinks, callouts); backlinks, graph, and search approach are **Unverified**.

## 11. Milestones and acceptance criteria

| #   | Milestone                            | Done when                                                                                                           |
| --- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| 1   | Monorepo and one-page `web` deployed | Build passes; domain serves it; watch paths rebuild only what changed                                               |
| 2   | PDF spike                            | A static build outputs a PDF whose copied text reads in the right order                                             |
| 3   | `packages/ui`                        | Design spec met: keyboard only, 250 px, reduced motion, one real phone                                              |
| 4   | `web` complete                       | All routes work when opened directly and with Back; no dead links                                                   |
| 5   | `resume` complete                    | Invalid or private data fails the build; PDF is at most 2 pages; `pdftotext` order correct (Debian `poppler-utils`) |
| 6   | `notes`                              | Scoped in its own document first                                                                                    |

## 12. Risks

See [nour-ecosystem-project-context.md](./general/nour-ecosystem-project-context.md) (section 7), [resume-app-context.md](./resume/resume-app-context.md) (section 9), and [portfolio-projects-content.md](./landing/portfolio-projects-content.md) (Majorly Supabase pausing). Key reminders: PDF static build is untested; finish `web` and `resume` before `notes`; watch paths must be exact; public repos retain history; free services pause or delete data; public text must clearly state what AI wrote.

## 13. Open items

**Needed from Nour before launch:** hero photo; landing page text; `my_handwriting.ttf` → `woff2`; TechTalks certificate URLs; EF SET URL and CEFR level; Champion dates; WhatsApp test; baccalaureate ranking wording; test of the Pharmy and Majorly front ends.

**Can wait:** official LT name; "Used with AI assistance" wording; project page final text; Majorly data sources and frameworks; short category labels; Notes link before launch; pill section name; demo-request wording; swapping featured projects.

**To confirm:** the Proposed stack (section 4) before milestone 1.

## 14. Changing this document

Change the relevant doc (or this PRD for milestones/stack) first, then the code. Record date and reason. Re-check prices, limits and versions before relying on them.

## 15. References

Topic-specific sources live at the bottom of each linked file. Additional PRD-level references:

- shadcn Base UI default: https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default
- react-pdf compatibility: https://react-pdf.org/compatibility
- ATS tips (MIT): https://capd.mit.edu/resources/make-your-resume-ats-friendly/

## 16. Documentation map

| File                                                                              | Covers                                          |
| --------------------------------------------------------------------------------- | ----------------------------------------------- |
| [general/nour-ecosystem-project-context.md](./general/nour-ecosystem-project-context.md) | Concept, architecture, hosting, AI rules        |
| [general/shared-design-context.md](./general/shared-design-context.md)                   | Design system, typography, navigation, a11y     |
| [landing/web-app-context.md](./landing/web-app-context.md)                               | Landing and projects pages, rejected UI options |
| [landing/portfolio-projects-context.md](./landing/portfolio-projects-context.md)         | Selection rules, `aiLevel`, entry schema        |
| [landing/portfolio-projects-content.md](./landing/portfolio-projects-content.md)         | Per-repo decisions and project entries          |
| [resume/resume-app-context.md](./resume/resume-app-context.md)                           | Resume app, privacy, WhatsApp research          |
| [resume/resume-content-context.md](./resume/resume-content-context.md)                   | Resume content, PDF split, research             |
