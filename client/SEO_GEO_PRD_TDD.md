# SEO + GEO Review PRD (TDD-Driven)

Date: March 5, 2026
Scope: `client/` Astro web app

## 1) Current-State Audit

### Strengths
- Site is statically generated (`output: 'static'`), which is crawl-friendly at baseline.
- Most content routes include clear `<title>` values.
- Product pages are pre-rendered with `getStaticPaths()`, so entity pages are indexable HTML.

### Gaps (Evidence)
1. Global metadata is minimal.
- Only `title` + `meta description` are implemented in layout.
- Missing canonical, robots meta control, OpenGraph, Twitter cards, and JSON-LD hooks.
- Evidence: `client/src/layouts/Layout.astro:6-25`

2. No site URL or sitemap integration in Astro config.
- `site` is not set and `@astrojs/sitemap` is not configured.
- Evidence: `client/astro.config.mjs:5-18`

3. `robots.txt` has no sitemap directive.
- Evidence: `client/public/robots.txt:1-3`

4. Homepage lacks semantic primary heading and overuses non-semantic text blocks.
- No clear `<h1>` on `/home` despite hero prominence.
- Evidence: `client/src/pages/home.astro:10-127`, `client/src/components/homepage/TextWithTextures.astro:23-27`

5. Decorative/meaningful image semantics are mixed.
- Important visual sections often use `alt=""`, reducing context for search and LLM ingestion.
- Evidence: `client/src/components/homepage/OverviewWithImage.astro:17-21`, `40-50`

6. Dynamic entity pages use generic description, not entity-specific summaries.
- Product route only passes `title`; description falls back to generic site message.
- Evidence: `client/src/pages/projects/what-can-australia-build/product/[id].astro:14-18`, `client/src/layouts/Layout.astro:11-14`

7. Data credibility signal bug visible in rendered output.
- Product detail renders `Last verified: Invalid Date` for records with non-ISO date strings.
- Evidence: `client/src/components/react/ProductDetail.tsx:242-246`

8. Routing conflict warning during build.
- `/projects/[slug]` collides with `/projects/what-can-australia-build` and is skipped.
- Evidence: build output warning for `src/pages/projects/[slug].astro`; route logic in `client/src/pages/projects/[slug].astro:5-17`

9. Redirect is temporary from root to home.
- Root redirect is configured as `302`; this dilutes canonical consolidation for `/`.
- Evidence: `client/public/_redirects:1`, `client/src/pages/index.astro:8-10`

## 2) Product Goal

Increase qualified organic discovery from both classic search (SEO) and answer engines/LLMs (GEO) by making every high-value page:
- unambiguously indexable,
- entity-structured,
- citation-ready,
- and test-enforced.

## 3) Success Metrics

### SEO KPIs
- +30% impressions on non-brand queries in Google Search Console within 90 days.
- +20% clicks to `/projects/what-can-australia-build/*` within 90 days.
- 95%+ of indexed pages with valid canonical and no duplicate-title warnings.

### GEO KPIs
- Increased citations/mentions of `buildaustralia.com` in major AI answer engines for target prompts (monthly benchmark set).
- 0 pages with missing `lastVerified`/source context on product entities.
- 100% of target entity pages include valid JSON-LD.

## 4) Requirements

### A. Technical SEO Foundation
1. Metadata system
- Extend layout API to support: `canonicalUrl`, `robots`, `ogTitle`, `ogDescription`, `ogImage`, `twitterCard`, and page-type JSON-LD injection.

2. Canonical strategy
- All indexable pages must emit absolute canonical URLs.
- Root `/` should canonicalize to chosen primary URL strategy (`/` or `/home`) and avoid ambiguous 302-only behavior.

3. Sitemap + robots
- Add Astro sitemap integration and emit `sitemap-index.xml`.
- Add `Sitemap:` directive in `robots.txt`.

4. Index control
- Ensure utility pages (if any) can be marked `noindex` (future-ready).

### B. On-Page SEO
1. Heading hierarchy
- Ensure exactly one logical `<h1>` per indexable page, including `/home`.

2. Meta quality
- Unique description for all key routes, especially dynamic product pages and project pages.

3. Image semantics
- Keep decorative images empty-alt; give informational images descriptive alt text.

### C. GEO (Generative Engine Optimization)
1. Structured data
- Add JSON-LD:
  - `Organization` + `WebSite` (global)
  - `WebPage` / `BreadcrumbList` (section pages)
  - `Dataset` for “What can Australia Build?” aggregate pages
  - `Product`/entity-like schema for product pages (or `DefinedTerm`/`Thing` where appropriate)
  - `Article` for essays

