# Resume 05: Cloudflare Config & Watch Paths (`apps/resume`)

## Goal
Configure `apps/resume` for static deployment to `resume.nouralhazzouri.com` on Cloudflare Workers static assets.

## Read only
- `docs/PRD.md` (section 4)
- `docs/general/nour-ecosystem-project-context.md` (sections 3–4)

## Sub-tasks
- [ ] Create `apps/resume/wrangler.jsonc` matching `apps/web/wrangler.jsonc` (`name: "nour-resume"`, `assets.directory: "./out"`, `not_found_handling: "404-page"`).
- [ ] Confirm `apps/resume/next.config.ts` sets `output: 'export'`, `images: { unoptimized: true }`, and `transpilePackages: ['@nour/ui']`.
- [ ] Add custom `apps/resume/src/app/not-found.tsx` matching the dark theme.
- [ ] Document Cloudflare dashboard watch paths (`apps/resume/**`, `packages/**`) so only relevant pushes trigger rebuilds.

## Acceptance criteria
- `pnpm --filter @nour/resume build` outputs `apps/resume/out/` including `index.html` and `resume.pdf`.
- Config matches Cloudflare Workers static assets format with no server adapter.
