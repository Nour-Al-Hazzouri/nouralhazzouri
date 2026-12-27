# nouralhazzouri

My personal web ecosystem—built to be a simple, honest place that shows who I am, what I've built, and how I work.

Rather than cramming everything into one generic portfolio template, I split my site into focused apps that share the same feel, design tokens, and navigation. Everything here was planned from scratch, discussed with AI, and implemented as an **agentic engineer**—every design decision, specification, review, and final call stayed under my supervision.

---

## Live Sites

- **Home & Portfolio:** [nouralhazzouri.com](https://nouralhazzouri.com)
- **Resume (Web + ATS PDF):** [resume.nouralhazzouri.com](https://resume.nouralhazzouri.com)
- **Notes *(planned)*:** `notes.nouralhazzouri.com`

---

## Project Structure

This is a **pnpm monorepo** keeping both sites and their shared UI in sync:

```text
nouralhazzouri/
├── apps/
│   ├── web/                 # Landing page, curated projects browser, and project detail pages
│   └── resume/              # Resume web view (resume.json) + generated ATS-friendly PDF
├── packages/
│   ├── ui/                  # Shared components, navigation, tokens, fonts, assets, and shared data
│   │   ├── assets/          # Source SVG assets (e.g. lebanon-map.svg)
│   │   ├── fonts/           # Local handwriting font
│   │   └── src/
│   │       ├── components/  # Card, Chip, ExpandableRow, NotFound, Section, SiteFooter, Tag, etc.
│   │       ├── lib/         # Single-source ecosystem config (sites.ts, featured-projects.ts)
│   │       └── navigation/  # SiteNavigation, SectionRail, IndexPill, MySitesPopover
│   └── config/              # Shared TypeScript base configuration
├── tests/
│   ├── unit/                # Jest unit tests (schemas, selectors, shared UI, SVG assets)
│   └── e2e/                 # Playwright end-to-end tests for web and resume
└── .github/workflows/
    └── ci.yml               # Lint, unit tests, production builds, and Playwright e2e
```

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, static exports) + React 19
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4 + shared CSS custom properties (`packages/ui/src/tokens.css`)
- **Validation:** Zod (build-time schema validation for projects and resume data)
- **PDF Generation:** `@react-pdf/renderer` (generates `/resume.pdf` directly from `resume.json` and shared featured projects)
- **Testing & Quality:** Jest, Playwright, ESLint, Prettier
- **Package Manager:** pnpm
- **Hosting:** Cloudflare Workers (static exports)

---

## Key Design Decisions

- **Single source of truth:**
  - Featured projects (`nouralhazzouri`, `Majorly`, `Pharmy`) live once in `packages/ui/src/lib/featured-projects.ts` and feed `apps/web`, `apps/resume`, and the generated PDF—so they never drift apart.
  - Resume content lives in `apps/resume/resume.json`, driving both the web page and the downloadable PDF.
- **Privacy by schema:** `resume.json` is validated with a Zod privacy gate that rejects `phone`, `address`, and `postalCode` even when empty or null.
- **Personal touches:**
  - A dark theme (`#13161b` background, `#f0c05a` warm gold accent) paired with Atkinson Hyperlegible for readability and my own handwritten font strictly for decorative notes and arrows.
  - A subtle scattered background pattern traced from a Lebanon flag pin photo (`packages/ui/assets/lebanon-map.svg`), preserving its colors lightly so it never fights text contrast.
- **Accessible navigation:** Keyboard-friendly `SkipLink`, desktop `SectionRail`, mobile `IndexPill`, `MySitesPopover`, and a sticky shared `SiteFooter` showing where you currently are with a handwritten `"You're currently here"` indicator.
- **Honest AI transparency:** Projects explicitly label how they were built (*By hand*, *Hand-built with AI help*, or *AI-built from my specification*), with skills reflecting what I actually owned on each project (engineering fundamentals vs. planning, prompting, leadership, and supervision).
- **Mobile-first ergonomics:** Compact rounded `Tag` labels that wrap cleanly, tightened vertical section spacing, and a responsive Foundations table that switches to a 2-column layout with stacked `Repo Links` on mobile.

---

## Getting Started

```bash
# Install dependencies
pnpm install

# Run dev servers
pnpm dev:web
pnpm dev:resume

# Build static exports
pnpm build:web
pnpm build:resume

# Checks and tests
pnpm lint
pnpm test
pnpm test:e2e
```

---

## Branching & CI

- `main`: production (protected; receives PRs from `dev`).
- `dev`: staging / integration branch.
- Feature/task branches merge into `dev` via pull request.
- GitHub Actions (`.github/workflows/ci.yml`) runs lint, unit tests, both builds, and Playwright e2e tests on pushes/PRs to `dev` and PRs to `main`.

---

## Connect

- Email: `nour.alhazzouri@tripoli.dev`
- GitHub: [@Nour-Al-Hazzouri](https://github.com/Nour-Al-Hazzouri)
- LinkedIn: [in/nour-al-hazzouri](https://www.linkedin.com/in/nour-al-hazzouri)
