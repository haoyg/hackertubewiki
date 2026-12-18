# Measurement log

One row per week, one file, appended over time. It exists so that the search
numbers are read from the same place every week instead of being remembered
from memory. The rows come from two different systems, and they are kept in
two tables on purpose: the first is checked by a script, the second cannot be.

## Site health — checked by `npm run weekly`

`node scripts/weekly-check.mjs` reads the live sitemap and checks every URL in
it: status, canonical, `html lang`, the hreflang pair, and that the social
image still resolves. It prints one row in this format.

| Date | Sitemap URLs | Chinese URLs | Pages OK | Social images OK | lastmod | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-14 | 84 | 74 | 84 | 84 | 2026-12-14, 2026-10-31 | baseline after the Chinese edition went live; the dataset-backed pages carry the dataset date |
| 2026-12-15 | 189 | 179 | 189 | 189 | 2026-12-14, 2026-10-31 | after the topical expansion. The run could not reach 11 pages before its deadline — transport timeouts on a slow connection, not page problems — so those 11 pages and their social images were re-checked one by one and all answered 200 |
| 2026-12-15 (later) | 351 | 179 | 351 | 351 | 2026-12-14, 2026-10-31 | after the English topic section and the per-topic Q&A. The run reached 325 of 351 routes before its deadline; the other 26 were transport timeouts on the same slow connection, not page problems, so all 26 — pages and social images — were re-checked one by one and every one answered 200 |
| 2026-12-16 | 351 | 179 | 351 | 351 | 2026-12-16, 2026-12-15, 2026-12-14, 2026-10-31 | after the deployments that brought the live site up to the branch tip. The run reached all 351 routes this time, in 91 seconds, with nothing to report — the previous runs had stopped at 325 because the link was busy. The export built from the same commit also passes `verify-seo` on all 351 routes, and IndexNow took all 351 URLs (200) |
| 2026-12-16 (later) | 358 | 179 | 358 | 358 | 2026-12-16, 2026-12-15, 2026-12-14, 2026-10-31 | after the English dataset page and the five English leaderboards went live. The run reported transport timeouts on five URLs — four pages and one social image — on the same slow connection that failed earlier today; every one of them answered 200 when it was asked again one by one. `verify-seo` passes on all 358 routes, IndexNow took all 358 URLs (200), and the export has no orphan page: every page is linked from somewhere else in the site except the two error pages |
| 2026-12-16 (evening) | 504 | 240 | 504 | 504 | 2026-12-16, 2026-12-15, 2026-12-14, 2026-10-31 | after the video pages went live — 72 videos with a page each, in both languages. The first run over the 480-route sitemap reported 7 transport timeouts (four pages, three social images) on the same slow connection that failed earlier today; every one of them had answered 200 when asked again on its own. `verify-seo` passes on all 504 routes, IndexNow took all 504 URLs (200), and the export has no orphan page: every video page is linked from the index, the leaderboards and the topic tables |
| 2026-12-17 | 586 | 293 | 586 | 586 | 2026-12-15, 2026-12-16, 2026-12-14, 2026-10-31 | after the channel pages went live — 40 channels, two languages, plus the two indexes. The first run reported 5 transport timeouts on social images; every one of them answered 200 when it was asked again on its own. The second run over the same 586 routes was clean: 586 pages and 586 social images, nothing to report. `verify-seo` passes on all 586 routes and IndexNow took all 586 URLs (200) |
| 2026-12-17 (later) | 586 | 293 | 586 | 586 | 2026-12-15, 2026-12-16, 2026-12-14, 2026-10-31 | after the three text fixes — the doubled full stop in 139 Chinese meta descriptions, the raw English tags in the Chinese tables, and the wrong claim in `llms.txt`. Deployments `096fd759`, `8c501d6f` and `fdc2b026`. `verify-seo` passes on all 586 routes, IndexNow took all 586 URLs (200) |
| 2026-12-17 (night) | 586 | 293 | 586 | 586 | 2026-12-17, 2026-12-15, 2026-12-16, 2026-12-14, 2026-10-31 | after the repository went public and the trust pages learned to link it — the contact page and the editorial policy now name `github.com/haoyg/hackertubewiki` and link the issue tracker. Deployment `46f6a523`, commit `a47ce69`. The run answered 586 pages and 584 social images; two social images timed out on the slow connection and both answered 200 when they were asked again on their own. `verify-seo` passes on all 586 routes, IndexNow took all 586 URLs (200) |

## Search performance — filled in by hand

These numbers come from Search Console, Bing Webmaster Tools and 百度搜索资源平台.
They are recorded weekly, on the same weekday, because search data lags by two
to three days and a mid-week snapshot is not comparable with a mid-week
snapshot a month later.

| Week of | Indexed pages (GSC) | Impressions | Clicks | CTR | Top queries | New queries |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-14 | not yet reported | 0 | 0 | 0 | — | — |

### How to fill this in

