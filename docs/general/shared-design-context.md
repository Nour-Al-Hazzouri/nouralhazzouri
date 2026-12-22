# Shared Design Context (all apps of `nouralhazzouri.com`)

> Scope: design decisions shared by every app in the ecosystem: theme, typography, page and section structure, shared components, the site-wide navigation system, the mobile baseline, continuity between apps, and shared accessibility rules. Not in scope: the pages, content, and layout of any single app (each has its own file), hosting, or repository layout (see `nour-ecosystem-project-context.md`).
> Last updated: 2026-12-22. **TBD** = undecided. **Unverified** = not checked against a source. **Measured** = computed in a session with the WCAG formula.
> Parent project: personal ecosystem of Next.js apps on subdomains of `nouralhazzouri.com`.

---

## 1. How this file is used

- A decision belongs here only if it applies to more than one app. Anything about one app's pages, content, or layout goes in that app's own file (`web-app-context.md`, `resume-app-context.md`, and so on).
- Each app file may add details but must not contradict this file. A change that affects every app is made here first.
- Shared code lives in `packages/ui` (components, design tokens). Apps never import from each other.
- The visual reference is the live prototype https://mx5syr76fp2oo.kimi.page/ (theme, navigation, section style, components). Its text and projects are placeholder; its look is the agreed theme described below.
- Any decision marked **TBD** must be settled before it is built into `packages/ui`.

## 2. Theme (agreed)

Dark mode only. A light theme is not planned. Values come from the preview and are the agreed starting tokens; they live in `packages/ui` as CSS variables.

### Color tokens

| Token | Value | Use |
|---|---|---|
| `--bg` | `#13161b` | page background |
| `--panel` | `#1b1f26` | raised surfaces: cards, navigation panels, chips |
| `--hover` | `#262c35` | hover state and current-item background (name not final) |
| `--line` | `#2d343f` | borders and dividers |
| `--text` | `#ece9e2` | body text and headings |
| `--muted` | `#a9afb9` | secondary text |
| `--accent` | `#f0c05a` | focus ring, current-item marker, primary button, handwritten text, link underlines |

- **Measured contrast** (WCAG relative luminance): text on background 14.95, on panel 13.63; muted on background 8.22, on panel 7.49, on hover 6.37; accent on background 10.7, on panel 9.75; dark text (`--bg`) on accent 10.7. All text pairs exceed 4.5:1.
- `--line` on `--bg` is only 1.45:1. It is fine for decorative dividers and card edges. A border that is the only thing identifying a control (for example a form field or checkbox) needs at least 3:1 (WCAG 1.4.11, not re-checked in this session). No such control exists yet; define a stronger border token before building one.
- State is never shown by color alone: the current item is also bold and carries a marker bar or a thicker border.

### Shape and surfaces

| Element | Radius |
|---|---|
| Links in lists, rail items | 8 px |
| Cards, My sites button, expandable rows | 12 px |
| Popover and sheet panels | 14 px |
| Pills (buttons, chips, tags, Index pill) | fully round (999 px) |
| Round photo | 50% |

- Surfaces are flat: 1 px `--line` border, no shadows.
- Focus ring (every interactive element): 3 px solid `--accent`, offset 3 px.
- Skip link: `--accent` background, `--bg` text, appears at the top left when focused.

### Motion
- Smooth scrolling for section jumps, off when `prefers-reduced-motion` is set. All animations and transitions are also disabled under reduced motion.
- Panels fade in over 0.16 s while sliding about 6 to 8 px toward their final position (down from the My sites button, up from the Index pill).
- Rule: animate only `transform` and `opacity`. Known exception in the preview: the rail's current-section line animates its `width` (0.2 s). Build it with `transform` (`scaleX`) instead.

## 3. Typography (agreed)

