# Web App Context (`nouralhazzouri.com`)

> Scope: the landing page and portfolio app (`apps/web`): its pages and URLs, landing page content, hero, projects pages, category switcher, tags, and project entries. Not in scope: theme, fonts, the site-wide navigation system, the mobile baseline, and continuity between apps (all in `shared-design-context.md`); hosting and repository layout (in `nour-ecosystem-project-context.md`); the resume app (in `resume-app-context.md`).
> Last updated: 2026-12-22. **TBD** = undecided. **Unverified** = not checked against a source. **Preview** = behavior seen in the preview file, not final.
> Parent project: personal ecosystem of Next.js apps on subdomains of `nouralhazzouri.com`.

---

## 1. Role of this app

- Landing page and portfolio at `nouralhazzouri.com`. There is no separate `portfolio.` subdomain.
- The landing page explains what the website is and who Nour is. Projects live on their own pages.
- `web` holds projects in detail. The resume holds what Nour has earned and can do, and shows at most a short curated subset of projects that link back here.
- Static export (see the ecosystem file). Priority 1 in the build order.
- Everything shared (theme, fonts, navigation behavior, mobile rules) comes from `shared-design-context.md` and is not repeated here.

## 2. Pages and URLs

| URL | Page |
|---|---|
| `/` | Landing page |
| `/projects` | Projects: featured projects first, then a "Show all projects" button |
| `/projects/<category>` | The projects page with the browser already open on that category |
| `/projects/<category>/<project>` | One project's page |

- Every category and every project has a real URL, so links can be shared and the Back button works.
- Moving between these pages stays inside the app (no full reload).

## 3. Landing page

- **No projects on the landing page.** It covers: what this website is, who Nour is, and a basic introduction.
- A button (or similar link) leads to `/projects`. In the preview it is in the hero ("See my projects").
- Sections in the preview (names are placeholders): Home (hero), About me, About this site. "About this site" lists the three sites (home and portfolio, resume, notes). The section rail and Index pill list these three sections.
- Copy is placeholder. Nour writes the final text.

### Hero
- A round photo in the center of the first screen. Which photo: **TBD**.
- A handwritten "This is me!" with a hand-drawn arrow pointing at the photo, **on every screen size**: beside the photo on wide screens; above the photo with the arrow pointing down on narrow screens (layout switch at 700 px in the preview).
- The text is real text in the handwritten font. The arrow is a decorative SVG (`aria-hidden="true"`). The photo needs descriptive `alt` text.
- Name as the page heading, one line describing Nour's role and region below it.

## 4. Projects page (`/projects`)

- **Featured projects first:** Majorly, Pharmy, Battleship.
- Below them, an "All projects" heading and a **"Show all projects (N)" button**. It reveals the category browser in place (no reload) and turns into "Hide all projects". It has `aria-expanded` and `aria-controls`.
- On reveal, the first category is selected and the address becomes `/projects/<category>`. Hiding returns the address to `/projects`.
- Opening a category URL directly shows the page with the browser already open on that category.
- A "Back to home" link sits at the top.
- Section rail and Index pill (preview): list the page's two sections, "Featured" and "All projects". What they list here, and hiding them on a single project's page: **TBD**.

## 5. Categories and the switcher

- Categories (may grow): Internship, The Odin Project, Personal.
- **Switcher:** compact wrapping chips, one per category, a **short label** in each chip, no count inside the chip, no horizontal scrolling. One tap switches category.
- Each category needs a short label and a full name (preview: "Odin" and "The Odin Project").
- A line below the chips shows the full name and count, for example "Showing The Odin Project: 4 projects" (announced to screen readers with `role="status"`).
- The current chip has `aria-current="page"`. Selecting a chip updates the list and the address without a reload.
- Chip visual style and its 44 px minimum height are in `shared-design-context.md`.
- Chip text must stay readable at 250 px wide (the narrowest supported width in the shared file).

## 6. Project entries and project pages

- In the category list, each project is an expandable row: title, stack and how it was built as a subtitle. Expanding shows the details and an "Open project page" link.
- **Details:** what it is, skills, technologies, links. Links are a live preview and a repository. Private repos are never listed; a project without a working demo shows a one-line status instead of a dead link.
- A project's own page shows: breadcrumb (Home, Projects, project name), title, tags, the same details, and a "Back to projects" link. Returning keeps the category the visitor was browsing open.
- Final wording and content of each project page: **TBD**.

## 7. Tags

- Three independent axes on every project, shown as visible text tags:

| Axis | Values (preview) |
|---|---|
| Stack | HTML/CSS/JavaScript, Next.js |
| How it was built | By hand, Hand-built with AI help, AI-built from my specification |
| Context | Internship, The Odin Project, Personal |

- The two AI labels are always shown as text and also highlighted, never by color alone.
- Meanings: `portfolio-projects-context.md`, section 4 (`aiLevel`: `none`, `partial`, `full`), shared with the resume.

## 8. Rejected options (do not re-propose without a new reason)

- Projects on the landing page: the landing page stays about the site and Nour.
- Filters across stack, how built, and context: too much interface for the number of projects.
- Plain list: no categorization.
- Groups with "show more" inside each group: too much scrolling.
- Dialog with tabs for browsing projects: no URL per project.
- Category switcher as stacked list: grows with every category.
- Category switcher as dropdown, or select with a Show button: too many taps.
- Category switcher as horizontal scroll, previous/next stepper, bottom tab bar, or chips collapsed to one row: rejected after testing.
- Classic numbered pagination: not previewed, not wanted for this project size.

## 9. Reference previews

Downloaded HTML files, provided as examples whenever needed. They are mockups: the look follows `shared-design-context.md`, while the text, photo, and projects are placeholder.

- https://mx5syr76fp2oo.kimi.page/: landing page, projects page, and project page (the most current prototype).
- `preview-8-category-switcher-v2.html`: the category switcher comparison; compact chips are variant 1.

## 10. Open items

- Which photo goes in the hero.
- Final text for the landing page sections and the hero line.
- Short label for each category.
- What the rail and Index pill list on the projects page, and hiding them on a single project's page.
- Final content of a single project page.

## 11. Sources

No sources specific to this app. Navigation, accessibility, and continuity sources are listed in `shared-design-context.md`.
