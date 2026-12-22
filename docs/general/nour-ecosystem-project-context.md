# Project Context: nouralhazzouri.com Personal Ecosystem

> Purpose: single source of truth for the agreed general concept. Paste or upload this at the start of a new chat so the AI does not need the earlier conversation. Status: general concept agreed; monorepo, no backend. Last updated: 2026-12-22. Facts about third-party limits and prices can change; re-verify before relying on them.

---

## 1. Owner and goal

* Owner: **Nour** (domain: `nouralhazzouri.com`). The name is **Nour**, not "Noor".
* Vocational student in North Lebanon (LT, Software Development), aspiring full-stack web developer. Main framework: **Next.js** (roadmap in progress).
* Goal: instead of a standard single-page portfolio/resume site, build a **small ecosystem of sites on subdomains of one domain**, sharing one codebase and one design system.
* The projects will be built with AI assistance. Long planning before coding is acceptable and wanted.

## 2. Agreed concept

| Address | App | Purpose | Priority |
| --- | --- | --- | --- |
| `nouralhazzouri.com` | `web` | Landing page **and** portfolio (projects, work, links, contact). No separate `portfolio.` subdomain for now. | 1 |
| `resume.nouralhazzouri.com` | `resume` | Resume: public view and PDF download (ATS-friendly template). Data is a JSON file in the repo, edited by commit. | 2 |
| `notes.nouralhazzouri.com` | `notes` | Rebuild of the Quartz notes site as a static Next.js app, reading markdown from a folder in this repo. | Last |

* Design, styling, and per-app details are decided later, in each project's own discussion.
* Possible future idea (not now): a CV template generator.
* Subdomains vs. folders: Google has said neither has a built-in ranking advantage. Subdomains fit because `resume` and `notes` are distinct tools.

## 3. Architecture (decided 2026-12-22)

### No backend

* Every app is a **static export** (`output: 'export'`). No database, no server code, no admin page, no login.
* The **GitHub repo is the data store**: resume JSON, project data and notes markdown are committed files, read at build time. Editing = commit and push. Only people with write access can change them; Git history is the backup and rollback.
* The repo may be **public**. Nothing private is ever committed: no phone number, no street address, no full private CV, no credentials. A commit stays in history even after the file is deleted.
* Reason: Nour builds only what he can verify himself. Backend is revisited after he has learned it.

### Monorepo

```
nouralhazzouri/
  apps/      web/  resume/  notes/(later)
  packages/  ui/  config/
  pnpm-workspace.yaml
```

* pnpm workspace: `pnpm-workspace.yaml` lists `apps/*` and `packages/*`; one install at the root. Apps never import from each other; sharing goes only through `packages/`.
* Each app is its own Cloudflare project with its own root directory and **build watch paths** (include `packages/*`), so a push only rebuilds what changed.
* Turborepo: not needed. It can be added later.
* A package exporting raw TypeScript source must be transpiled by each Next.js app.
* The resume schema lives inside `apps/resume`.

### Stack (Proposed, not yet confirmed)

Next.js 16 (App Router), TypeScript, Tailwind CSS v4, shadcn/ui (used sparingly), Zod for build-time validation, `@react-pdf/renderer` for the PDF at build time (**test early**), `next/font`, pnpm, Node 24 LTS, ESLint, Prettier, Jest. For `notes`, first candidate to test: Fumadocs with `fumadocs-obsidian`.

## 4. Hosting (agreed): Cloudflare for everything

Decided: **Cloudflare** for all apps, serving static files with **Workers static assets** (`assets.directory` = `./out`). No adapter (vinext, OpenNext) is needed for a static export.

Rejected / constraints:

* **Vercel: boycotted. Do not suggest it.** (Next.js itself is fine to use.)
* **Netlify: rejected.** Free plan = 300 credits/month, hard limit; projects pause when credits run out.

Cloudflare facts:

* Static asset requests are free and unlimited. Max 20,000 files per Worker version, 25 MiB per file on Free (checked 2026-12-18).
* Workers Builds free plan: 3,000 build minutes/month, 1 concurrent build (checked 2026-12-22).
* Not verified: exact DNS requirement for custom domains (believed: domain DNS must be on Cloudflare).

## 5. App plans

### 5.1 `web` (landing + portfolio)

* **Static export.** Never paused, no CPU limit.
* Content: who Nour is, what he builds, best projects, contact, links to resume and notes. Must be clear within one screen (recruiters spend seconds).

### 5.2 `resume`

* **Static export.** Details in `resume-app-context.md`; content in `resume-content-context.md`.
* Data: **JSON Resume** (schema v1.0.0) in a file in the repo, validated at build.
* Public view plus an ATS-friendly **PDF generated at build time**.
* Privacy (decided): no phone number and no street address anywhere on the site, in the PDF or in the repo.

### 5.3 `notes`

* Built last. The current Quartz site (wikilinks, backlinks, graph, search) stays live until replaced. Scope it separately.
* Static export; markdown is read from a folder in the monorepo at build time.
* The folder is public: commit only material Nour has the right to publish (not teachers' slides or PDFs without permission).

## 6. Build order

1. Create the monorepo, then `web`, and deploy it to the domain on Cloudflare (validates the setup).
2. Early test: generate a one-page PDF during a static build.
3. `resume` app: data file and validation, public view, PDF.
4. Portfolio content on `web`.
5. `notes` rebuild.

Before step 1: write the PRD (`PRD.md`), covering requirements and the tech stack.

## 7. Risks to remember

* Misconfigured watch paths: unnecessary or missed builds.
* Scope is large for one person who is still learning. Finish `web` and `resume` before starting `notes`.
* Build-time PDF generation is untested with this stack.
* A private value committed to a public repo stays in its history.

## 8. Instructions for any AI using this file

* Be direct and objective; no pleasantries, no praise; include what Nour needs to know, not only what he wants to hear.
* Cite trusted sources and provide resources. State when something is unverified; never guess numbers.
* **Free and open-source only**: no paid software, subscriptions, or time-limited trials. Lebanon context (\~\$1 = 90,000 L.L.).
* **Limited DSL internet**: avoid recommending large downloads and repeated re-fetches.
* **No screenshots, screen recordings, or any capture media.**
* Do not suggest Vercel.
* Monorepo and no backend are decided (section 3). Do not propose a database, server code or admin page unless Nour asks.
* Discuss one app at a time; keep the general concept as defined above unless Nour changes it.

## 9. Sources

* Cloudflare monorepo build setup: https://developers.cloudflare.com/workers/ci-cd/builds/advanced-setups/
* Cloudflare build watch paths: https://developers.cloudflare.com/workers/ci-cd/builds/build-watch-paths/
* Workers Builds limits: https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/
* Workers limits: https://developers.cloudflare.com/workers/platform/limits/
* Next.js static exports: https://nextjs.org/docs/app/guides/static-exports
* JSON Resume schema: https://docs.jsonresume.org/schema
* Netlify credit plans: https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/
* Subdomain vs. subdirectory: https://ahrefs.com/blog/subdomain-vs-subfolder

