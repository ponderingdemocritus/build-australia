# Build Australia - Agent Instructions

## Deployment

- **Hosting**: Cloudflare Pages
- **Production branch**: `master` (NOT `main`)
- **Production URL**: `build-australia.pages.dev`
- **Deploy to production**:
  ```bash
  cd client && D1_DATABASE_ID=<production-d1-database-id> npm run deploy:production
  ```
- IMPORTANT: `--branch=master` is required for production. Any other branch name (including `main`) creates a preview deployment only.
- IMPORTANT: Deploy must run from `client/` directory so wrangler picks up `client/functions/` (Pages Functions for R2 image serving). Running `wrangler pages deploy client/dist` from the root will NOT include the functions bundle.
- IMPORTANT: `D1_DATABASE_ID` must be the real Cloudflare D1 database UUID. The deploy script patches `client/wrangler.toml` before running remote migrations and deploying.

## Project Structure

```
build-australia/
├── client/                          # Astro static site (main frontend)
│   ├── src/
│   │   ├── content/essays/          # Essay content (Markdown + YAML frontmatter)
│   │   ├── content.config.ts        # Content collection schemas (Zod)
│   │   ├── pages/                   # Astro page routes
│   │   └── components/              # UI components
│   ├── public/                      # Static assets
│   ├── dist/                        # Build output (deploy this)
│   ├── wrangler.toml                # Minimal Pages config
│   └── package.json
├── wrangler.toml                    # Main Cloudflare config (R2, env vars)
└── scripts/                         # Utility scripts
```

## Tech Stack

- **Framework**: Astro (static output mode)
- **Routing**: TanStack Router (file-based)
- **Styling**: Tailwind CSS + Shadcn UI
- **Hosting**: Cloudflare Pages
- **Storage**: Cloudflare R2 (images)
- **Store**: Shopify Storefront API

## Git Conventions

- Default/production branch: `master`
- Commit style: lowercase, concise (e.g. "content changes", "form fixes")

## Content

- Essays live in `client/src/content/essays/*.md`
- Each essay has YAML frontmatter with: `title`, `description`, `author`, `date`, `tags`, `image`
- Schema validated via Zod in `client/src/content.config.ts`
