# Portfolio Projects Context (`nouralhazzouri.com/projects`)

> Scope: the general structure and hierarchy of the portfolio's projects: selection criteria, outcomes, how each project is labeled, how an entry is built, and the rules for demos and exclusions. Not in scope: the actual projects and their details (kept in `portfolio-projects-content.md`), how the projects pages look and behave (`web-app-context.md`, `shared-design-context.md`), hosting, or the resume's content. Last updated: 2026-12-22. **TBD** = undecided. **Unverified** = not checked against a source. **Proposed** = suggested, not confirmed. Companion file: `portfolio-projects-content.md` holds the per-project data and decisions.

---

## 1. Purpose and principles

* The portfolio is a curated view. GitHub is the full archive and is linked from the site.
* Goal: show real hands-on work and solid foundations, without a long list a recruiter must go through one by one.
* Everything is described honestly: what was done solo, what was a team effort, and what AI wrote.
* Private repos are never listed.

## 2. Selection criteria

A project gets its own entry only if it passes all five tests:

1. **It works or can be run:** a live demo, or clear run steps in the README. A dead link is never shown (section 6).
2. **It can be explained honestly:** what it does, what Nour did, and what AI did. AI-written parts are stated as AI-written and never presented as his knowledge.
3. **It goes beyond a tutorial:** a feature or decision of one's own, or a real context (internship, team, real user).
4. **It adds a distinct skill signal** that other listed projects do not already show.
5. **It is presentable:** README starting with what it is, and a commit history that shows work over time.

Basis: portfolio guidance from hiring-side articles (section 9). These are practitioner opinions, not controlled research.

## 3. Hierarchy: outcomes

Each repo gets exactly one outcome, ordered from most to least prominent:

| Outcome | Meaning | Where it appears |
| --- | --- | --- |
| **Feature** | Passes all five and is the strongest work | The featured slots on `/projects` |
| **List** | Passes all five but is smaller or overlaps | "Show all projects" browser |
| **Group** | Works but is basic or course-derived | One combined grouped entry |
| **Omit** | Broken, unfinished, duplicate, an experiment, tooling, or cannot be explained | GitHub only, or nowhere |

* Size guide: roughly 8 to 12 entries in total at most, with the grouped entry counting as one.
* An AI-built project may be featured if it is labeled and meets criterion 2.
* Each entry belongs to one category in the browser (categories are defined in `web-app-context.md`).

### Grouped entry rules

* One entry that groups many small course exercises, so the recruiter sees breadth without scrolling a long list.
* It states the count and that the repos are course exercises, and it presents them as a table: repo name, one line, link, and a live link where one exists.
* A capstone or standout course project may be shown separately instead of inside it.

## 4. How each project is labeled (agreed)

The build-method tag has three levels, stored as `aiLevel` here and in the resume data.

| Label | Meaning |
| --- | --- |
| **By hand** (`none`) | The shipped code was written by hand. AI was used only for questions, explanations, or review. |
| **Hand-built with AI help** (`partial`) | Most of it was written by hand. AI completed or fixed parts from specification. Logic and decisions are owned and fully explainable. |
| **AI-built from my specification** (`full`) | AI wrote the code from idea and instructions. Direction, testing, and usage/maintenance are owned. |

* The resume uses the same field and labels.
* Every entry also has a one-line statement of personal contribution.
* Labels are always shown as text, never by color alone.

## 5. Structure of an entry

Fields follow the project-page layout in `web-app-context.md`. A field not yet provided is marked TBD and is never invented.

| Field | Content |
| --- | --- |
| Name and repo | Display name and repository link |
| Outcome and category | From section 3 and the category list |
| Context | Project context category |
| What it is | One or two sentences |
| My role | Solo, or specific role in a team |
| Build method | One of the three labels in section 4 |
| Stack and technologies | Technologies in the project; the build-method label shows who wrote the code |
| Skills | What the project shows |
| Links | Live preview, repository, or a status line (section 6) |
| Notes | Anything a visitor needs, for example data sources and their attribution |

## 6. Projects without a working demo

* A dead link is never shown. The entry states the status in one line instead (for example, indicating that hosting expired or is paused).
* The README of each featured or listed repo explains what it is and how to run it locally.
* A project that depends on a free service that pauses or expires should have a backup and a way to re-create its data, so it can be restored.
* Whether visitors can request a demo (for example by email): **TBD**.
* Wording of the status line: **TBD**.

## 7. Exclusion rules

* Experiments judged not worth showing.
* Tooling and setup templates.
* Sites that already have their own place in the ecosystem (linked via site navigation instead of listed as projects).
* Superseded portfolios (archived publicly once the new site is live).
* Private repos.

*(All specific repos mapped to each outcome and exclusion rule are maintained in `portfolio-projects-content.md`.)*

## 8. Open items

* How featured projects are swapped later.
* Wording of the demo-status line and whether demo requests are offered.

## 9. Sources

* Quality over quantity, and job descriptions as a guide: https://www.codecademy.com/resources/blog/how-to-make-projects-portfolio-no-work-experience
* 3 to 5 projects: https://www.designgurus.io/answers/detail/how-many-projects-should-i-have-in-my-portfolio-as-a-software-engineer
* Three deep projects vs. many shallow ones: https://www.fueler.io/blog/3-project-portfolio-rule-deep-projects-vs-12-shallow-projects
* Tutorial clones and the Profy.dev survey: https://scrimba.com/articles/how-to-build-a-web-developer-portfolio-that-gets-you-hired/amp/
* To-do and weather apps, 55-second review: https://www.frontendmentor.io/articles/how-to-get-programming-job-2026
* What hiring managers check first: https://dev.to/pickuma/portfolio-strategy-for-2026-surviving-the-ai-generated-noise-filter-4oj3
* AI transparency in portfolios: https://thenewstack.io/how-ai-changes-developer-portfolios/
* One-line AI disclosure: https://www.artech.com/blog/ai-assisted-portfolio-credibility/
* "Did you verify it": https://pub.towardsai.net/your-ai-portfolio-isnt-missing-projects-it-s-missing-proof-5d738b74995b