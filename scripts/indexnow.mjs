import {readFileSync, existsSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

/**
 * Submits the live sitemap to IndexNow.
 *
 * Run it after a deployment, not before: the key file has to be live at
 * https://hackertube.wiki/<key>.txt before the endpoint will accept the URLs.
 *
 *   node scripts/indexnow.mjs
 *   node scripts/indexnow.mjs https://hackertube.wiki
 */
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const base = (process.argv[2] ?? 'https://hackertube.wiki').replace(/\/$/, '');
const keyPath = join(root, 'data', 'indexnow.key');

if (!existsSync(keyPath)) {
  console.error('data/indexnow.key is missing.');
  process.exit(1);
}
const key = readFileSync(keyPath, 'utf8').trim();

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
if (urls.length === 0) {
  console.error(`No URLs found in ${base}/sitemap.xml`);
  process.exit(1);
}

const body = {
  host: new URL(base).host,
  key,
  keyLocation: `${base}/${key}.txt`,
  urlList: urls,
};

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: {'content-type': 'application/json'},
  body: JSON.stringify(body),
});

const text = await response.text();
console.log(`IndexNow: ${urls.length} URLs submitted to ${body.host} — ${response.status} ${response.statusText}`);
if (text.trim()) console.log(text.trim());
if (!response.ok) process.exit(1);