2. Citation-ready entity blocks
- Standardize per-product fields: summary, status, manufacturers, source links, `lastVerified` (ISO date).
- Display source provenance and verification date in machine-readable + visible form.

3. Query-intent content primitives
- Add short factual Q&A blocks on key pages to match answer-engine extraction patterns.

4. Freshness + trust
- Enforce parse-safe dates and non-empty source arrays for publishable entities.

## 5) Non-Goals
- Full site redesign.
- CMS migration.
- Off-site link-building campaign.

## 6) Delivery Plan (Phased)

### Phase 1 (P0): Indexability + Metadata Backbone
- Build SEO utility module and extend `Layout.astro` API.
- Add canonical tags, OG/Twitter tags, and per-route descriptions.
- Configure `site` + sitemap integration.
- Fix root redirect/canonical policy.

### Phase 2 (P0): Data Trust + Entity Pages
- Normalize `lastVerified` dates to ISO source-of-truth.
- Prevent `Invalid Date` rendering.
- Add structured data for product pages and essays.

### Phase 3 (P1): GEO Enhancements
- Add dataset-level JSON-LD and citation-ready summaries.
- Add high-intent FAQ/Q&A sections.
- Add llms.txt style guidance document (optional, experimental).

### Phase 4 (P1): Monitoring + Iteration
- GSC dashboards, AI citation tracking, and monthly refresh workflow.

## 7) TDD Plan (Red-Green-Refactor)

## Test Stack
- Unit: `vitest`
- Markup assertions: `cheerio` over built HTML
- E2E smoke: `playwright` (optional in CI initially)

## Red-Green-Refactor Sequence

1. [x] Red: metadata contract test
- Failing test: every indexable route must output title, description, canonical, OG core fields.
- Green: implement metadata helpers + layout props.
- Refactor: reduce duplicated per-page metadata wiring.

2. [x] Red: sitemap + robots test
- Failing test: `dist/robots.txt` contains `Sitemap:` and sitemap file exists with key routes.
- Green: add Astro sitemap config + robots update.
- Refactor: centralize domain constant.

3. [x] Red: heading semantics test
- Failing test: `/home/index.html` contains exactly one `<h1>`.
- Green: implement semantic heading in hero.
- Refactor: shared heading component if needed.

4. [x] Red: product entity metadata test
- Failing test: sample product route has unique description and JSON-LD object.
- Green: derive metadata from product dataset.
- Refactor: reuse schema factory for all product routes.

5. [x] Red: date integrity test
- Failing test: no rendered page may contain `Invalid Date`.
- Green: parse/format utility with strict date validation.
- Refactor: convert data model to ISO date strings.

6. [x] Red: route conflict regression test
- Failing test: build log must contain zero route-conflict warnings.
- Green: resolve conflicting dynamic/static route behavior.
- Refactor: simplify project routing structure.

## Acceptance Tests (Definition of Done)
- `npm run build` completes with zero SEO-related warnings.
- Generated HTML for target routes contains:
  - absolute canonical
  - unique description
  - OG/Twitter baseline tags
  - valid JSON-LD (where required)
  - one logical `<h1>`
- `robots.txt` includes sitemap URL.
- Product pages show valid human-readable verification dates.
- No `Invalid Date` in built output.

## 8) Risks and Mitigations
- Risk: Overly aggressive schema type selection causes rich-result mismatch.
- Mitigation: Start with conservative schema types and validate with Google Rich Results + schema validator.

- Risk: Dynamic data inconsistency (dates/sources) creates trust regressions.
- Mitigation: add pre-build data validation tests that fail CI on malformed records.

- Risk: Canonical strategy confusion between `/` and `/home`.
- Mitigation: select one canonical home URL and enforce via tests + redirects.

## 9) Implementation Backlog (Ready for Tickets)

- [x] 1. SEO layout contract + metadata helper module.
- [x] 2. Astro `site` config + sitemap plugin + robots sitemap directive.
- [x] 3. Homepage semantic heading and metadata rewrite.
- [x] 4. Product page metadata and JSON-LD generator.
- [x] 5. Date normalization utility for `lastVerified` rendering/JSON-LD.
- [ ] 5b. Data-file migration of all `lastVerified` values to ISO source-of-truth.
- [x] 6. Build-log guard test for route conflicts.
- [ ] 7. GSC/GEO KPI baseline instrumentation.
