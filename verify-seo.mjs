import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';

const base = process.env.SEO_BASE_URL ?? 'https://hackertube.wiki';
const isProduction = base === 'https://hackertube.wiki';
const origin = 'https://hackertube.wiki';

const browser = await chromium.launch({channel: 'chrome', headless: true});
const page = await browser.newPage();

async function network(action) {
  let error;
  for (let i = 0; i < 4; i++) {
    try {
      return await action();
    } catch (e) {
      error = e;
      console.log('Network retry', i + 1);
    }
  }
  throw error;
}
const get = (url, options = {}) => network(() => page.request.get(url, {timeout: 90000, ...options}));

const pageErrors = [];
page.on('pageerror', e => pageErrors.push(e.message));

const attr = (html, pattern) => {
  const match = html.match(pattern);
  return match ? match[1] : null;
};

/** The deployed page list is taken from the sitemap, so the check covers
 *  exactly what a crawler would find. */
const sitemap = await (await get(base + '/sitemap.xml')).text();
assert.ok(sitemap.startsWith('<?xml'), 'sitemap xml header');
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
assert.ok(routes.length >= 80, `expected 80+ routes, found ${routes.length}`);
const routePaths = routes.map(url => url.replace(origin, ''));

const titles = new Set();
const descriptions = new Set();
const images = new Set();
const ogImages = new Map();

for (const path of routePaths) {
  const response = await get(base + path);
  assert.equal(response.status(), 200, `${path} status`);
  const html = await response.text();

  const title = attr(html, /<title>([^<]*)<\/title>/);
  const description = attr(html, /<meta name="description" content="([^"]*)"/);
  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
  const ogImage = attr(html, /<meta property="og:image" content="([^"]*)"/);
  const ogTitle = attr(html, /<meta property="og:title" content="([^"]*)"/);
  const twitterCard = attr(html, /<meta name="twitter:card" content="([^"]*)"/);
  const twitterImage = attr(html, /<meta name="twitter:image" content="([^"]*)"/);

  assert.ok(title && title.length > 10, `${path} title`);
  assert.ok(description && description.length > 40, `${path} description`);
  assert.ok(canonical && canonical.startsWith(origin), `${path} canonical`);
  assert.ok(canonical.endsWith('/'), `${path} canonical must end with a slash`);
  assert.ok(ogImage && ogTitle, `${path} social tags`);
  assert.equal(twitterCard, 'summary_large_image', `${path} twitter card`);
  assert.ok(twitterImage, `${path} twitter image`);

  const lang = attr(html, /<html lang="([^"]*)"/);
  assert.ok(lang, `${path} html lang`);
  assert.equal(lang, path.startsWith('/zh/') ? 'zh-CN' : 'en', `${path} html lang value`);

  const alternates = [...html.matchAll(/<link rel="alternate" hrefLang="([^"]*)" href="([^"]*)"/g)];
  const hreflangs = alternates.map(m => m[1]);
  assert.ok(hreflangs.includes('zh-Hans'), `${path} missing zh-Hans hreflang`);
  assert.ok(hreflangs.includes('x-default'), `${path} missing x-default hreflang`);
  if (!path.startsWith('/zh/')) {
    assert.ok(hreflangs.includes('en'), `${path} missing en hreflang`);
  }

  titles.add(title);
  descriptions.add(description);
  images.add(ogImage);
  ogImages.set(path, ogImage);
}

assert.equal(titles.size, routePaths.length, 'titles are not unique');
assert.equal(descriptions.size, routePaths.length, 'descriptions are not unique');
assert.equal(images.size, routePaths.length, 'og images are not unique per page');

assert.equal((sitemap.match(/<url>/g) ?? []).length, routePaths.length, 'sitemap url count');
assert.ok(/<lastmod>2026-12-14<\/lastmod>/.test(sitemap), 'sitemap lastmod');

/** Deep checks on a representative sample of pages. */
const sample = [
  '/',
  '/what-is-hackertube/',
  '/faq/',
  '/about/',
  '/zh/',
  '/zh/what-is-hackertube/',
  '/zh/faq/',
  '/zh/topics/',
  '/zh/topics/ai-and-data/',
  '/zh/topics/machine-learning/',
  '/zh/rankings/',
  '/zh/rankings/most-recommended/',
  '/zh/dataset/',
  '/dataset/',
  '/videos/',
  '/videos/fNk_zzaMoSs/',
  '/zh/videos/',
  '/zh/videos/fNk_zzaMoSs/',
  '/channels/',
  '/channels/veritasium/',
  '/zh/channels/',
  '/zh/channels/veritasium/',
  '/zh/about/',
  '/topics/',
  '/topics/ai-and-data/',
  '/topics/quantum-computing/',
];

const checked = new Set();
for (const path of sample) {
  await network(() => page.goto(base + path, {waitUntil: 'domcontentloaded', timeout: 20000}));

  assert.equal(await page.locator('h1').count(), 1, `${path} h1 count`);

  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  assert.ok(blocks.length > 0, `${path} missing JSON-LD`);
  const graph = [];
  for (const block of blocks) {
    const parsed = JSON.parse(block);
    graph.push(...(parsed['@graph'] ?? [parsed]));
  }
  const types = graph.map(n => n['@type']);
  assert.ok(
    types.includes('WebPage') || types.includes('Article') || types.includes('FAQPage') || types.includes('CollectionPage') || types.includes('TechArticle'),
    `${path} JSON-LD types: ${types}`,
  );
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

  const links = await page
    .locator('main a[href^="/"], footer a[href^="/"]')
    .evaluateAll(es => [...new Set(es.map(e => e.getAttribute('href')))]);
  for (const href of links) {
    if (checked.has(href)) continue;
    const r = await get(base + href);
    checked.add(href);
    assert.equal(r.status(), 200, href);
  }
  console.log('PASS JSON-LD and internal links', path);
}

assert.ok((await (await get(base + '/robots.txt')).text()).includes(origin + '/sitemap.xml'));

for (const [feed, items] of [
  ['/rss.xml', 5],
  ['/zh/rss.xml', 5],
  ['/videos/rss.xml', 72],
  ['/zh/videos/rss.xml', 72],
  ['/channels/rss.xml', 40],
  ['/zh/channels/rss.xml', 40],
]) {
  const rss = await get(base + feed);
  assert.equal(rss.status(), 200, feed);
  assert.ok((rss.headers()['content-type'] ?? '').includes('xml'), feed + ' content type');
  const text = await rss.text();
  assert.ok(text.startsWith('<?xml'), feed + ' xml header');
  assert.equal((text.match(/<item>/g) ?? []).length, items, feed + ' item count');
}

const llms = await get(base + '/llms.txt');
assert.equal(llms.status(), 200);
assert.ok((await llms.text()).includes('hackertube.wiki'), 'llms.txt content');

for (const [path, ogImage] of ogImages) {
  const asset = await get(base + ogImage.replace(origin, ''));
  assert.equal(asset.status(), 200, `og image for ${path}`);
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
console.log(
  `PASS ${routePaths.length} routes: unique metadata, per-page social images, html lang, hreflang pairs, entity and article JSON-LD, internal links, sitemap, robots, RSS feeds, llms.txt, OG assets` +
    (isProduction ? ', www and HTTP redirects, real 404' : ''),
);