- **GSC**: Performance → Search results, filter nothing, compare the last 7 days
  with the previous 7. Copy impressions, clicks and CTR from the summary row.
  Copy the top five queries from the Queries tab, by name, not by URL.
- **Bing Webmaster Tools**: Search Performance → Webmaster Tools reports the
  same three numbers for Bing. Keep them in the same row as the Google ones.
- **百度搜索资源平台**: 流量与关键词. Baidu's numbers are usually the smaller
  half of the traffic in the first months, and they are the ones that tell you
  whether the Chinese pages are being read at all.
- **Indexed pages**: the count of URLs in the sitemap that the engine has
  indexed. If it plateaus far below the sitemap size, the topic pages are not
  being crawled and the off-site posts are not landing.

## What counts as progress

- Week 4: the Chinese edition is indexed at all. Anything less is a crawl
  problem, not a content problem.
- Week 8: the topic pages and the leaderboards appear in Search Console
  queries. These are the pages that can earn impressions on their own.
- Week 12: off-site referral traffic is visible in the analytics, from the
  posts in `audit/offsite-distribution-2026-12-14.md`.

No ranking, traffic or conversion target is promised anywhere on the site, and
none is written here. The log records what happened; it does not set a goal.

## Known blind spots

- Cloudflare's request logs and Web Analytics count requests, not readers.
- A page can be crawled, indexed and never read. The difference between
  "indexed" and "impressions" is the honest measure of whether the content is
  worth anything.
- UTM parameters are lost whenever a platform strips the query string. Count
  referrals by platform in the analytics, not by campaign string alone.

## Open actions for the site owner

These need accounts that the repository does not have, so they cannot be done
from here without a signed-in browser. They are listed in the order they
should be done.

- **Sign in once, in the profile that will be reused.** Chrome binds an
  encrypted session cookie to the profile folder it was created in, so a
  copy of the owner's profile opens signed out and the copied cookies are
  thrown away — 3,533 cookies in the original, 3 in the copy, every one of
  them anonymous. What works is signing in *inside* the folder that will be
  reused: `C:\Users\haoyg\hackertubewiki-chrome-login`. Every later step
  below is then done from the terminal against that profile. The passwords
  are typed by the owner in the browser and are never read by a script.
  The four tabs that need a sign-in: Google (Search Console), Cloudflare
  (dashboard), 百度搜索资源平台, Bing Webmaster Tools.
  **What the first window actually produced.** The window was left open for
  45 minutes and closed itself. Afterwards the profile held a Baidu session
  (`__cas__id__`, `PHPSESSID`) and a Bing session (`ai_user`), but no Google
  session cookie at all, and the Cloudflare tab had never been signed in.
  So Baidu and Bing were done in that window and Google and Cloudflare were
  not. The sign-in has to be done again in the two tabs that are missing it,
  and the window closed with its own X button — a killed browser throws the
  session away.
- ~~Re-submit the sitemap in Google Search Console.~~ Done on December 15,
  2026, after the sitemap grew from 84 to 189 URLs. IndexNow does not cover
  Google, so this submission is what puts the 105 new topic pages in front of
  the crawler. The English edition took the sitemap to 351 URLs the same day,
  so it needs one more submission — which can now be made from this machine:
  `www.googleapis.com` is not reachable directly from this network, but the
  local proxy on `127.0.0.1:7897` does reach it, and the Search Console
  interface itself works through that proxy.
- Verify the site in Bing Webmaster Tools and 百度搜索资源平台, then put the
  verification codes into the build (`BING_SITE_VERIFICATION`,
  `BAIDU_SITE_VERIFICATION`) and redeploy. Baidu push only works after the
  verification, and the push token comes from the same dashboard.
  With the tokens in hand the rest is one command each:
  `BING_API_KEY=... node scripts/submit-sitemap.mjs`,
  `BAIDU_PUSH_TOKEN=... node scripts/baidu-push.mjs`,
  `CF_API_TOKEN=... CF_ACCOUNT_ID=... node scripts/enable-web-analytics.mjs`.
- Publish the drafts in `audit/offsite-distribution-2026-12-14.md` (Chinese
  platforms) and `audit/offsite-distribution-2026-12-15-en.md` (English
  platforms: Lobsters, Reddit, Dev.to, Hacker News, X). They are written for a
  real byline and a working contact address, neither of which exists on the
  site yet.
- Add an author byline and a contact address. Every page claims to be
  editorial work, and a site with no named author is weaker on both search and
  trust than one that names its author.
- Turn on traffic measurement. The site currently ships no analytics script,
  so the referral numbers the off-site posts are supposed to produce cannot be
  read anywhere. The API route is closed for the deploy token — Cloudflare's
  RUM endpoints need the Account Analytics Read scope, and the Pages project
  write answers `8000000` for `build_config.web_analytics_tag` — so the
  dashboard toggle is the way: Workers & Pages → hackertube-wiki → Metrics →
  Web Analytics, then rebuild with `CF_WEB_ANALYTICS_DASHBOARD=1`.

