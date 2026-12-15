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
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      // A plain fetch has no timeout, so one stalled connection would hang the
      // whole run. Every request carries its own deadline.
      const response = await fetch(url, {redirect: 'follow', signal: AbortSignal.timeout(20000)});
      return {response, body: await response.text()};
    } catch (error) {
      if (attempt === 2) throw error;
      await new Promise(resolve => setTimeout(resolve, 1500));
    }
  }
}

const sitemap = await (await get(`${base}/sitemap.xml`)).body;
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const lastmods = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(m => m[1]);
const zhRoutes = routes.filter(url => url.includes('/zh/'));

const failures = [];
let socialOk = 0;

const limit = 4;
let cursor = 0;
let done = 0;
async function worker() {
  while (cursor < routes.length) {
    const url = routes[cursor++];
    const path = url.replace(base, '') || '/';
    done++;
    if (done % 25 === 0) console.error(`checked ${done}/${routes.length}`);
    try {
      const {response, body} = await get(url);
      if (response.status !== 200) {
        failures.push(`${path} status ${response.status}`);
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
      } else {
        const image = await get(og[1].startsWith('http') ? og[1] : base + og[1]);
        if (image.response.status === 200) socialOk++;
        else failures.push(`${path} og:image ${image.response.status}`);
      }
    } catch (error) {
      failures.push(`${path} ${error.message}`);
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
