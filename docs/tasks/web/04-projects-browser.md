# Web 04: Projects Browser (`/projects` & `/projects/[category]`)

## Goal
Build the `/projects` and `/projects/[category]` pages with featured projects, the `"Show all projects (N)"` toggle, compact wrapping category chips, and expandable project rows.

## Read only
- `docs/landing/web-app-context.md` (sections 4–8)
- `docs/landing/portfolio-projects-context.md` (sections 3–6)

## Sub-tasks
- [ ] Create `/projects` route (`apps/web/src/app/projects/page.tsx`) with `"Back to home"` link, Featured section (Majorly, Pharmy, Battleship cards linking to their project pages), and `"All projects"` section.
- [ ] Create `/projects/[category]` static route with `generateStaticParams` and `dynamicParams = false` that renders the same browser opened on that category.
- [ ] Build `"Show all projects (N)"` disclosure button (`aria-expanded`, `aria-controls`): reveals category browser in place, switches label to `"Hide all projects"`, selects first category and updates URL to `/projects/<category>`; hiding returns URL to `/projects`.
- [ ] Build compact wrapping `Chip` switcher (short label only, no count inside chip, no horizontal scroll, `aria-current="page"` on active chip).
- [ ] Render status line below chips (`role="status"`): e.g. `"Showing The Odin Project: 4 projects"`.
- [ ] Build expandable project rows (`ExpandableRow`): subtitle shows stack + build method label; expanded details show summary, skills, stack, links (or one-line status if no live demo), and `"Open project page"` link.
- [ ] Render the `group` entry as a clean table of course exercises (repo name, one line, repo link, optional live link).

## Acceptance criteria
- Direct load of `/projects/<category>` shows that category expanded.
- Browser Back/Forward works cleanly between `/projects` and `/projects/<category>`.
- No rejected UI patterns used (no filters, dropdowns, horizontal-scroll strips, or pagination).
