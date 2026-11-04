import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname,resolve} from 'node:path';
import assert from 'node:assert/strict';
import {chromium} from '@playwright/test';
const server=createServer(async(req,res)=>{try{let path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(path.endsWith('/'))path+='index.html';const file=resolve('out','.'+path);if(!file.startsWith(resolve('out')+'/')&&!file.startsWith(resolve('out')+'\\'))throw Error('Invalid path');res.setHeader('Content-Type',({'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp'})[extname(file)]||'application/octet-stream');res.end(await readFile(file));}catch{res.statusCode=404;res.end('Not found');}});
await new Promise(r=>server.listen(4185,'127.0.0.1',r));
const browser=await chromium.launch({channel:'chrome',headless:true});
try{const page=await browser.newPage();for(const width of [1440,390]){
await page.setViewportSize({width,height:900});await page.goto('http://127.0.0.1:4185/how-to-use-hackertube/');
assert.equal(await page.locator('.guideFigure').count(),3);
for(const image of await page.locator('.guideFigure img').all()){await image.scrollIntoViewIfNeeded();await image.evaluate(i=>i.decode());}
await page.waitForFunction(()=>[...document.querySelectorAll('.guideFigure img')].every(i=>i.complete&&i.naturalWidth>0));
assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
await page.locator('.guideSummary a').nth(1).click();assert.ok(page.url().endsWith('#section-2'));
await page.screenshot({path:`audit/guide-updated-${width}.png`,fullPage:true});
await page.locator('.guideFigure figcaption a').nth(1).click();assert.ok(page.url().endsWith('/guide/categories.webp'));
console.log('PASS',width,'three images loaded, no overflow, summary anchor and full-size image');
await page.goto('http://127.0.0.1:4185/');assert.equal(await page.locator('h1').innerText(),'HackerTube Wiki');assert.equal(await page.locator('.brand span').count(),2);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await page.screenshot({path:`audit/wiki-brand-${width}.png`,fullPage:true});console.log('PASS',width,'Wiki branding and homepage layout');
}}finally{await browser.close();await new Promise(r=>server.close(r));}
