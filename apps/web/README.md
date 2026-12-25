# `@nour/web`

Static Next.js app for `nouralhazzouri.com` deployed via Cloudflare Workers static assets.

## Cloudflare Workers Builds Settings

- **Root directory:** `apps/web` (or repo root using `--filter @nour/web`)
- **Build command:** `pnpm --filter @nour/web build`
- **Assets directory:** `./out` (configured in `wrangler.jsonc`)
- **Watch paths (include):**
  - `apps/web/**`
  - `packages/**`
