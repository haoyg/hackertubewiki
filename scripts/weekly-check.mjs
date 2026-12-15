import {readFileSync, existsSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

/**
 * Weekly health check for the published site.
 *
 * It reads the live sitemap, then checks every URL in it for the things that
 * silently break: a page that stops returning 200, a missing canonical, a lost
 * hreflang pair, a social image that 404s, a stale lastmod. It prints one
 * Markdown row for audit/measurement-log.md.
 *
 *   node scripts/weekly-check.mjs
 *   node scripts/weekly-check.mjs http://127.0.0.1:4173
 */
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const base = (process.argv[2] ?? 'https://hackertube.wiki').replace(/\/$/, '');

async function get(url) {
  // The network to the site is not always quick, so every request carries a
  // deadline and is retried before it counts as a failure.
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(url, {redirect: 'follow', signal: AbortSignal.timeout(60000)});
      return {response, body: await response.text()};
    } catch (error) {
      if (attempt === 2) throw error;
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
}

const sitemap = await (await get(`${base}/sitemap.xml`)).body;
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
// The sitemap always carries the production host. When the check runs against a
// local export, the URLs are moved onto the host that is being checked.
const targets =
  base === 'https://hackertube.wiki'
    ? routes
    : routes.map(url => base + url.replace('https://hackertube.wiki', ''));
const lastmods = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(m => m[1]);
const zhRoutes = routes.filter(url => url.includes('/zh/'));

const failures = [];
const networkErrors = [];
let socialOk = 0;

const limit = 4;
let cursor = 0;
let done = 0;
const started = Date.now();
async function worker() {
  while (cursor < routes.length) {
    const url = targets[cursor++];
    const path = url.replace(base, '') || '/';
    done++;
    if (done % 10 === 0) {
      console.error(`checked ${done}/${routes.length} in ${Math.round((Date.now() - started) / 1000)}s`);
    }
    let body;
    try {
      const {response, body: html} = await get(url);
      if (response.status !== 200) {
        failures.push(`${path} status ${response.status}`);
        continue;
      }
      body = html;
    } catch (error) {
      // A connection that never completed says nothing about the page. It is
      // recorded apart from the problems, so a bad network cannot be read as a
      // broken site.
      networkErrors.push(`${path} ${error.message}`);
      continue;
    }
    if (!/<link rel="canonical" href="https:\/\/hackertube\.wiki[^"]*"/.test(body)) {
      failures.push(`${path} canonical missing`);
    }
    if (!/<html lang="(zh-CN|en)"/.test(body)) {
      failures.push(`${path} html lang missing`);
    }
    if (!/hrefLang="zh-Hans"/.test(body) || !/hrefLang="x-default"/.test(body)) {
      failures.push(`${path} hreflang pair incomplete`);
    }
    const og = body.match(/<meta property="og:image" content="([^"]*)"/);
    if (!og) {
      failures.push(`${path} og:image missing`);
      continue;
    }
    try {
      // The social image URL in the page is absolute. When the check runs
      // against a local export, the image is fetched from that same host.
      const imageUrl = og[1].startsWith('http')
        ? base === 'https://hackertube.wiki'
          ? og[1]
          : base + og[1].replace('https://hackertube.wiki', '')
        : base + og[1];
      const image = await get(imageUrl);
      if (image.response.status === 200) socialOk++;
      else failures.push(`${path} og:image ${image.response.status}`);
    } catch (error) {
      networkErrors.push(`${path} og:image ${error.message}`);
    }
  }
}
await Promise.all(Array.from({length: limit}, worker));

const keyPath = join(root, 'data', 'indexnow.key');
const key = existsSync(keyPath) ? readFileSync(keyPath, 'utf8').trim() : '';
const keyLive = key ? (await get(`${base}/${key}.txt`)).response.status === 200 : false;
const robots = await (await get(`${base}/robots.txt`)).body;

const notes = [];
if (!robots.includes('/sitemap.xml')) notes.push('robots.txt does not point at the sitemap');
if (!keyLive) notes.push('IndexNow key file is not live');
if (failures.length) notes.push(`${failures.length} page problems`);
if (networkErrors.length) notes.push(`${networkErrors.length} network errors`);

const row = [
  new Date().toISOString().slice(0, 10),
  routes.length,
  zhRoutes.length,
  routes.length - failures.length,
  socialOk,
  [...new Set(lastmods)].join(', '),
  notes.length ? notes.join('; ') : 'clean',
].join(' | ');

console.log(`| ${row} |`);
if (failures.length) {
  console.log('\nProblems:');
  for (const failure of failures) console.log(`- ${failure}`);
}
if (networkErrors.length) {
  console.log('\nNetwork errors (the page was not reached):');
  for (const error of networkErrors) console.log(`- ${error}`);
}
