---
id: v1-1-0-decisions
title: v1.1.0 Post-V1 Release Decisions
category: decision
status: active
tags: [release, semver, assets, caching, tooling]
created: "2026-12-28T10:40:04"
updated: "2026-12-28T11:33:06"
---

<!-- compiled_truth -->
## Versioning Strategy

The project follows **Semantic Versioning (SemVer) 2.0.0** (`MAJOR.MINOR.PATCH`), documented in `docs/versioning-strategy.md` and referenced in `AGENTS.md`.
Post-V1 build task files live at `docs/post-v1/<number>-v<MAJOR.MINOR.PATCH>.md` (with matching private context logs at `docs/private/post-v1/<number>-v<MAJOR.MINOR.PATCH>.md`).

## v1.1.0 Decisions

- **Bump rationale (`1.0.0` → `1.1.0`, `MINOR`):** Backward-compatible enhancements (favicon, optimized assets) alongside content updates and build-tooling fixes, with no breaking changes.
- **Static export caching kept (no ISR):** Both apps use `output: "export"` for Cloudflare, where Next.js server-side ISR is unsupported. Next.js content-hashed `/_next/static/*` assets already handle cache busting between releases, so caching stays unchanged.
- **Cross-app parity for shared changes:** Changes affecting all apps (such as the favicon) must be applied to **every** app (`apps/web/src/app/icon.png` and `apps/resume/src/app/icon.png`), even when Next.js requires per-app files.
- **Profile photo optimization:** Used `sharp` in a temp directory (`/tmp/img-tool`, not added to `package.json`) to resize the raw 609 KB portrait to `512×512` mozjpeg quality 85 (`packages/ui/nour_al_hazzouri_pfp.jpg`, **38.3 KB**) and generate a `64×64` PNG favicon (**10.6 KB**).
- **WhatsApp removed:** Deleted the WhatsApp profile entry from `apps/resume/resume.json` (`basics.profiles`) because the username option is unavailable even when correct.
- **`next-env.d.ts` ignored and untracked:** Added `next-env.d.ts` to `.gitignore` and ran `git rm --cached` on `apps/web/next-env.d.ts` and `apps/resume/next-env.d.ts` to prevent `next dev` / `next build` churn in git.


## Timeline

- time: 2026-12-28T10:40:04
  kind: decision
  summary: Capture SemVer versioning strategy and durable v1.1.0 decisions
  source: created via brain create-page
  affects: [v1-1-0-decisions]

- time: 2026-12-28T10:40:10
  kind: decision
  summary: Record v1.1.0 release decisions and cross-app favicon rule
  source: brain update-truth
  affects: [v1-1-0-decisions]

- time: 2026-12-28T11:33:06
  kind: decision
  summary: "Pinned CI GitHub Actions to full 40-char commit SHAs and enabled pnpm blockExoticSubdeps + trustPolicy: no-downgrade (excluding eslint-import-resolver-typescript@3.10.1 and undici-types@6.21.0); deferred minimumReleaseAge: 10080 until after 2027-01-01."
  affects: [v1-1-0-decisions]
