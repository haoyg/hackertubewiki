import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';

const base = process.env.SEO_BASE_URL ?? 'https://hackertube.wiki';
const isProduction = base === 'https://hackertube.wiki';

const paths = [
  '/',
  '/what-is-hackertube/',
  '/how-to-use-hackertube/',
  '/hackertube-claude-code/',
  '/hackertube-vs-youtube/',
  '/faq/',
  '/about/',
  '/editorial-policy/',
  '/privacy/',
  '/contact/',
];

const browser = await chromium.launch({channel: 'chrome', headless: true});
const page = await browser.newPage();
const titles = new Set();
const descriptions = new Set();
const images = new Set();
const checked = new Set();

async function network(action) {
  let error;
  for (let i = 0; i < 3; i++) {
    try {
      return await action();
    } catch (e) {
      error = e;
      console.log('Network retry', i + 1);
    }
  }
  throw error;
}
const get = (url, options = {}) => network(() => page.request.get(url, {timeout: 20000, ...options}));

const pageErrors = [];
page.on('pageerror', e => pageErrors.push(e.message));

for (const path of paths) {
  await network(() => page.goto(base + path, {waitUntil: 'domcontentloaded', timeout: 20000}));

  const title = await page.title();
  const description = await page.locator('meta[name="description"]').getAttribute('content');
  titles.add(title);
  descriptions.add(description);

  assert.ok(title.length > 10, `${path} title too short`);
  assert.ok(description && description.length > 60, `${path} description too short`);

  const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
  assert.ok(canonical && canonical.startsWith('https://hackertube.wiki'), `${path} canonical`);
  assert.ok(canonical.endsWith('/'), `${path} canonical must end with a slash`);

  const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
  const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
  const ogType = await page.locator('meta[property="og:type"]').getAttribute('content');
  assert.ok(ogImage && ogTitle && ogType, `${path} social tags`);
  images.add(ogImage);

  const twitterCard = await page.locator('meta[name="twitter:card"]').getAttribute('content');
  assert.equal(twitterCard, 'summary_large_image', `${path} twitter card`);
  assert.ok(await page.locator('meta[name="twitter:image"]').getAttribute('content'), `${path} twitter image`);

  assert.equal(await page.locator('h1').count(), 1, `${path} h1 count`);

  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  assert.ok(blocks.length > 0, `${path} missing JSON-LD`);
  const graph = [];
  for (const block of blocks) {
    const parsed = JSON.parse(block);
    graph.push(...(parsed['@graph'] ?? [parsed]));
  }
  const types = graph.map(n => n['@type']);
  assert.ok(types.includes('WebPage') || types.includes('Article') || types.includes('FAQPage'), `${path} JSON-LD types: ${types}`);
  const org = graph.find(n => n['@type'] === 'Organization');
  assert.ok(org && org['@id'] && org.sameAs && org.logo, `${path} organization entity`);
  const article = graph.find(n => n['@type'] === 'Article');
  if (article) {
    assert.ok(article.author && article.publisher, `${path} article author/publisher`);
    assert.ok(article.datePublished && article.dateModified, `${path} article dates`);
    assert.ok(article.image && article.mainEntityOfPage, `${path} article image/mainEntityOfPage`);
  }
  const faqPage = graph.find(n => n['@type'] === 'FAQPage');
  if (faqPage) {
    assert.ok(faqPage.mainEntity.length >= 4, `${path} FAQ questions`);
  }

  const links = await page.locator('main a[href^="/"], footer a[href^="/"]').evaluateAll(es => [...new Set(es.map(e => e.getAttribute('href')))]);
  for (const href of links) {
    if (checked.has(href)) continue;
    const r = await get(base + href);
    checked.add(href);
    assert.equal(r.status(), 200, href);
  }
  console.log('PASS metadata, social tags, JSON-LD, internal links', path);
}

assert.equal(titles.size, paths.length, 'titles are not unique');
assert.equal(descriptions.size, paths.length, 'descriptions are not unique');
assert.equal(images.size, paths.length, 'og images are not unique per page');

const sitemap = await (await get(base + '/sitemap.xml')).text();
const origin = 'https://hackertube.wiki';
for (const path of paths) assert.ok(sitemap.includes(origin + path), `sitemap missing ${path}`);
assert.equal((sitemap.match(/<url>/g) ?? []).length, paths.length, 'sitemap url count');
assert.ok(/<lastmod>2026-12-14<\/lastmod>/.test(sitemap), 'sitemap lastmod');

assert.ok((await (await get(base + '/robots.txt')).text()).includes(origin + '/sitemap.xml'));

const rss = await get(base + '/rss.xml');
assert.equal(rss.status(), 200);
assert.ok((rss.headers()['content-type'] ?? '').includes('xml'), 'rss content type');
const rssText = await rss.text();
assert.ok(rssText.startsWith('<?xml'), 'rss xml header');
assert.equal((rssText.match(/<item>/g) ?? []).length, 5, 'rss item count');

const llms = await get(base + '/llms.txt');
assert.equal(llms.status(), 200);
assert.ok((await llms.text()).includes('hackertube.wiki'), 'llms.txt content');

for (const path of paths) {
  const slug = path.replace(/^\//, '').replace(/\/$/, '');
  const image = await get(base + (slug ? '/og/' + slug + '.png' : '/og.png'));
  assert.equal(image.status(), 200, 'og image ' + slug);
}

if (isProduction) {
  for (const path of ['/', '/how-to-use-hackertube/?from=test']) {
    const r = await get('https://www.hackertube.wiki' + path, {maxRedirects: 0});
    assert.equal(r.status(), 301);
    assert.equal(r.headers().location, base + path);
  }
  const http = await get('http://hackertube.wiki/', {maxRedirects: 0});
  assert.ok([301, 308].includes(http.status()));
  assert.equal(http.headers().location, base + '/');
}

assert.equal((await get(base + '/missing-check-page/')).status(), 404);
assert.deepEqual(pageErrors, []);
await browser.close();
console.log('PASS unique metadata, per-page social images, entity and article JSON-LD, internal links, sitemap, robots, RSS, llms.txt, OG assets' + (isProduction ? ', www and HTTP redirects, real 404' : ''));
