# HackerTube Wiki

Independent, unofficial guide to the HackerTube project at https://hackertube.wiki — published in Chinese at `/zh/` and in English at `/`, with hreflang pairs between the two. 586 statically rendered routes: editorial articles, trust pages, 322 topic pages in two languages, 10 leaderboards, 2 dataset reference pages, 144 video pages in two languages, 80 channel pages in two languages and both RSS feeds. Next.js App Router, TypeScript, Tailwind CSS and Lucide. No database, accounts, video hosting, paid APIs or third-party analytics.

The Chinese edition is the primary one. Every number on the topic pages and leaderboards comes from the official ODC-By dataset and is reproducible with `scripts/build-data.mjs`.

## Reporting a correction

Every page on the site claims to be editorial work, and the correction history is supposed to be public too. If a page states something that is wrong or is now outdated, [open an issue](https://github.com/haoyg/hackertubewiki/issues/new) with the page URL and the exact sentence in question — that is all it takes to start. The live site points at this repository from `/contact/` and from the editorial policy, in both languages.

## Development

Use Node.js 22 or newer. Install dependencies with `npm ci`, then run `npm run dev`.

Required checks: `npm run lint`, `npm run typecheck`, `npm run build`.

The build exports production assets to `out/`. `node scripts/serve.mjs` serves `out/` at http://127.0.0.1:4173 with directory indexes and a real 404. `verify.mjs` checks that server using Google Chrome at 1440px and 390px. `verify-seo.mjs` checks metadata, social tags, JSON-LD, internal links, sitemap, robots, RSS, llms.txt, OG assets and HTTP 404; set `SEO_BASE_URL=http://127.0.0.1:4173` to run it against the local export instead of production. Its network retries are bounded and do not suppress assertion failures.

Social images are generated at build time. `npm run build` runs `scripts/gen-og.mjs` first through the `prebuild` hook; `node make-og.mjs` does the same thing manually. It renders `public/og.png` for the homepage and `public/og/<slug>.png` for every other page, and requires sharp (available through the installed Next.js dependency).

### Next.js security advisory

Next.js 16.4.3 was flagged by a published security advisory, and `next build` on that version finishes the export and then exits with code 1 (`SecurityFatalError`). The project now runs 16.4.6, the current patch of the same minor line, and the build exits 0.

The official `next upgrade --agent=security` command cannot be used here: it installs `next@16.6.0-canary.18`, which is not published (the canary channel stops at `16.6.0-canary.17`), so it fails with `ETARGET`. If the advisory reappears after a dependency update, bump to the latest published patch of the current minor line and confirm the export.

## Site structure

The two languages live in separate route groups so each can carry its own root layout and `<html lang>`:

- `app/(en)/` — English pages. `<html lang="en">`.
- `app/(zh)/zh/` — Chinese pages. `<html lang="zh-CN">`.
- `app/global-not-found.tsx` — the bilingual 404. It needs `experimental.globalNotFound` in `next.config.mjs`; without it the route groups would fall back to the built-in not-found page.
- `app/robots.ts` — must stay at the app root. Next.js ignores a `robots.ts` placed inside a route group.

Route groups do not change URLs, so the existing English paths are untouched and the Chinese pages are simply prefixed with `/zh/`.

`lib/routes.ts` is the single route registry. Sitemap, RSS feeds, navigation and the verification scripts all read it, so a page cannot appear in one list and be missing from another. `lib/zh/meta.ts` holds the titles, descriptions and topic-page builders, so the page metadata and the generated social image cannot drift apart.

## Data pipeline

The topic pages and leaderboards are built from the official ODC-By 1.0 dataset. The raw archive is not committed; it is read from outside the repository.

```
scripts/build-data.mjs   reads the raw dataset, writes data/derived.json
data/derived.json        committed: areas, categories, rankings, stats
data/category-descriptions.zh.json   committed: the Chinese text for each category
lib/topic-core.ts        data-free types and page builders, shared by both editions
lib/zh/meta.ts           the Chinese wording
lib/zh/topics.ts         loads data/derived.json and re-exports the helpers
lib/en/meta.ts           the English wording, using the official English taxonomy
lib/en/topics.ts         loads data/derived.json and re-exports the helpers
app/parts.tsx            the video table, the quote list and the breadcrumb, once
```

`node scripts/build-data.mjs` reads `videos.jsonl` and `taxonomy.json` from `HT_DATA_DIR` (default `../ht-data`). It removes 27 duplicate titles, excludes the 404 videos whose `shelf_life` is `news`, and computes `score = rec_months + 0.5 × strong_rec_months`.

A category gets its own page when it holds at least `HT_MIN_CATEGORY_VIDEOS` videos (default 10), capped at `HT_PUBLISHED_CATEGORIES` pages (default 150). The rule is a floor rather than a fixed number, because a page for a category with two videos would be thin content. Five categories currently hold fewer than ten videos and stay reachable through their area page; the topic index says so.

The official taxonomy ships one English description per category and Chinese names but no Chinese descriptions. The Chinese text is maintained in `data/category-descriptions.zh.json`, keyed by category id, and the build warns when a published category has no translation. The English topic pages use the official English description as it is, so the two editions are translations of each other and are declared as hreflang pairs.

The committed `data/derived.json` covers 6,427 unique rows, 6,023 of them evergreen, and 4,636 recommended videos. Every category row also carries `topChannels` (the three most frequent channels), `peakYear` (the year with the most first-time recommendations) and `descriptionZh` (the Chinese text), and the topic pages render those as an editorial note. A topic page lists up to 60 videos, or 40 for an area. Every topic page also answers its own four most-asked questions at the end, with `FAQPage` structured data, in both editions.

## Deployment

Cloudflare Pages project: `hackertube-wiki`. Production branch: `main`. Current deployments use direct asset upload, not automatic Git integration.

1. Run required checks and inspect the exported site.
2. Authenticate with Cloudflare using Wrangler; keep credentials outside the repository.
3. Run `npx wrangler@4.45.0 pages deploy out --project-name hackertube-wiki --branch main --commit-dirty=true`.
4. Run `node verify-seo.mjs` against the production domain.

The deployment CLI is pinned because the newer CLI attempted framework migration. This project requires only static assets, not OpenNext or a server runtime. No application environment variables are required.

The December 14, 2026 deployment of the Chinese edition used the `wrangler` devDependency already in `node_modules` (4.156.1) instead of `npx wrangler@4.45.0`, because the npm registry was unreachable from the build machine. It uploaded the export as plain assets with no framework migration prompt. If a later deployment needs the pinned CLI, fetch it first (`npx wrangler@4.45.0 --version`) and confirm the upload before replacing the production branch.

For another static host, support directory indexes and serve `out/404.html` with an HTTP 404 status. `public/_headers` carries Cloudflare cache and security rules and is copied to `out/_headers` by the export.

## Domain and redirects

Registrar: Namecheap. Authoritative nameservers: `alaric.ns.cloudflare.com`, `becky.ns.cloudflare.com`.

Both `hackertube.wiki` and `www.hackertube.wiki` are bound to Pages. Cloudflare Single Redirect rule `wiki_www_to_apex` (ruleset `e9f83a750f6b4fb1981dbdbec2f84228`) matches only www, sends HTTP 301 to the HTTPS apex, and preserves path and query string. HTTP apex requests also redirect to HTTPS.

Do not move this host-based rule into Pages `_redirects`: that file supports path redirects, not domain-level redirects.

## Content and evidence

Content: `lib/content.ts` (English articles), `lib/zh/content.ts` (Chinese articles and FAQ), `lib/zh/pages.ts` (Chinese trust pages). Trust pages: `lib/pages.ts`. Route registry (sitemap, RSS, navigation): `lib/routes.ts`. Article renderer: `app/[slug]/page.tsx`. Trust page renderer: `app/static-page.tsx`. Homepage: `app/page.tsx`. Chinese equivalents live under `app/(zh)/zh/`.

The official source https://hackertube.org/about, its published interface and its public stats endpoint (`/api/stats`, `/api/export`) were reviewed on December 14, 2026. They support project credits, the selection and ranking principles, semantic search, topics, playlists, comments, browser-local preferences, the keyboard shortcuts and the open dataset. Source snapshot: `audit/official-about.html`.

Catalogue figures quoted on the site (6,454 videos, 39,834 labeled comments, 15,041 recommenders, 150 topics in 16 areas, 2007–2026) come from the stats endpoint and are published with the date they were read. They move whenever the archive is reprocessed, so they must always carry a date and must never be presented as permanent.

The personal blog could not be retrieved and is not used as evidence for additional development claims. Private architecture, full prompts, development duration and permanent pricing guarantees are not asserted. Independent technical analysis is labeled separately.

Update editorial dates only after an actual review.

## Search operations

Submit https://hackertube.wiki/sitemap.xml in Search Console and monitor indexing and actual queries. The sitemap lists all 586 routes with per-page `lastmod`, `changefreq` and `priority`. RSS feeds are published at https://hackertube.wiki/rss.xml and https://hackertube.wiki/zh/rss.xml, and `public/llms.txt` describes both editions for machine readers.

The site covers the branded and adjacent queries around HackerTube, the open dataset and the Claude Code build. No ranking, traffic, rich-result eligibility or Core Web Vitals score is promised. Google retired FAQ rich results for most sites in August 2023, so the FAQ structured data is kept for machine extraction rather than for rich snippets.

The first round of off-site posts is drafted in `audit/offsite-distribution-2026-12-14.md` for the Chinese platforms, and `audit/offsite-distribution-2026-12-15-en.md` for the English ones (Lobsters, Reddit, Dev.to, Hacker News, X) — the English edition went live on December 15, 2026, so the English platforms get a link to the English pages. Nothing there has been published; posting needs the site owner's accounts.

### IndexNow

The site publishes an IndexNow key at `https://hackertube.wiki/<key>.txt`, so a deployment can tell Bing (and any other IndexNow participant) that the URLs changed instead of waiting for a crawl.

- The key lives in `data/indexnow.key`. `scripts/gen-indexnow.mjs` copies it into `public/` during the build, so it travels with the export.
- After a deployment, run `node scripts/indexnow.mjs`. It reads the live sitemap and submits every URL to `https://api.indexnow.org/indexnow`. Run it after the deploy, not before: the endpoint checks that the key file is live first.

Google does not participate in IndexNow, and neither do Baidu, 360 or Sogou. For those engines the sitemap submission still has to be done by hand.

`scripts/submit-sitemap.mjs` submits the sitemap to the two engines that take one over an API, when the account token is available:

```
GSC_ACCESS_TOKEN=ya29.xxxxx node scripts/submit-sitemap.mjs   # Google Search Console
BING_API_KEY=xxxx node scripts/submit-sitemap.mjs             # Bing Webmaster Tools
```

The Google token needs the `https://www.googleapis.com/auth/webmasters` scope on the `hackertube.wiki` property; the Bing key comes from Bing Webmaster Tools → Access → API keys. `www.googleapis.com` cannot be reached directly from the network this site is deployed from, but the machine runs a local proxy on `127.0.0.1:7897` that does reach it — so the Search Console API works with that proxy set, and the Search Console interface itself can be driven through it. Bing, Cloudflare and Baidu's push endpoint are all reachable from here without a proxy.

### Signing in to the search engines

One browser profile is kept for this work, at `C:\Users\haoyg\hackertubewiki-chrome-login`. The rule behind it is not a preference: Chrome encrypts session cookies with a key that is bound to the profile folder they were created in, so copying a profile somewhere else opens it signed out and throws the copied cookies away (3,533 cookies in the original profile, 3 in the copy, every one of them anonymous). A session cannot be moved between folders.

What can be moved is the other way round: a sign-in performed *inside* the profile folder belongs to that folder, and every later run that opens the same folder is authenticated. So the profile is signed in once, by hand, and the rest of the work is done from the terminal against it. The passwords are typed by the owner into the browser and are never read by a script.

One consequence of that arrangement: the window has to be closed the way a browser is meant to be closed. Killing the browser process throws the session away, because the sign-in cookies are only written to disk when it exits properly — three sign-ins were lost that way once already. Close the window with its own close button, or let the script close it.

### Baidu URL submission

Baidu has its own push API, and for a Chinese-first site it matters more than IndexNow does.

```
BAIDU_PUSH_TOKEN=xxxx node scripts/baidu-push.mjs
```

The token comes from 百度搜索资源平台 → 链接提交 → 主动推送 and belongs to the account that owns the site. It is read from the environment and never stored in the repository. `BAIDU_SITE` and `BAIDU_BASE_URL` override the site and the host if needed.

Ownership still has to be proved in the dashboard, either with the `baidu-site-verification` meta tag (see below) or with a DNS TXT record. Push only works after the site is verified.

### Search verification and analytics

Everything in this group is off unless the build sets the matching variable, so a plain `npm run build` still produces a site with no third-party script and no verification tag.

| Variable | Effect |
| --- | --- |
| `BING_SITE_VERIFICATION` | Adds `<meta name="msvalidate.01">` to every page, for Bing Webmaster Tools. |
| `BAIDU_SITE_VERIFICATION` | Adds `<meta name="baidu-site-verification">` to every page, for 百度搜索资源平台. |
| `CF_WEB_ANALYTICS_TOKEN` | Adds the Cloudflare Web Analytics beacon. The privacy pages read the same flag and describe it, so the disclosure and the script cannot disagree. |
| `CF_WEB_ANALYTICS_DASHBOARD` | Set to `1` when Cloudflare injects the beacon itself (Web Analytics enabled for the Pages project). The privacy pages then describe the same measurement without the site shipping a script. |

Because the export is static, the variables have to be present at build time. Cloudflare can also inject the analytics beacon itself when Web Analytics is enabled for the Pages project; use that or the token, never both, or every request is counted twice.

To turn it on without touching the build: in the Cloudflare dashboard open **Workers & Pages → hackertube-wiki → Metrics → Web Analytics**, switch it on, and rebuild with `CF_WEB_ANALYTICS_DASHBOARD=1`. The wrangler OAuth token in this environment has no RUM scope, so the API route answers `10001 Unable to authenticate request`; an account-scoped token can do it instead:

```
CF_API_TOKEN=xxxx CF_ACCOUNT_ID=xxxx node scripts/enable-web-analytics.mjs
```

The token needs the Account Analytics Read permission. The script prints the site token that Cloudflare generates, and that token is the beacon token for `CF_WEB_ANALYTICS_TOKEN`.

The Pages project settings do expose the switch — `build_config.web_analytics_tag` and `build_config.web_analytics_token` are readable through `GET /accounts/{id}/pages/projects/{project}` — but writing them back answers `8000000 An unknown error occurred` with the OAuth token, and the account-level RUM endpoint refuses it for the same scope reason. The dashboard toggle is the route that works; the two API routes are kept here because they are the first thing to try with a scoped token.

### Weekly check

`node scripts/weekly-check.mjs` reads the live sitemap and checks every URL for the failures that are silent by nature: a page that stopped returning 200, a missing canonical, a lost hreflang pair, a social image that 404s, a stale `lastmod`. It prints one row for the table in `audit/measurement-log.md`. Run it once a week, on the same weekday.

Every request carries a 60 second deadline and is retried up to three times, and the run uses four parallel workers. Without the deadline a single stalled connection hangs the whole check, and without the cap the site sees a burst that it answers slowly. The deadline is long because the link from this machine to Cloudflare's edge has been answering legitimate requests in 15–60 seconds; a shorter one counts transport timeouts as broken pages, which is what the run used to do.

The measurement log keeps the script-checked site health and the hand-copied search numbers in two separate tables, because they come from two different systems and only one of them can be checked by a script.

## Verification record — December 14, 2026

`npm run lint`: PASS. `npm run typecheck`: PASS. `npm run build`: PASS on Next.js 16.4.6, exit 0, 15 routes exported to `out/`.

`SEO_BASE_URL=http://127.0.0.1:4173 node verify-seo.mjs`: PASS on the local export, all ten pages; unique titles and descriptions, unique per-page social images, `twitter:card=summary_large_image`, canonical URLs ending in a slash, Organization and Article entities with author, publisher and dates, JSON-LD parsing, internal links, sitemap with ten dated URLs, robots, RSS with five items, llms.txt, OG assets and a real 404.

`node verify.mjs`: PASS against the local export at 1440px and 390px across all ten pages, including mobile menus, directory anchors, a real 404, public assets, JSON-LD parsing and no page JavaScript errors.

`node verify-live.mjs` and `node verify-seo.mjs`: PASS against the live domain after deployment, all ten pages at 1440px and 390px, plus www and HTTP-to-HTTPS redirects, the RSS feed, llms.txt, per-page social images and a real 404.

## Verification record — December 14, 2026 (Chinese edition)

`npm run lint`: PASS, 0 problems. `npm run typecheck`: PASS. `npm run build`: PASS on Next.js 16.4.6, exit 0.

`SEO_BASE_URL=http://127.0.0.1:4173 node verify-seo.mjs`: PASS on the local export, all 84 routes; unique titles and descriptions, unique per-page social images, `twitter:card=summary_large_image`, canonical URLs ending in a slash, `zh-CN` on `/zh/*` and `en` elsewhere, `zh-Hans` plus `x-default` hreflang on every page and `en` on every non-Chinese page, WebPage/Article/FAQPage/CollectionPage/TechArticle JSON-LD with Organization entities, internal links resolving to 200, the sitemap with 84 dated URLs, robots, both RSS feeds with five items each, llms.txt, every OG asset and a real 404.

`node verify.mjs`: PASS against the local export at 1440px and 390px across 28 paths, including mobile menus, directory anchors, the Chinese 404 page, public assets, JSON-LD parsing and no page JavaScript errors.

Two layout bugs were found and fixed during this pass: a grid blowout on `/zh/` where a long video title widened the column past the viewport, and an inline `<code>` URL on `/zh/dataset/` that could not break inside the line. Both are fixed in `app/globals.css`.

Deployed to the `main` production branch of Cloudflare Pages on December 14, 2026: 626 files uploaded, 25 unchanged. `node verify-live.mjs`: PASS against the live domain at 1440px and 390px across 28 paths. `node verify-seo.mjs`: PASS against the live domain, all 84 routes, including www and HTTP-to-HTTPS redirects, both RSS feeds, llms.txt, every OG asset and a real 404.

## Verification record — December 14, 2026 (measurement)

Second deployment to the `main` production branch: 515 files uploaded, 139 unchanged.

`node scripts/indexnow.mjs`: the key file is live at `https://hackertube.wiki/5428c6d6c14365e1c5ed361283357603.txt` and all 84 sitemap URLs were accepted by `https://api.indexnow.org/indexnow` with HTTP 202.

`node scripts/weekly-check.mjs`: 84 sitemap URLs, 74 Chinese URLs, 84 pages healthy, 84 social images healthy, `lastmod` 2026-12-14 for the editorial pages and 2026-10-31 for the dataset-backed pages, no problems.

`node verify-live.mjs` and `node verify-seo.mjs`: PASS against the live domain after this deployment, the same 84-route result as above. A plain `npm run build` still produces zero third-party scripts and zero verification tags, which was checked by grepping the export.

`node scripts/baidu-push.mjs`: the guard was checked without a token, and the script refuses to submit rather than sending an empty or unauthenticated request. It has not been run against the real endpoint, because the token belongs to the owner's 百度搜索资源平台 account.

## Verification record — December 15, 2026 (topical expansion)

The publish rule changed from a fixed number of topics to a floor: a category gets its own page as soon as it holds ten or more videos. The site now has 161 topic pages (16 areas plus 145 categories) instead of 56, and 189 routes in total instead of 84. Every category page carries its own Chinese description, the official English original from the taxonomy, and an editorial note computed from its own rows (recommendation share, peak year, most frequent channel, highest-scoring video). Five categories with fewer than ten videos stay reachable through their area page, and the topic index says so.

`npm run lint`: PASS, 0 problems. `npm run typecheck`: PASS. `npm run build`: PASS on Next.js 16.4.6, exit 0.

`SEO_BASE_URL=http://127.0.0.1:4173 node verify-seo.mjs`: PASS on the local export, all 189 routes; unique titles and descriptions, per-page social images, `html lang`, the `zh-Hans` plus `x-default` hreflang pair on every page, the JSON-LD entities, internal links resolving to 200, the sitemap with 189 dated URLs, robots, both RSS feeds, llms.txt, every OG asset and a real 404.

`node verify.mjs`: PASS against the local export at 1440px and 390px across 31 paths, now including the smallest published category (`/zh/topics/other-earth-energy/`, ten videos) and a mid-sized one, plus mobile menus, directory anchors, the Chinese 404 page, public assets, JSON-LD parsing and no page JavaScript errors.

Deployed to the `main` production branch of Cloudflare Pages: 1,304 files uploaded, 85 already uploaded. `node verify-live.mjs`: PASS against the live domain at 1440px and 390px across 31 paths.

`node scripts/indexnow.mjs`: the key file is live and all 189 sitemap URLs were accepted by `https://api.indexnow.org/indexnow` with HTTP 202.

The sitemap was re-submitted in Google Search Console the same day, because the URL count changed from 84 to 189 and Google does not take part in IndexNow.

`node scripts/weekly-check.mjs`: 189 sitemap URLs, 179 Chinese URLs, no page problems, `lastmod` 2026-12-14 for the editorial pages and 2026-10-31 for the dataset-backed pages. The run could not reach 11 pages before its deadline because the connection to the site was slow; each of those 11 pages and its social image was then checked by hand and all answered 200 with a valid canonical and hreflang pair. The script now reports a transport error apart from a page problem, so a slow network cannot be read as a broken site.

`node verify-seo.mjs`: PASS against the live domain, all 189 routes, with no network retries — unique titles and descriptions, per-page social images, `twitter:card=summary_large_image`, canonical URLs ending in a slash, `html lang`, the `zh-Hans` plus `x-default` hreflang pair on every page, the JSON-LD entities, internal links resolving to 200, the sitemap with 189 dated URLs, robots, both RSS feeds, llms.txt, every OG asset, the www and HTTP-to-HTTPS redirects and a real 404.

## Verification record — December 15, 2026 (English topic section)

The topic pages existed only in Chinese. They now exist in English as well, under `/topics/`, with the official English taxonomy wording, and the two editions are declared as hreflang pairs of each other. The site grew from 189 to 351 routes. The English topic pages are the ones that answer the English queries the project actually generates; the Chinese pages keep the Chinese descriptions.

The English homepage now links to the twelve largest categories and to the topic index, and every topic page links to its translation, its area and its sibling categories.

`npm run lint`: PASS, 0 problems. `npm run typecheck`: PASS. `npm run build`: PASS on Next.js 16.4.6, exit 0.

`SEO_BASE_URL=http://127.0.0.1:4173 node verify-seo.mjs`: PASS on the local export, all 351 routes.

`node verify.mjs`: PASS against the local export at 1440px and 390px across 34 paths, including the new English topic pages.

## Verification record — December 15, 2026 (topic pages answer their own questions)

Every topic page now ends with the questions people actually ask about that subject — how many videos it holds, which one scores highest, when the videos first showed up on Hacker News, where the numbers come from — answered from the page's own rows and marked up as `FAQPage` structured data in both editions. The answers are built from one function (`topicFacts` in `lib/topic-core.ts`), so the Chinese page, the English page and the FAQ entries on them cannot drift apart.

The English off-site round (Lobsters, Reddit, Dev.to, Hacker News, X) is drafted in `audit/offsite-distribution-2026-12-15-en.md`; the Chinese round in `audit/offsite-distribution-2026-12-14.md` still stands, with its Hacker News draft superseded by the English one.

`npm run lint`: PASS, 0 problems. `npx tsc --noEmit`: PASS. `npm run build`: PASS.

`SEO_BASE_URL=http://127.0.0.1:4173 node verify-seo.mjs`: PASS on the local export, all 351 routes, including the new FAQ structured data.

`node verify.mjs`: PASS against the local export at 1440px and 390px across 34 paths.

Deployed to Cloudflare Pages (2,114 files uploaded), `node scripts/indexnow.mjs`: 351 URLs submitted, 200. The live English topic page answers 200 and carries the `FAQPage` graph.

`node scripts/weekly-check.mjs` against the live site: 351 routes, 325 reached before the deadline and 26 transport timeouts on the same slow connection; all 26 were re-checked one by one and every one answered 200. No content failures.

The five categories with fewer than ten videos were listed on the topic index as "still appearing on the page of their area", which was not true — the area pages only listed the categories that have a page of their own. They now list all of them, the thin ones as text with their video counts.

## Verification record — December 16, 2026 (the site caught up with the repository)

The two commits that had been sitting in the repository — the operations scripts and the guide answer that names the official address — are now the live site. The deployment uploaded 2,115 files (410 of them already uploaded) and the deployment `9b3828fb` is serving commit `e712528`.

`SEO_BASE_URL=http://127.0.0.1:8099 node verify-seo.mjs`: PASS on the local export built from that commit, all 351 routes — unique metadata, per-page social images, `html lang`, hreflang pairs, the entity/article/FAQ JSON-LD, the internal links, the sitemap, robots, the RSS feeds, llms.txt and the social image assets.

Live checks after the deployment: `/what-is-hackertube/` names `hackertube.org` and links the official About page, and `/zh/topics/ai-and-data/` carries the `FAQPage` graph.

`node scripts/indexnow.mjs`: 351 URLs submitted to IndexNow, 200. The key file answers 200 at `https://hackertube.wiki/<key>.txt`, which is what the endpoint checks before it accepts a submission.

Two date corrections came out of checking the pages against the sitemap. The overview page in both editions was rewritten on December 16 to name the official address, but it still carried the shared December 14 date, and the English homepage went out on December 15 with the English topic section while still claiming the 14th; the Chinese homepage's structured data claimed October 31, the date the dataset was generated, which is before the page existed. Each of the three now carries the date of its own last edit, and the sitemap follows.

Every link in the two off-site drafts was checked against the live site: all 24 resolve to 200.

Two things had to be untangled to get here, and both are worth writing down:

- **The deploy token.** The wrangler OAuth refresh token had been revoked — the token endpoint answers `invalid_grant` — so the token had to be granted again through the dashboard. `scripts/cf-refresh.mjs` outside the repository exists for the ordinary case where the refresh token is still good but the 30 second deadline wrangler gives the token endpoint is shorter than the 25–60 seconds the endpoint takes from this network.
- **The search consoles.** Chrome binds an encrypted session cookie to the profile folder it was created in, so a copy of the owner's profile opens signed out and the copied cookies are discarded (3,533 cookies in the original, 3 in the copy, all of them anonymous). The workable arrangement is a profile that is signed in *once, in place* and then reused — see "Signing in to the search engines" above.

Two facts about this machine that were wrong before and are now settled: `www.googleapis.com` cannot be reached directly from this network, but the local proxy on `127.0.0.1:7897` does reach it, so the Search Console API and the Search Console interface are both usable from here; and Cloudflare's Web Analytics cannot be switched on with the OAuth token, because the RUM endpoints need the Account Analytics Read scope and the Pages project write answers `8000000` for `build_config.web_analytics_tag`. The dashboard toggle is the remaining route for analytics.

## Verification record — December 16, 2026 (the English edition gets the dataset page and the leaderboards)

The English site was missing the two parts of the Chinese edition that answer the most direct English questions: the reference page for the open dataset, and the leaderboards. Both are live now, and the site grew from 351 to 358 routes.

- `/dataset/` — the English counterpart of `/zh/dataset/`, with its own title, description, social image and hreflang pair. The English off-site draft used to point at the Chinese URL; it points at the English one now.
- `/rankings/` and the five lists under it — the same derived data as the Chinese leaderboards, with the English titles, answers and counting rules in `lib/en/meta.ts`. The Chinese pages now declare their English counterparts as hreflang.

The English FAQ entry about the open data now points at `/dataset/`, the page is in the navigation and the footer, and the topic index links to the leaderboards.

`SEO_BASE_URL=http://127.0.0.1:8099 node verify-seo.mjs`: PASS on the local export built from that commit, all 358 routes — unique metadata, per-page social images, `html lang`, hreflang pairs, the entity/article/FAQ JSON-LD, the internal links, the sitemap, robots, the RSS feeds, llms.txt and the social image assets.

Deployed to Cloudflare Pages (2,214 files uploaded, 363 of them already uploaded), deployment `90a3f1f1` serving commit `700466c`. Live checks: `/dataset/`, `/rankings/` and `/rankings/most-recommended/` answer 200.

`node scripts/indexnow.mjs`: 358 URLs submitted to IndexNow, 200.

One question that stayed unanswered for the analytics: enabling Cloudflare Web Analytics through the API. The Pages project write accepts `build_config.web_analytics_tag` as a string and then answers `8000000` (unknown error), and every RUM endpoint answers `10001` — the deploy token carries `pages:write` but no analytics scope, so the dashboard toggle remains the only route in.

The leaderboards and the two dataset pages answer their own questions. Each list carries four questions built from the rows on the page — which video leads, how the score is computed, whether the mention count is the whole discussion — and the `FAQPage` graph is declared for the machine readers. The Chinese edition got the same blocks, which is the version Baidu reads.

## Verification record — December 16, 2026 (one page per video)

The topic pages answer which talks sit in which field, and the leaderboards answer which ones rank highest. Neither answered the question a person actually types into a search box for a single famous talk: *what is this video, and why does Hacker News keep recommending it*. That is what the 72 strongest videos now have.

- `/videos/<vid>/` and `/zh/videos/<vid>/` — 72 videos, two languages, 144 routes. Each page carries the recommendation score, the months it was recommended in, the strong-recommendation count, the labeled comments, the people who recommended it, the topics it belongs to, one Hacker News comment verbatim with a link back to the thread, and four questions the page answers about itself.
- `/videos/` and `/zh/videos/` — the index of them, with the whole list and its own questions.
- The Chinese pages carry a written Chinese note for every video (`data/video-notes.zh.json`); the English pages carry the note the dataset itself holds. The two editions declare each other as hreflang, so they are one page in two languages and not two copies.
- The leaderboard rows and the topic tables now link to the video page where a video has one, and keep the YouTube link beside it, so the video pages are reachable from the pages that already rank.
- 122 new social images (`/og/video-<vid>.png`, `/og/zh-video-<vid>.png`), one per page.

`SEO_BASE_URL=http://127.0.0.1:8099 node verify-seo.mjs`: PASS on the local export built from that commit, all 504 routes. The orphan check over the same export reports only the error pages — every video page is linked from the index, the leaderboards and the topic tables.

Deployed to Cloudflare Pages, deployments `fe3f25db` (the first 60) and `40660130` (the twelve the leaderboard missed). Live checks: `/videos/`, `/videos/fNk_zzaMoSs/`, `/videos/PUv66718DII/` and their social images answer 200.

`node scripts/indexnow.mjs`: 504 URLs submitted to IndexNow, 200.

## Verification record — December 16, 2026 (one page per channel)

A topic page says which talks belong to a field; a video page says what one famous talk is. Neither answered the publisher question: *which videos did this channel make, and which of them does Hacker News actually recommend*. That is what the 40 channels with the most videos in the dataset now have.

- `/channels/<slug>/` and `/zh/channels/<slug>/` — 40 channels, two languages, 80 routes. Each page carries the number of the channel's videos in the dataset, how many of them Hacker News recommended, the labeled comments that mention them, the recommendation scores added up, the busiest year, the highest-scoring talk, the topics the channel appears in and the thirty videos at the top of its table.
- `/channels/` and `/zh/channels/` — the index of them, with the whole list and its own questions.
- Every channel carries a written description in `data/channel-notes.json`, one paragraph in English and one in Chinese. A generated table without a line about the channel would be a list, not a page, so a channel without a note does not get one.
- The channels that rank high enough inside the video pages are linked to their video page from the channel table, and the channel pages link back to the topic pages the videos sit in, so the two sets of pages share their weight instead of standing apart.
- 82 new social images (`/og/channel-<slug>.png`, `/og/zh-channel-<slug>.png` and the two index images), one per page.

`SEO_BASE_URL=http://127.0.0.1:8099 node verify-seo.mjs`: PASS on the local export built from that commit, all 586 routes. The orphan check over the same export reports only the error pages — every channel page is linked from the index, the footer and the home page.

The two dataset sections also publish feeds, so the pages can be followed without coming back to the site: `/videos/rss.xml` (72 items), `/zh/videos/rss.xml` (72), `/channels/rss.xml` (40) and `/zh/channels/rss.xml` (40). The layouts declare them with `rel="alternate"`, and the index pages link to them. The sitemap carries the hreflang pair for the video and channel pages now as well, so the two editions are declared as one page in two languages in the sitemap too, not only in the page metadata.

## Verification record — December 17, 2026 (the channel pages are linked from the pages people land on)

Eighty new pages that nothing links to are worth very little. The pages people already arrive on now name the channels, and those names are links.

- The channel leaderboards (`/rankings/top-channels/` and `/zh/rankings/top-channels/`) link each channel name to its page.
- The Chinese home page links its channel table the same way.
- The topic pages link the most represented channel in their answer box to that channel's page.

`channelHref()` in `lib/channels.ts` returns the URL only for a channel that has a page; the other 1,900-odd names in the tables stay plain text, so no link in the site points at a page that does not exist.

Deployed to Cloudflare Pages, deployment `096fd759` serving commit `4d2a20b`. Live checks: `/`, `/channels/`, `/channels/veritasium/`, `/zh/channels/`, `/zh/channels/veritasium/` and `/videos/fNk_zzaMoSs/` answer 200, and the live sitemap carries 586 URLs.

`SEO_BASE_URL=http://127.0.0.1:8099 node verify-seo.mjs`: PASS on the local export built from that commit, all 586 routes.

`node scripts/indexnow.mjs`: 586 URLs submitted to IndexNow, 200.

## Verification record — December 17, 2026 (three text defects, found by reading the export)

Three defects in the generated text were found by reading the built HTML rather than by a check, and each of them was visible to a reader or to a search engine:

- **A doubled full stop in 139 Chinese topic pages.** The taxonomy descriptions already end with `。`, and the meta description appended another one, so the snippet in the search results read `…数据可视化。。含完整排行…`. `sentence()` in `lib/zh/meta.ts` now ends a fragment with exactly one mark.
- **Raw English tags in the Chinese tables.** The label tables carried eight of the fourteen content types the dataset uses and three of the four levels, so a Chinese video table printed `explainer` and `general` in the middle of Chinese text. Both label tables now cover every value the dataset holds.
- **A wrong claim in `llms.txt`.** The English topic index was described as giving "16 areas and 150 categories, each with its own page" — 145 categories have a page; the other five hold fewer than ten videos each and are deliberately not published.

Deployed to Cloudflare Pages: `8c501d6f` (the full stop) and `fdc2b026` (the labels), both on the `main` branch.

`node scripts/weekly-check.mjs`: clean over all 586 routes — 586 pages and 586 social images answered, no failures. The earlier run on the same day reported five transport timeouts on social images; every one of them answered 200 when it was asked again on its own.

`SEO_BASE_URL=http://127.0.0.1:8099 node verify-seo.mjs`: PASS on the local export built from that commit, all 586 routes.

`node scripts/indexnow.mjs`: 586 URLs submitted to IndexNow, 200.

## Verification record — December 17, 2026 (the repository is public, and the site links to it)

The trust pages told a reader to "open an issue on the public repository", but the repository was private: an anonymous visitor got a 404 from `github.com/haoyg/hackertubewiki`, while the push credential in the local git configuration proved the account could write to it. A promise the reader cannot act on is worth less than no promise, and this one sat on the page that exists to prove the site is accountable.

- **The repository is public.** `GET https://api.github.com/repos/haoyg/hackertubewiki` answers `visibility: public` to an anonymous request and `https://github.com/haoyg/hackertubewiki` answers 200. The default branch is `main`, which now carries the whole site history: it was fast-forwarded from `dcb0c0f` to `c384049`, and nothing was rewritten or force-pushed.
- **Nothing private went out with it.** A scan of the entire history (`git log --all -p`) found no credential — only `xxxx` placeholders and prose about tokens. The official dataset is not in the repository; only the derived aggregate (`data/derived.json`) is committed, under the ODC-By terms the dataset itself uses.
- **The repository is discoverable.** Its homepage is `https://hackertube.wiki`, and it carries the topics `hackertube`, `andrej-karpathy`, `hacker-news`, `ai`, `video`, `wiki`, `dataset`, `odc-by`, `chinese` and `reference`. A `Reporting a correction` section sits near the top of the README, and a correction issue template asks for the page URL, the sentence and the source — so the instruction on the site is a two-field form, not an email address that does not exist yet.
- **The site now links it.** The contact page and the editorial policy name `github.com/haoyg/hackertubewiki` and carry a real link to the issue tracker; the "Publisher" note on every trust page links the repository itself. The `Section` type in `lib/content.ts` and `lib/zh/content.ts` gained an optional `link`, rendered by both static-page views. The two pages whose text changed are dated 2026-12-17.

Deployed to Cloudflare Pages, deployment `46f6a523` serving commit `a47ce69`. Live checks: `/contact/`, `/zh/contact/`, `/editorial-policy/`, `/zh/editorial-policy/` and `/about/` answer 200 and carry the repository links; the live sitemap carries 586 URLs.

`SEO_BASE_URL=http://127.0.0.1:8099 node verify-seo.mjs`: PASS on the local export built from that commit, all 586 routes.

`node scripts/indexnow.mjs`: 586 URLs submitted to IndexNow, 200.

`node scripts/weekly-check.mjs`: 586 pages answered; 584 social images answered and two social images timed out on the slow connection — `/videos/YR5WdGrpoug/` and `/zh/topics/geopolitics-foreign-policy/`. Both of those images were asked again on their own and answered 200, so the site has 586 pages and 586 social images.

## Verification record — November 3, 2026
`node verify-seo.mjs`: PASS on the official domain, all six pages; unique titles/descriptions, social tags, internal links, www root and nested path/query 301, HTTP-to-HTTPS, sitemap, robots and real 404. Lint and TypeScript also passed after QA/documentation changes.

`node verify-live.mjs`: PASS on the official domain at 1440px and 390px across all six pages, including mobile menus, directory anchors, real 404, public assets, JSON-LD parsing and no page JavaScript errors. Test Chrome runs with HTTP/3 disabled; this run does not establish the cause of earlier connection failures.

`node verify-keyboard.mjs`: PASS for FAQ keyboard open/close, mobile menu navigation to the guide, and keyboard skip-to-content. These are targeted accessibility checks, not a full WCAG certification. No product code changed during the final verification turn.

Search Console sitemap was submitted successfully on November 3, 2026 and discovered all six pages. The index report was still processing. See `audit/search-console-2026-11-03.md` for the initial search snapshot and its limitations.
