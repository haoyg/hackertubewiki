# HackerTube Wiki

Independent, unofficial English guide at https://hackertube.wiki. Ten editorial pages built with Next.js App Router, TypeScript, Tailwind CSS and Lucide. All pages are statically rendered. No database, accounts, video hosting, paid APIs or third-party analytics.

## Development

Use Node.js 22 or newer. Install dependencies with `npm ci`, then run `npm run dev`.

Required checks: `npm run lint`, `npm run typecheck`, `npm run build`.

The build exports production assets to `out/`. `node scripts/serve.mjs` serves `out/` at http://127.0.0.1:4173 with directory indexes and a real 404. `verify.mjs` checks that server using Google Chrome at 1440px and 390px. `verify-seo.mjs` checks metadata, social tags, JSON-LD, internal links, sitemap, robots, RSS, llms.txt, OG assets and HTTP 404; set `SEO_BASE_URL=http://127.0.0.1:4173` to run it against the local export instead of production. Its network retries are bounded and do not suppress assertion failures.

Social images are generated at build time. `npm run build` runs `scripts/gen-og.mjs` first through the `prebuild` hook; `node make-og.mjs` does the same thing manually. It renders `public/og.png` for the homepage and `public/og/<slug>.png` for every other page, and requires sharp (available through the installed Next.js dependency).

### Next.js security advisory

Next.js 16.4.3 was flagged by a published security advisory, and `next build` on that version finishes the export and then exits with code 1 (`SecurityFatalError`). The project now runs 16.4.6, the current patch of the same minor line, and the build exits 0.

The official `next upgrade --agent=security` command cannot be used here: it installs `next@16.6.0-canary.18`, which is not published (the canary channel stops at `16.6.0-canary.17`), so it fails with `ETARGET`. If the advisory reappears after a dependency update, bump to the latest published patch of the current minor line and confirm the export.

## Deployment

Cloudflare Pages project: `hackertube-wiki`. Production branch: `main`. Current deployments use direct asset upload, not automatic Git integration.

1. Run required checks and inspect the exported site.
2. Authenticate with Cloudflare using Wrangler; keep credentials outside the repository.
3. Run `npx wrangler@4.45.0 pages deploy out --project-name hackertube-wiki --branch main --commit-dirty=true`.
4. Run `node verify-seo.mjs` against the production domain.

The deployment CLI is pinned because the newer CLI attempted framework migration. This project requires only static assets, not OpenNext or a server runtime. No application environment variables are required.

For another static host, support directory indexes and serve `out/404.html` with an HTTP 404 status. `public/_headers` carries Cloudflare cache and security rules and is copied to `out/_headers` by the export.

## Domain and redirects

Registrar: Namecheap. Authoritative nameservers: `alaric.ns.cloudflare.com`, `becky.ns.cloudflare.com`.

Both `hackertube.wiki` and `www.hackertube.wiki` are bound to Pages. Cloudflare Single Redirect rule `wiki_www_to_apex` (ruleset `e9f83a750f6b4fb1981dbdbec2f84228`) matches only www, sends HTTP 301 to the HTTPS apex, and preserves path and query string. HTTP apex requests also redirect to HTTPS.

Do not move this host-based rule into Pages `_redirects`: that file supports path redirects, not domain-level redirects.

## Content and evidence

Content: `lib/content.ts`. Trust pages: `lib/pages.ts`. Route registry (sitemap, RSS, navigation): `lib/routes.ts`. Article renderer: `app/[slug]/page.tsx`. Trust page renderer: `app/static-page.tsx`. Homepage: `app/page.tsx`.

The official source https://hackertube.org/about, its published interface and its public stats endpoint (`/api/stats`, `/api/export`) were reviewed on December 14, 2026. They support project credits, the selection and ranking principles, semantic search, topics, playlists, comments, browser-local preferences, the keyboard shortcuts and the open dataset. Source snapshot: `audit/official-about.html`.

Catalogue figures quoted on the site (6,454 videos, 39,834 labeled comments, 15,041 recommenders, 150 topics in 16 areas, 2007–2026) come from the stats endpoint and are published with the date they were read. They move whenever the archive is reprocessed, so they must always carry a date and must never be presented as permanent.

The personal blog could not be retrieved and is not used as evidence for additional development claims. Private architecture, full prompts, development duration and permanent pricing guarantees are not asserted. Independent technical analysis is labeled separately.

Update editorial dates only after an actual review.

## Search operations

Submit https://hackertube.wiki/sitemap.xml in Search Console and monitor indexing and actual queries. The sitemap lists all ten routes with per-page `lastmod`, `changefreq` and `priority`. An RSS feed is published at https://hackertube.wiki/rss.xml, and `public/llms.txt` describes the site for machine readers.

The site covers the branded and adjacent queries around HackerTube, the open dataset and the Claude Code build. No ranking, traffic, rich-result eligibility or Core Web Vitals score is promised. Google retired FAQ rich results for most sites in August 2023, so the FAQ structured data is kept for machine extraction rather than for rich snippets.

## Verification record — December 14, 2026

`npm run lint`: PASS. `npm run typecheck`: PASS. `npm run build`: PASS on Next.js 16.4.6, exit 0, 15 routes exported to `out/`.

`SEO_BASE_URL=http://127.0.0.1:4173 node verify-seo.mjs`: PASS on the local export, all ten pages; unique titles and descriptions, unique per-page social images, `twitter:card=summary_large_image`, canonical URLs ending in a slash, Organization and Article entities with author, publisher and dates, JSON-LD parsing, internal links, sitemap with ten dated URLs, robots, RSS with five items, llms.txt, OG assets and a real 404.

`node verify.mjs`: PASS against the local export at 1440px and 390px across all ten pages, including mobile menus, directory anchors, a real 404, public assets, JSON-LD parsing and no page JavaScript errors.

`node verify-live.mjs` and `node verify-seo.mjs`: PASS against the live domain after deployment, all ten pages at 1440px and 390px, plus www and HTTP-to-HTTPS redirects, the RSS feed, llms.txt, per-page social images and a real 404.

## Verification record — November 3, 2026

`node verify-seo.mjs`: PASS on the official domain, all six pages; unique titles/descriptions, social tags, internal links, www root and nested path/query 301, HTTP-to-HTTPS, sitemap, robots and real 404. Lint and TypeScript also passed after QA/documentation changes.

`node verify-live.mjs`: PASS on the official domain at 1440px and 390px across all six pages, including mobile menus, directory anchors, real 404, public assets, JSON-LD parsing and no page JavaScript errors. Test Chrome runs with HTTP/3 disabled; this run does not establish the cause of earlier connection failures.

`node verify-keyboard.mjs`: PASS for FAQ keyboard open/close, mobile menu navigation to the guide, and keyboard skip-to-content. These are targeted accessibility checks, not a full WCAG certification. No product code changed during the final verification turn.

Search Console sitemap was submitted successfully on November 3, 2026 and discovered all six pages. The index report was still processing. See `audit/search-console-2026-11-03.md` for the initial search snapshot and its limitations.
