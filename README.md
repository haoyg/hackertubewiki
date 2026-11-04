# HackerTube Wiki

Independent, unofficial English guide at https://hackertube.wiki. Six editorial pages built with Next.js App Router, TypeScript, Tailwind CSS and Lucide. All pages are statically rendered. No database, accounts, video hosting, paid APIs or third-party analytics.

## Development

Use Node.js 22 or newer. Install dependencies with `npm ci`, then run `npm run dev`.

Required checks: `npm run lint`, `npm run typecheck`, `npm run build`.

The build exports production assets to `out/`. `verify.mjs` checks a local static server at port 4173 using Google Chrome at 1440px and 390px. `verify-seo.mjs` checks the production domain, unique metadata, social tags, internal links, redirects, sitemap, robots and HTTP 404. Its network retries are bounded and do not suppress assertion failures.

## Deployment

Cloudflare Pages project: `hackertube-wiki`. Production branch: `main`. Current deployments use direct asset upload, not automatic Git integration.

1. Run required checks and inspect the exported site.
2. Authenticate with Cloudflare using Wrangler; keep credentials outside the repository.
3. Run `npx wrangler@4.45.0 pages deploy out --project-name hackertube-wiki --branch main --commit-dirty=true`.
4. Run `node verify-seo.mjs` against the production domain.

The deployment CLI is pinned because the newer CLI attempted framework migration. This project requires only static assets, not OpenNext or a server runtime. No application environment variables are required.

For another static host, support directory indexes and serve `out/404.html` with an HTTP 404 status.

## Domain and redirects

Registrar: Namecheap. Authoritative nameservers: `alaric.ns.cloudflare.com`, `becky.ns.cloudflare.com`.

Both `hackertube.wiki` and `www.hackertube.wiki` are bound to Pages. Cloudflare Single Redirect rule `wiki_www_to_apex` (ruleset `e9f83a750f6b4fb1981dbdbec2f84228`) matches only www, sends HTTP 301 to the HTTPS apex, and preserves path and query string. HTTP apex requests also redirect to HTTPS.

Do not move this host-based rule into Pages `_redirects`: that file supports path redirects, not domain-level redirects.

## Content and evidence

Content: `lib/content.ts`. Article renderer: `app/[slug]/page.tsx`. Homepage: `app/page.tsx`.

The official source https://hackertube.org/about and its published interface were reviewed on November 3, 2026. They support project credits, selection and ranking principles, semantic search, topics, playlists, comments and browser-local preferences. Source snapshot: `audit/official-about.html`.

The personal blog could not be retrieved and is not used as evidence for additional development claims. Changing catalogue counts, private architecture, full prompts, development duration and permanent pricing guarantees are not asserted. Independent technical analysis is labeled separately.

Update editorial dates only after an actual review. The original typography-based social image is `public/og.png`; regenerate with `node make-og.mjs` (requires sharp, available through the installed Next.js dependency).

## Search operations

Submit https://hackertube.wiki/sitemap.xml in Search Console and monitor indexing and actual queries. Do not expand the fixed six-page scope without evidence of a distinct useful search intent. No ranking, traffic, rich-result eligibility or Core Web Vitals score is promised.

## Verification record — November 3, 2026

`node verify-seo.mjs`: PASS on the official domain, all six pages; unique titles/descriptions, social tags, internal links, www root and nested path/query 301, HTTP-to-HTTPS, sitemap, robots and real 404. Lint and TypeScript also passed after QA/documentation changes.

`node verify-live.mjs`: PASS on the official domain at 1440px and 390px across all six pages, including mobile menus, directory anchors, real 404, public assets, JSON-LD parsing and no page JavaScript errors. Test Chrome runs with HTTP/3 disabled; this run does not establish the cause of earlier connection failures.

`node verify-keyboard.mjs`: PASS for FAQ keyboard open/close, mobile menu navigation to the guide, and keyboard skip-to-content. These are targeted accessibility checks, not a full WCAG certification. No product code changed during the final verification turn.

Search Console sitemap was submitted successfully on November 3, 2026 and discovered all six pages. The index report was still processing. See `audit/search-console-2026-11-03.md` for the initial search snapshot and its limitations.
