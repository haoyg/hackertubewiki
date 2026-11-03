import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage();
const base='https://hackertube.wiki';
const paths=['/','/what-is-hackertube/','/how-to-use-hackertube/','/hackertube-claude-code/','/hackertube-vs-youtube/','/faq/'];
const titles=new Set(),descriptions=new Set(),checked=new Set();
async function network(action){let error;for(let i=0;i<3;i++){try{return await action();}catch(e){error=e;console.log('Network retry',i+1);}}throw error;}
const get=(url,options={})=>network(()=>page.request.get(url,{timeout:20000,...options}));
const pageErrors=[];page.on('pageerror',e=>pageErrors.push(e.message));
for(const path of paths){await network(()=>page.goto(base+path,{waitUntil:"domcontentloaded",timeout:20000}));titles.add(await page.title());descriptions.add(await page.locator('meta[name="description"]').getAttribute('content'));for(const selector of ['meta[property="og:title"]','meta[property="og:image"]','meta[name="twitter:card"]'])assert.ok(await page.locator(selector).getAttribute('content'));assert.equal(await page.locator('h1').count(),1);const links=await page.locator('main a[href^="/"]').evaluateAll(es=>[...new Set(es.map(e=>e.getAttribute('href')))]);for(const href of links){if(checked.has(href))continue;const r=await get(base+href);checked.add(href);assert.equal(r.status(),200,href);}console.log('PASS SEO and internal links',path);}
assert.equal(titles.size,6);assert.equal(descriptions.size,6);
for(const path of ['/','/how-to-use-hackertube/?from=test']){const r=await get('https://www.hackertube.wiki'+path,{maxRedirects:0});assert.equal(r.status(),301);assert.equal(r.headers().location,base+path);}
const http=await get('http://hackertube.wiki/',{maxRedirects:0});assert.ok([301,308].includes(http.status()));assert.equal(http.headers().location,base+'/');
const sitemap=await(await get(base+'/sitemap.xml')).text();for(const path of paths)assert.ok(sitemap.includes(base+path));
assert.ok((await(await get(base+'/robots.txt')).text()).includes(base+'/sitemap.xml'));
assert.equal((await get(base+'/missing-check-page/')).status(),404);
assert.deepEqual(pageErrors,[]);await browser.close();console.log('PASS unique metadata, social tags, internal links, www paths/query, HTTP, sitemap, robots and real 404');
