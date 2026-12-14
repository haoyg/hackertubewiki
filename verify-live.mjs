import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-quic']});
const page=await browser.newPage();
const paths=['/','/what-is-hackertube/','/how-to-use-hackertube/','/hackertube-claude-code/','/hackertube-vs-youtube/','/faq/','/about/','/editorial-policy/','/privacy/','/contact/'];
async function navigate(url){let error;for(let i=0;i<3;i++){try{return await page.goto(url,{waitUntil:'domcontentloaded',timeout:20000});}catch(e){error=e;await page.goto('about:blank').catch(()=>{});console.log('Network retry',i+1);}}throw error;}
async function fetchAsset(url){let error;for(let i=0;i<3;i++){try{return await page.request.get(url,{timeout:20000});}catch(e){error=e;console.log('Network retry',i+1);await page.goto('about:blank').catch(()=>{});}}throw error;}
const errors=[];page.on('pageerror',e=>errors.push(e.message));
for(const width of [1440,390]){await page.setViewportSize({width,height:900});for(const path of paths){const r=await navigate('https://hackertube.wiki'+path);assert.equal(r.status(),200);assert.equal(await page.locator('h1').count(),1);assert.ok(await page.title());assert.ok(await page.locator('meta[name="description"]').getAttribute('content'));assert.ok((await page.locator('link[rel="canonical"]').getAttribute('href')).startsWith('https://hackertube.wiki'));assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);for(const s of await page.locator('script[type="application/ld+json"]').allTextContents())JSON.parse(s);if(width===390){await page.locator('.mobile summary').click();assert.ok(await page.locator('.mobile nav').isVisible());await page.locator('.mobile summary').click();}console.log('PASS',width,path);}await navigate('https://hackertube.wiki');await page.screenshot({path:`qa-${width}.png`,fullPage:true});}
await navigate('https://hackertube.wiki/faq/');await page.locator('.toc a').first().click();assert.ok(page.url().includes('#section-0'));
const missing=await navigate('https://hackertube.wiki/does-not-exist/');assert.equal(missing.status(),404);assert.ok(await page.getByRole('link',{name:'Back to the guide'}).isVisible());
for(const p of ['/robots.txt','/sitemap.xml','/rss.xml','/llms.txt','/og.png','/og/what-is-hackertube.png']){const r=await fetchAsset('https://hackertube.wiki'+p);assert.equal(r.status(),200,p);}
assert.deepEqual(errors,[]);await browser.close();console.log('PASS menu, TOC, 404, assets, no browser errors');



