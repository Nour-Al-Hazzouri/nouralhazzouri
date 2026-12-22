# Portfolio Projects Content

> Scope: the actual projects: per-repo decisions and the data for each project entry. Not in scope: the selection criteria, outcomes, labels, and entry structure (those are in `portfolio-projects-context.md`), page design (`web-app-context.md`, `shared-design-context.md`).
> Last updated: 2026-12-22. **TBD** = undecided or not yet told by Nour. **Unverified** = not checked against a source. **Proposed** = suggested, not confirmed.
> Source data: `portfolio_repos.json`, an export of 30 public GitHub repos made with gh-cli. It has name, description, languages by bytes, last update, live URL, repo URL, and topics. It has no README, commit, contributor, fork, or private-repo data.

---

## 1. Decisions per repo (30 public repos)

| Repo | Outcome | Category | Note |
|---|---|---|---|
| `majorly` | Feature | Personal | Solo full-stack project |
| `techtalks-pharmy-nextjs-g` | Feature | Internship | Team project; demo no longer hosted |
| `odin_battleship` | Feature | The Odin Project | Live; capstone of the JavaScript course |
| `donation-platform` (GiveLeb) | List | Internship | Team project; no demo |
| `jezdan` | List | Personal | AI-built; used daily; live |
| 19 `odin_*` repos | Group | The Odin Project | Foundations entry |
| `techtalks-next.js-assignments` | Group | The Odin Project | Bootcamp assignments, inside the Foundations entry |
| `text-formatter` | Omit | | Experiment; Nour does not want it listed |
| `my-notes` | Omit | | Linked as the Notes site, not a project |
| `next.js-template`, `webpack-merge` | Omit | | Tooling templates |
| `my-portfolio` | Omit | | Replaced by this site; archived publicly once the new site is live |

- Featured: Majorly, Pharmy, Battleship (same three as the resume).
- Private repos exist and are not listed.
- Future entry: this ecosystem itself, if it is open-sourced as planned. Label and context: **TBD**.

## 2. Entries

Fields as defined in `portfolio-projects-context.md`, section 5.

### Majorly (Feature)
- Repo: `majorly`. Context: Personal. Built after the internship project, as a full-stack project Nour built entirely alone.
- What it is: a short assessment that recommends college majors matching a person's results, for people who struggle to choose a major.
- Data: imported from large public sources rather than entered by hand. Source names and licenses: **TBD** (check whether attribution is required).
- Database: Supabase (free plan). Deployed on Netlify (front end) and Render (back end).
- Repo languages: PHP, Blade, TypeScript, CSS, JavaScript, Dockerfile, Shell. Framework names: **TBD**.
- Build method: AI-built from my specification (`full`). Nour's role: solo.
- Public wording: state that the backend is completely AI-written. Do not add a statement that Nour cannot explain it, and do not suggest backend knowledge.
- Internal note: Nour can explain the general concept, not how the backend works.
- Deployed and was functional; mentioning the deployment is fine.
- Now: the Supabase database is paused (free plan, inactivity); it can be resumed. Netlify front-end state: **Unverified**. No live link until tested. Wording on the page: **TBD**.
- Free-plan pausing: Supabase pauses free projects after low activity over 7 days. Reports from December 2026 give a 1-year window to resume from the dashboard (one docs page still says 90 days), so check the date shown in the dashboard. Keep a database backup plus a seed or import script.

### Pharmy (Feature) (repo `techtalks-pharmy-nextjs-g`)
- Context: Internship (TechTalks, Next.js G team). Team project. Nour submitted it.
- What it does: map-based platform for finding nearby pharmacies that stock a medicine.
- Repo languages: TypeScript, PHP, Blade, CSS, JavaScript, Dockerfile.
- Was deployed and functional: front end on Netlify, back end and database (PostgreSQL) on Render (free). Mentioning the deployment is fine.
- Now: the Render database was deleted when the free trial ended (expected), so **no demo currently works**. The front end is still on Netlify; whether it loads is **Unverified**.
- Build method: AI-built from my specification (`full`). Nour's contribution: led a team of five, planned sprints, directed AI-assisted development and integration.
- Public wording: state that the backend is completely AI-written. Do not add a statement that Nour cannot explain it, and do not suggest backend knowledge.
- Internal note: Nour can explain the general concept, not how the backend works.

### Battleship (Feature) (repo `odin_battleship`)
- Context: The Odin Project, capstone of the JavaScript course. Live demo exists.
- Build method: Hand-built with AI help. About 80% written by hand; AI helped complete the rest. Logic and decisions are Nour's, and he gave AI precise instructions.
- Stack: HTML, CSS, JavaScript.

### GiveLeb (List) (repo `donation-platform`)
- Repo description: a full-stack donation platform connecting donors with individuals or organizations in need, built around transparency, security, and community.
- Context: Internship (first TechTalks program, 2025-07 to 2025-08). Team project; Nour led a team of five and the front end.
- Build method: AI-built from my specification (`full`).
- No demo link. Do not mention deployment on any public page.
- Stack: Next.js, Tailwind CSS, shadcn/ui, Laravel, MySQL.
- Repo languages: TypeScript, PHP, Blade, CSS, JavaScript, Dockerfile, Shell.

### Jezdan (List) (repo `jezdan`)
- Context: Personal. A simple, mobile-first, offline expenses tracker in USD and LBP. Live demo exists.
- Build method: AI-built from my specification (`full`). The idea, requirements, and testing are Nour's. He uses it daily. It was posted on LinkedIn; no one else is known to use it, so the entry must not claim other users.
- Stack: HTML, CSS, JavaScript.

### Foundations (Group)
- One entry covering 19 Odin Project exercises plus the TechTalks Next.js bootcamp assignments repo. Battleship is listed separately.
- Foundations repos (19 Odin): `odin_recipes` (live), `odin_landing`, `odin_sign-up-form`, `odin_admin-dashboard`, `odin_rock-paper-scissors`, `odin_etch-a-sketch`, `odin_calculator`, `odin_tictactoe`, `odin_restaurant-page`, `odin_library`, `odin_form-validation`, `odin_todo-list` (live), `odin_weather`, `odin_testing-practice`, `odin_recursion`, `odin_linked-lists`, `odin_hash-map`, `odin_bst`, `odin_knight-travails`. Plus `techtalks-next.js-assignments`.
- Purpose: show foundations in HTML, CSS, JavaScript, and data structures without a long list on the main page.
- Whether the page says many of these were written by hand: **TBD** (Nour confirms per repo).

## 3. Not listed (details)

- `text-formatter`: an experiment (a text formatter with no back end and no AI).
- `my-notes`: the Quartz notes site. The Notes site is linked from My sites instead.
- `next.js-template`, `webpack-merge`: setup templates.
- `my-portfolio`: archived publicly once the new site is live.

## 4. Open items

- Majorly's framework names and data source names and licenses.

## 5. Sources

- Supabase free-plan pausing: https://supabase.com/docs/guides/platform/pausing-projects
