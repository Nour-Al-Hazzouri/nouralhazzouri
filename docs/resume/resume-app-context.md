# Resume App Context (`resume.nouralhazzouri.com`)

> Scope: general concept of the `resume` app: how it is written (data file), rendered (web view + PDF), and structured as a page. Not in scope: the resume's actual content (kept in `resume-content-context.md`), visual UI, code. Last updated: 2026-12-22. **TBD** = undecided. **Unverified** = not checked against a source. Parent project: personal ecosystem of Next.js apps on subdomains of `nouralhazzouri.com`.

---

## 1. Naming and identifiers (standard forms)

| Use | Form |
| --- | --- |
| Domain | `nouralhazzouri.com` |
| Real name | Nour Al Hazzouri |
| Username | `nour_al_hazzouri` |

* Some platforms force variants (dashes instead of underscores, etc.) because of their own policies. The three forms above are the standard.
* Subdomains: `resume.nouralhazzouri.com`, `notes.nouralhazzouri.com`; landing + portfolio at `nouralhazzouri.com`.
* First name is "Nour", not "Noor".

## 2. Role of this app

* `resume` holds what Nour has earned and what he can do (experience, education, skills, certificates, languages, volunteering, contact). `web` (portfolio) holds projects in detail; `resume` shows at most a short curated subset linking to the portfolio: Odin Battleship, Pharmy, Majorly.
* Monorepo (see `nour-ecosystem-project-context.md`, section 3). Apps never import directly from each other.
* Hosting: **Cloudflare** for every app. Vercel is not used; Netlify was rejected.
* Constraints: free/open-source tooling only; limited DSL internet; Lebanon cost context.
* Build order: monorepo and `web` first, then an early build-time PDF test, then `resume`, then design polish.

## 3. Scope of the app

1. **Public web view**: a designed, navigable presentation of the full resume (not a plain page).
2. **PDF download**: an ATS-friendly CV generated from the same data.
3. **Editing by commit**: the data is a JSON file in the repo. No admin page, no backend.

One resume, one dataset. No per-role generator, no public DOCX, no per-field visibility flags.

## 4. Writing: data

### Data model

