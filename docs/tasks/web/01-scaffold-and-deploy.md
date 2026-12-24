# Web 01: Static Export & Cloudflare Deploy (`apps/web`)

## Goal
Verify `apps/web` builds cleanly as a Next.js static export (`output: 'export'`) and is configured for Cloudflare Workers static assets.

## Read only
- `docs/PRD.md` (sections 4, 11 — milestone 1)
- `docs/general/nour-ecosystem-project-context.md` (sections 3–4)
- `apps/web/next.config.ts`, `apps/web/wrangler.jsonc`

## Sub-tasks
- [ ] Confirm `apps/web/next.config.ts` sets `output: 'export'`, `images: { unoptimized: true }`, and `transpilePackages: ['@nour/ui']`.
- [ ] Confirm no Server Actions, cookies, ISR, or Next config redirects/headers exist.
- [ ] Verify `apps/web/wrangler.jsonc` has `"assets": { "directory": "./out", "not_found_handling": "404-page" }` and matches the PRD.
- [ ] Add a minimal custom `apps/web/src/app/not-found.tsx` (matching dark theme once `packages/ui` exists).
- [ ] Document Cloudflare dashboard watch paths (`apps/web/**`, `packages/**`) so only relevant pushes trigger rebuilds.

## Acceptance criteria
- `pnpm --filter @nour/web build` outputs `apps/web/out/`.
- `nouralhazzouri.com` serves the static build (manual verification by Nour if DNS/deploy requires dashboard access).
