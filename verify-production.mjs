import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage();
const paths=['/','/what-is-hackertube/','/how-to-use-hackertube/','/hackertube-claude-code/','/hackertube-vs-youtube/','/faq/'];
const errors=[];page.on('pageerror',e=>errors.push(e.message));
for(const width of [1440,390]){await page.setViewportSize({width,height:900});for(const path of paths){const r=await page.goto('https://hackertube-wiki.pages.dev'+path);assert.equal(r.status(),200);assert.equal(await page.locator('h1').count(),1);assert.ok(await page.title());assert.ok(await page.locator('meta[name="description"]').getAttribute('content'));assert.ok((await page.locator('link[rel="canonical"]').getAttribute('href')).startsWith('https://hackertube.wiki'));assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);for(const s of await page.locator('script[type="application/ld+json"]').allTextContents())JSON.parse(s);if(width===390){await page.locator('.mobile summary').click();assert.ok(await page.locator('.mobile nav').isVisible());await page.locator('.mobile summary').click();}console.log('PASS',width,path);}await page.goto('https://hackertube-wiki.pages.dev');await page.screenshot({path:`qa-${width}.png`,fullPage:true});}
await page.goto('https://hackertube-wiki.pages.dev/faq/');await page.locator('.toc a').first().click();assert.ok(page.url().includes('#section-0'));
const missing=await page.goto('https://hackertube-wiki.pages.dev/does-not-exist/');assert.equal(missing.status(),404);assert.ok(await page.getByRole('link',{name:'Back to the guide'}).isVisible());
for(const p of ['/robots.txt','/sitemap.xml','/og.png']){const r=await page.request.get('https://hackertube-wiki.pages.dev'+p);assert.equal(r.status(),200);}
assert.deepEqual(errors,[]);await browser.close();console.log('PASS menu, TOC, 404, assets, no browser errors');


