# HackerTube Wiki

Independent, unofficial English editorial guide. Six pages, no database, accounts, video hosting, or paid APIs.

## Local development

Node.js 22 or newer. Run `npm ci`, `npm run dev`. Check with `npm run lint`, `npm run typecheck`, and `npm run build`.

## Deployment

This is a Next.js static export. Build command: `npm run build`. Publish directory: `out`. Deploy on Cloudflare Pages using a Git-connected project, with no framework worker or server runtime required. Set the production custom domain to `hackertube.wiki` and redirect www to the apex domain. Keep HTTPS enabled. For another static host, serve `out/404.html` with a real 404 status and support directory indexes. No secrets or environment variables are required.

## Editorial verification gate

Official interface and About page retrieved and reviewed on November 2, 2026. The personal blog remains inaccessible. Search results identified https://karpathy.bearblog.dev/hacker-tube/ and https://hackertube.org/ ; official site access later succeeded outside the sandbox. The visible source notes disclose that limitation. Before launch, review remaining editorial caveats, especially current access terms and the personal announcement. Official About confirms author attribution, topic browsing and Claude Code involvement. Then update the articles with the verified details and source evidence. Do not replace unknown details with search snippets. Exact video counts and model/timing claims are deliberately omitted.

Content lives in `lib/content.ts`; shared article rendering in `app/[slug]/page.tsx`. Update the editorial date only when the content is actually reviewed. The social share image is original typography-based artwork, generated locally with `node make-og.mjs`.

## External launch tasks

Connect DNS to the chosen host, test production HTTPS and canonical redirects, and submit `/sitemap.xml` in Google Search Console. No search ranking or performance score is promised. Monitor actual query data before expanding the fixed six-page scope.


## Cloudflare project

Cloudflare Pages project: `hackertube-wiki` (production branch `main`). Static deployment command: `npx wrangler@4.45.0 pages deploy out --project-name hackertube-wiki --branch main --commit-dirty=true`. The CLI is pinned because newer CLI versions attempt framework migration; this site needs only static assets. Registrar: Namecheap. Custom domain activation requires DNS setup and HTTPS verification.

Nameservers saved and confirmed after reload in Namecheap on 2026-11-02: alaric.ns.cloudflare.com and becky.ns.cloudflare.com. At verification time public DNS still returned Namecheap nameservers; Cloudflare zone initializing and custom-domain certificates pending. Do not claim custom-domain launch until DNS and HTTPS checks succeed.