| Role | Font | Where |
|---|---|---|
| Readable text | Atkinson Hyperlegible, 400 and 700, fallback `system-ui` | Body text, headings, navigation links, buttons |
| Handwritten accent | Nour's own font (`my_handwriting.ttf`), fallback `"Segoe Print", cursive` | Short, large, decorative text only |

- **Scale (preview values):**
  - Body 1.0625 rem (17 px), line height 1.65.
  - Page heading `h1`: `clamp(2.2rem, 6vw, 3.4rem)` on a landing screen; `clamp(1.8rem, 5vw, 2.4rem)` on inner pages.
  - Section heading `h2`: 1.9 rem, bold, line height 1.15.
  - Card or item title `h3`: 1.15 rem (1.4 rem on a large card); sub-heading 1.25 rem.
  - Rail labels 0.92 rem. Tags 0.85 rem.
  - Lead paragraph: `--muted`, max width 34 rem.
- **Handwritten font rules:**
  - Allowed uses: the small note above a section heading (1.5 rem, `--accent`, rotated -2 deg), group headings inside navigation panels (1.6 rem, `--accent`), and one-off annotations (for example 2.4 rem, rotated about -7 deg).
  - Never for body text, navigation links, buttons, or anything read in bulk.
  - Glyph coverage: letters, digits, and basic punctuation only. It has no `<`, `>`, `[`, `]`.
  - Text stays real text so screen readers read it. Decorative SVG next to it uses `aria-hidden="true"`.
- **Font delivery** (limited DSL): `woff2`, `font-display: swap`, one file shared across apps if the cache allows (**Unverified**). The preview loads Atkinson Hyperlegible from Google Fonts. Self-hosted through `next/font` (Proposed). The `.ttf` needs converting to `woff2` (a tool with Brotli support; not available in the Claude sandbox used so far).

## 4. Page and section structure (agreed)

### Page
- One centered column: `max-width: 46rem`, side padding 1.5 rem. Side padding reduced to 1 rem below roughly 400 px: **Proposed**.
- Below 1000 px, extra bottom padding (about 5 rem) so the Index pill never covers content.

### Section
Every content section has the same anatomy, in this order:

1. Optional **handwritten note** above the heading: a few words in the handwritten font (for example "things I've built").
2. **Heading** (`h2`), regular font, bold.
3. **Lead paragraph**: one or two sentences in `--muted`.
4. **Content**: cards, lists, text, or components from section 5.

