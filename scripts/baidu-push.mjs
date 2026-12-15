import {readFileSync, existsSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

/**
 * Submits the sitemap to Baidu's URL submission API (主动推送).
 *
 * The token comes from 百度搜索资源平台 → 链接提交 → 主动推送, and belongs to the
 * account that owns the site. It is read from the environment and never stored
 * in the repository.
 *
 *   BAIDU_PUSH_TOKEN=xxxx node scripts/baidu-push.mjs
 *
 * Run it after a deployment. Baidu's endpoint accepts up to 2,000 URLs per
 * request; the sitemap is 351, so one call is enough.
 */
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const token = process.env.BAIDU_PUSH_TOKEN ?? '';
const site = process.env.BAIDU_SITE ?? 'hackertube.wiki';
const base = process.env.BAIDU_BASE_URL ?? 'https://hackertube.wiki';

if (!token) {
  console.error('BAIDU_PUSH_TOKEN is not set. Get it from 百度搜索资源平台 → 链接提交 → 主动推送.');
  process.exit(1);
}

const sitemapPath = join(root, 'out', 'sitemap.xml');
const sitemap = existsSync(sitemapPath)
  ? readFileSync(sitemapPath, 'utf8')
  : await (await fetch(`${base}/sitemap.xml`)).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);

if (urls.length === 0) {
  console.error('No URLs found in the sitemap.');
  process.exit(1);
}

const response = await fetch(`https://data.zz.baidu.com/urls?site=${encodeURIComponent(site)}&token=${token}`, {
  method: 'POST',
  headers: {'content-type': 'application/json'},
  body: JSON.stringify({urls}),
});

const text = await response.text();
console.log(`Baidu push: ${urls.length} URLs submitted for ${site} — ${response.status}`);
console.log(text.trim());
if (!response.ok) process.exit(1);
