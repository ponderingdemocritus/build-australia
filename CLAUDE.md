# Build Australia - Agent Notes

## Deployment

- **Hosting**: Cloudflare Pages
- **Production branch**: `master` (NOT `main`)
- **Production URL**: `build-australia.pages.dev`
- **Deploy command**: `cd client && D1_DATABASE_ID=<production-d1-database-id> npm run deploy:production`
- Using `--branch=main` or any other branch creates a **preview** deployment only
- Build before deploying: `npm run build` from `client/`
- MUST deploy from `client/` directory so wrangler picks up `client/functions/` (Pages Functions for R2 image serving)
- `D1_DATABASE_ID` must be the real Cloudflare D1 database UUID so the deploy script can configure the binding and apply remote migrations

## Project Structure

- `client/` - Astro static site (main frontend)
- `client/src/content/essays/` - Essay content as Markdown files with YAML frontmatter
- `client/src/content.config.ts` - Content collection schemas
- `wrangler.toml` (root) - Main Cloudflare Pages config with R2 bindings and env vars
- `client/wrangler.toml` - Minimal Pages config

## Tech Stack

- Astro (static site generator)
- TanStack Router
- Tailwind CSS
- Shadcn UI components
- Cloudflare Pages + R2 (images)
- Shopify Storefront API (store)

## Git

- Default/production branch: `master`
- Remote: `origin`
