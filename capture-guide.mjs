import {chromium} from '@playwright/test';
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-quic']});
const page=await browser.newPage({viewport:{width:1120,height:760}});
try {
  await page.goto('https://hackertube.org/categories',{waitUntil:'networkidle',timeout:45000});
  await page.screenshot({path:'public/guide/categories.webp',type:'webp'});
  await page.getByRole('searchbox',{name:'Search',exact:true}).fill('database indexes');
  await page.getByRole('searchbox',{name:'Search',exact:true}).press('Enter');
  await page.waitForLoadState('networkidle');
  await page.getByRole('button',{name:'Filters',exact:true}).click();
  await page.screenshot({path:'public/guide/search.webp',type:'webp'});
  await page.goto('https://hackertube.org/watch/r-A78RgMhZU',{waitUntil:'networkidle',timeout:45000});
  const comments=page.getByText('View on HN',{exact:true}).first();
  if(await comments.count())await comments.scrollIntoViewIfNeeded();
  await page.screenshot({path:'public/guide/comments.webp',type:'webp'});
  console.log((await page.locator('main').innerText()).slice(-5000));
} finally {await browser.close();}