Rules:
- Vertical rhythm: 5 rem padding above, 3 rem below, minimum height 78 vh, so one section fills most of the screen and the section rail highlights clearly.
- The first screen of a page may be a taller, centered intro (full viewport height) instead of this anatomy.
- On inner pages (pages inside an app, such as a single project's page): top padding 5.5 rem to clear the fixed My sites button; sections inside them use 2 rem padding and no minimum height.
- Each section is a `<section>` with a stable `id`, labeled by its heading (`aria-labelledby`), focusable programmatically (`tabindex="-1"`, no visible outline on the section itself). Scroll offset 1 rem.
- Inner pages start with a "Back to ..." text link or a breadcrumb (section 5), then the `h1`.

## 5. Shared components (agreed visual style)

- **Primary button:** `--accent` background, `--bg` text, bold, pill, min height 44 px, padding 0.5 rem 1.1 rem. Hover: lighter accent (`#f5cd74`).
- **Secondary button:** transparent, 1 px `--line` border, `--text`, pill, same size. Hover: `--hover` background.
- **Text link:** inherits text color, underlined with `--accent` (offset 4 px).
- **Card:** `--panel` background, 1 px `--line` border, 12 px radius, padding 1 rem 1.25 rem. Title is a link (`h3`), description in `--muted`. A large card uses padding 1.4 rem 1.5 rem and a 1.4 rem title. Cards sit in a grid with 1 rem gap.
- **Tag** (label, not interactive): pill, 1 px `--line` border, 0.85 rem `--muted` text, padding 0.05 rem 0.7 rem. A highlighted tag uses an `--accent` border and `--text` color. Tags are always text, never color alone.
- **Chip** (interactive pill used as a link): `--panel` background, 1 px `--line` border, padding 0.3 rem 0.8 rem, pill. Hover: `--hover`. Current: `--accent` border, `--hover` background, bold, `aria-current`. Minimum height 44 px (touch-target rule in section 6; the preview's 38 px is superseded).
- **Expandable row:** a full-width button (`--bg` background, 1 px `--line` border, 12 px radius, bold title, optional muted subtitle) with a `+` that turns into `−` in `--accent`. Uses `aria-expanded` and `aria-controls`; content is hidden when closed. Opened content: a definition list with bold terms and muted values.
- **Breadcrumb:** inline list, `--muted`, items separated by `/`, current item `aria-current="page"`.

## 6. Site-wide navigation (agreed)

Two separate controls, each with one job. No standard navbar.

| Control | Job | Where |
|---|---|---|
| **My sites** | Go to another app in the ecosystem | Button fixed at the top right, opens a small popover |
| **Section rail** | Jump between sections of the current page | Thin fixed rail on the left, always visible, screens ≥1000 px |
| **Index pill** | Same job as the rail on smaller screens | Pill fixed at the bottom center, opens a sheet upward, screens <1000 px |

- Pages and sections are never combined in one list on any screen size.
- Opening one panel closes the other.
- Preview value (not final): breakpoint 1000 px for rail vs. pill.
- Reference: `preview-3-top-and-bottom.html` shows the navigation on its own; https://mx5syr76fp2oo.kimi.page/ shows it in context. Final code is built in `packages/ui`.

### Visual specification
- **My sites button:** 16 px from the top and right edges, `--panel` background, 1 px `--line` border, 12 px radius, bold 0.95 rem label "My sites" after a 16 px 3-by-3 dot icon filled with `--accent`, min height 44 px.
- **My sites popover:** opens below the button (8 px gap), right-aligned, 260 px wide, `--panel`, 1 px `--line` border, 14 px radius, padding 0.9 rem. Group heading in the handwritten font (1.6 rem, `--accent`). Links: padding 0.55 rem 0.7 rem, 8 px radius, hover `--hover`. Current link: `--hover` background, a 3 px `--accent` bar on the left, bold.
- **Section rail:** 20 px from the left edge, vertically centered, not full height. Each item is a short 14 px by 2 px line (`--line`) followed by a 0.92 rem `--muted` label. Hover: label turns `--text`. Current: label `--text` and bold, line grows to 30 px and turns `--accent`. Labels are always visible text.
- **Index pill:** 14 px above the bottom edge (plus the device safe area), centered, width up to 320 px (never wider than the screen minus 24 px), `--panel`, 1 px `--line` border, fully round, min height 44 px. Content: bold "Index", the current section name in `--muted`, and a `+` (becomes `−` when open) in `--accent`.
- **Index sheet:** opens upward above the pill (8 px gap), same width, `--panel`, 14 px radius, padding 0.9 rem, handwritten group heading, links styled like the popover.
- **Stacking:** My sites button and the Index pill sit above page content; the rail sits just below them.

### My sites popover (behavior)
- Lists: home and portfolio (`nouralhazzouri.com`), Resume, Notes. The current site is marked.
- Links to other subdomains are plain links with a full page load. Nothing is shared between apps.
- One shared list in `packages/ui`, so adding or renaming an app is a single edit. Whether the `notes` link shows before that app exists: **TBD**.

### Sections (rail and Index pill, behavior)
- Each app passes its own section list as props.
- The current section is highlighted as the page scrolls. The pill shows the current section name; whether to keep the name on the pill: **TBD**.
- Every section has a stable `id` and a real URL fragment, so section links are shareable.

### Behavior and accessibility rules
- Use the **disclosure pattern**: a button with `aria-expanded` and `aria-controls`, and a panel that is non-modal (no focus trap). Do not use `role="menu"` or `role="menuitem"`.
- Closed panels are hidden from keyboard and screen readers (`hidden` attribute).
- `Esc` closes an open panel and returns focus to its button. Enter and Space activate buttons.
- Mark the current site with `aria-current="page"` and the current section with `aria-current="true"`.
- Each group of links is its own `<nav>` with an accessible name.
- Links to other subdomains carry a screen-reader-only note saying they open a different site.
- After a section link is followed, focus moves to that section (`tabindex="-1"` on sections).
- Visible text labels on all controls. No icon-only or hover-only controls. Touch targets at least 44 px.
- A "Skip to content" link is the first focusable element.
- Respect `prefers-reduced-motion`. Animate only `transform` and `opacity`.
- Scroll tracking: `IntersectionObserver`. The CSS-only approach (`scroll-target-group`, `:target-current`) is an optional enhancement; browser support: **Unverified**.
- On small screens the bottom pill must not hide page content (extra bottom padding) and must clear the phone's bottom bar (safe-area inset). Behavior next to the Safari toolbar on iPhone: **Unverified**, test on a real device.

## 7. Mobile baseline (agreed)

- Links will mostly be opened on phones, so the mobile experience is the primary target and must be flawless.
- Narrowest supported width: **250 to 300 px**. This is stricter than the 320 CSS px reflow baseline in WCAG 1.4.10. Test at 250 px.
- No horizontal scrolling of the page or of any component (tab strips, rows of buttons).
- A control must not take a large share of the first screen before content appears. Lists that grow with every added item are not acceptable.
- Switching between views or pages takes one tap where possible.
- Side padding below roughly 400 px reduced from 1.5rem to 1rem: **Proposed**, not confirmed.

## 8. Continuity between apps (agreed meaning of "smooth")

- "Smooth" means continuity, not animation: after moving to another subdomain, the visitor continues with the same navigation, in the same places, behaving the same way.
- Achieved by building the navigation once in `packages/ui` and using it in every app.
- Animated transitions between subdomains are not possible: cross-document view transitions work only for same-origin navigations, and subdomains are different origins.
- Optional speed-up: prefetch links to the other apps. Cross-origin prerender needs an opt-in header from the target; whether Cloudflare allows setting it: **Unverified**.

## 9. Open items

- `woff2` conversion of the handwritten font.
- Stronger border token for any future form control (`--line` is 1.45:1).
- Side padding of 1 rem on narrow screens (Proposed).
- Final token names in `packages/ui` (for example `--hover`).
- Real-device test of the bottom pill (iPhone and Android).
- Whether `notes` is listed in My sites before it exists.
- What each app lists in the section rail and Index pill is decided in that app's file.

## 10. Sources

- WAI-ARIA disclosure navigation: https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation
- Menubar vs. disclosure for site navigation: https://www.w3.org/WAI/ARIA/apg/example-index/menubar/menubar-navigation.html
- Hidden navigation is less discoverable: https://adrianroselli.com/2016/01/avoid-the-hamburger-menu-for-desktop-layouts.html
- Link + disclosure navigation: https://adrianroselli.com/2019/06/link-disclosure-widget-navigation.html
- Table of contents benefits: https://nngroup.com/articles/table-of-contents
- Navigation guidance (Yale): https://usability.yale.edu/web-accessibility/articles/navigation
- Scrollspy and `aria-current`: https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/scrollspy?hl=en
- CSS-only scrollspy: https://sarasoueidan.com/blog/css-scrollspy
- Hiding content and accessibility: https://kb.iu.edu/d/arwj
- Reflow and horizontal scrolling: https://www.w3.org/WAI/WCAG22/Understanding/reflow
- Cross-document view transitions (same-origin only): https://developer.chrome.com/docs/web-platform/view-transitions/cross-document
- Speculation Rules API: https://developer.mozilla.org/en-US/docs/Web/API/Speculation_Rules_API