* Format: **JSON Resume schema v1.0.0** (https://docs.jsonresume.org/schema). Custom fields are allowed but other tools may ignore them, so keep them few and shallow.
* Sections used: `basics`, `work`, `volunteer`, `education`, `skills`, `certificates`, `languages`, `projects` (curated subset only). Unused for now: `awards`, `publications`, `interests`, `references`.
* Rules: dates in ISO 8601 (`YYYY-MM`); empty `endDate` = ongoing; expected graduation goes in `endDate`; one `work` entry per role/program.
* Custom field `aiLevel` on projects and work entries: `none`, `partial` or `full`. Same field and meaning as the portfolio (`portfolio-projects-context.md`, section 4).
* Custom field `inPdf` (boolean, Proposed): marks entries left out of the PDF.
* `skills`: category `name` + `keywords`. No proficiency `level`.
* `certificates`: `name`, `issuer`, `date`, `url` (verification link, if there is one).
* `meta.lastModified` drives the "last updated" indicator; update it by hand with each edit.

### Storage and editing

* One `resume.json` file inside `apps/resume`, committed to the repo and read at build time.
* Edit the file, commit, push; Cloudflare rebuilds. Git history is the version history and backup.
* **Build-time rule:** validate the file and fail the build on a schema error or if `basics.phone`, `location.address` or `location.postalCode` is present. This check runs after a push, so it does not keep a value out of Git history: check before committing.

## 5. Rendering

One dataset, separate renderers:

```
resume.json (validated at build)
   ├── web view renderer   (designed, navigable)
   ├── PDF renderer        (separate ATS template)
   └── the JSON file itself
```

* The web view and the PDF never share a layout. An ATS parses the PDF, not the web page.
* **Web view**: static HTML generated at build time.
* **PDF**: generated at build time and served as a static file (**test early**). Single column, real text, standard section headings, simple formatting. Test by copying the PDF text into a plain document and checking the order. Maximum 2 pages.
* Both renderers output public-safe data only.

## 6. Page structure (the design of the page itself)

Based on the approved preview (`resume-preview.html`, a structure mockup only). Theme, colors, fonts, and exact copy are not part of this section.

### Agreed

* **One page.** A resume does not need multiple pages; it is one long page with one section per resume section, but it must be a designed page, not a plain document that looks like a PDF.
* **Navigation follows `shared-design-context.md` section 6:** "My sites" button (top right, popover), section rail (left, wide screens), Index pill with upward sheet (small screens). No standard navbar. Pages and sections are never mixed in one list.
* **Section list passed to the shared navigation** (rail, pill, and sheet use the same list, in this order): Top, Summary, Experience, Education, Skills, Certificates, Languages, Volunteering, Featured projects.
* Every section has a stable `id` (`top`, `summary`, `experience`, `education`, `skills`, `certificates`, `languages`, `volunteering`, `projects`), a real URL fragment, and `tabindex="-1"` so focus moves to it after a section link is followed.
* The current section is highlighted as the page scrolls; the pill shows the current section name.
* The first screen identifies Nour at once and shows the PDF download button without scrolling.
* Sections are separated by dividers; content stays in a single centered reading column with a limited line length.
* Section headings carry a short handwritten-font note above the title (decorative, `aria-hidden`), per the handwritten-font rules in the shared file. The note wording is **TBD**.
* Navigation is in-page only. No animation between apps.

### Section content pattern (what each section contains and how it is categorized)

| Section | Contents | Presentation |
| --- | --- | --- |
| Top (header) | Short handwritten greeting, name (page title), role label + city and region, contact row, note line | Name is the largest text. Contact row: **Download PDF** (primary), Email, LinkedIn, GitHub, WhatsApp username link, Portfolio (when live) |
| Summary | The summary text from `resume-content-context.md` | Plain paragraph. Must match actual contribution (section 8) |
| Experience | One entry per role/program: title, organization, dates, 2-4 outcome-focused bullets | Entry heading, muted meta line (`organization, dates`), bullet list. AI label shown where `aiLevel` is not `none` |
| Education | One entry per qualification: degree, institution, dates (expected graduation in `endDate`) | Entry heading + muted meta line, no bullets |
| Skills | Grouped by category (`skills[].name`), each with its `keywords` | Category subheading, then keywords as **tags** (pill list). No proficiency level |
| Certificates | Name, issuer, date, verification link | Entry heading + meta line with a "Verify" link |
| Languages | Language names only on the web page; the PDF also shows fluency and the EF SET score | Tag list |
| Volunteering | Role, organization, dates | Entry heading + meta line |
| Featured projects | Curated subset: title, one-line description, AI label, link to the full write-up on the portfolio | Entry heading, one line, link to `nouralhazzouri.com`. Odin Battleship, Pharmy, Majorly |
| Footer | "Last updated" date from `meta.lastModified` | Muted text |

* Text hierarchy: page title (name) > section title > entry heading > muted meta line > body. Handwritten font only for the short accents, never for entries or body text.
* Empty sections are not rendered (and drop out of the navigation list).
* The preview used placeholder content for everything except name, role direction, region, and education. Skill categories "Frontend" and "Tools" were placeholders.
* Preview limitations, not decisions: the PDF button and contact links were not wired; the "AI-assisted" wording is a placeholder.

### Photo

* Not on the resume page (it is limited to the landing page hero on `web`) and not on the PDF. Proposed; **confirm** before building.

### Constraints for the navigation design

* Visible text labels, not icon-only or hover-only controls.
* Keyboard operable with visible focus states; respects `prefers-reduced-motion` (WCAG 2.2).
* A separate pattern for mobile (the rail does not fit narrow screens); the page works down to 250-300 px with no horizontal scrolling.
* Animate only `transform` and `opacity`.
* Look, typography, colors: follow `shared-design-context.md` (tokens in `packages/ui`).

## 7. Privacy model (decided)

* Public view and public PDF contain **no phone number and no street address**. Neither is ever stored on the site.
* Location is shown at region level (North Governorate / North Lebanon, Lebanon). The city (Tripoli) is shown.
* Public contact: professional email, LinkedIn, GitHub, and a **WhatsApp username link** (`wa.me/<username>`).
* WhatsApp username facts (WhatsApp help and blog, Meta business docs):
  * With a username enabled, people who do not already have the number saved see the username, not the number. Existing contacts who have the number still see it.
  * **Unverified** leak scenarios: Nour messaging someone first from his number; what a recruiter sees after saving him as a contact.
  * The optional username key: a public key defeats its purpose; no key means anyone with the link can message him.
  * Planned link: `wa.me/nour_al_hazzouri`. Availability on his account is **Unverified**. The link must be tested from a second phone that does not have his number saved.
* Fallback if the test shows any number leak: remove the link and show "phone available on request" with email prominent. This is a one-field change.
* The full CV with phone and address stays private. Nour maintains it himself, outside the repo (e.g., as DOCX), and sends it directly to employers; role-tailored versions are made there.

## 8. Content integrity principles

* Main skill categories list only technologies Nour has used hands-on (exception, his decision: Next.js, which he is still learning). Technologies seen only in AI-written work go under "Used with AI assistance", and only if Nour can explain them. AI-written backend technologies he cannot explain are not listed as skills.
* Work built with AI-generated code is flagged with `aiLevel`; wording elsewhere (summary, experience descriptions) must match his actual contribution.
* The resume content itself is handled in a separate session and file.

## 9. Technical risks and checks

* Build-time PDF generation with Next.js static export: untested.
* The repo may be public, so the data file is public too.
* Custom-domain DNS requirement on Cloudflare: **Unverified**.

## 10. Sources

* JSON Resume schema: https://docs.jsonresume.org/schema
* WhatsApp usernames: https://faq.whatsapp.com/1561101675623754/ and https://blog.whatsapp.com/its-time-to-reserve-your-whatsapp-username
* Meta business docs (username/BSUID behavior): https://developers.facebook.com/documentation/business-messaging/whatsapp/business-scoped-user-ids
* Cloudflare Workers limits: https://developers.cloudflare.com/workers/platform/limits/
* Next.js static exports: https://nextjs.org/docs/app/guides/static-exports
