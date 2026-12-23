import {chromium} from '@playwright/test';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const root=process.env.LAB_URL||'http://127.0.0.1:4198';
const items=JSON.parse(await readFile('data/experiments.json','utf8'));
await mkdir('test-results',{recursive:true});
const browser=await chromium.launch({headless:true});
const results=[],errors=[];
for(const viewport of [{width:1440,height:1000},{width:390,height:844}]){
 const context=await browser.newContext({viewport});const page=await context.newPage();
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(root);await page.locator('.card').first().waitFor();assert.equal(await page.locator('.card').count(),12);
 await page.getByRole('link',{name:'Collection',exact:true}).click();await page.getByRole('button',{name:'Audio',exact:true}).click();assert.equal(await page.locator('.card').count(),2);
 await page.getByRole('button',{name:'All',exact:true}).click();
 await page.screenshot({path:`test-results/gallery-${viewport.width}.png`,fullPage:true});
 for(const item of items){
  await page.goto(`${root}/experiments/${item.slug}/`);await page.waitForFunction(()=>document.querySelector('#stage').children.length>0);await page.waitForTimeout(150);
  assert.ok(await page.locator('#stage').textContent()||await page.locator('#stage img, #stage canvas, #stage svg').count());
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${item.slug} overflow ${viewport.width}`);
  if(item.slug==='presence'){await page.locator('#gaze').fill('15');assert.match(await page.locator('.gorilla').getAttribute('style'),/15deg/)}
  if(item.slug==='poster'){await page.locator('#poster-text').fill('VOEL DIT');const download=page.waitForEvent('download');await page.getByRole('button',{name:'Download poster PNG'}).click();assert.equal((await download).suggestedFilename(),'aap-lab-poster.png')}
  if(item.slug==='beat-pad'){await page.getByRole('button',{name:'KICK / 1'}).click();await page.keyboard.press('4');await page.waitForTimeout(150);assert.match(await page.locator('#status').textContent(),/Hat/)}
  if(item.slug==='release')assert.equal(await page.locator('#stage h2').textContent(),'Vrugteboom');
  await page.screenshot({path:`test-results/${item.slug}-${viewport.width}.png`});
  results.push(`${viewport.width}: ${item.slug} rendered, no overflow`);
 }
 await context.close();
}
// Verify the audio control wiring deterministically, without relying on third-party uptime.
const c=await browser.newContext({reducedMotion:'reduce'}),p=await c.newPage();
await p.addInitScript(()=>{HTMLMediaElement.prototype.play=function(){Object.defineProperty(this,'paused',{configurable:true,value:false});return Promise.resolve()};HTMLMediaElement.prototype.pause=function(){Object.defineProperty(this,'paused',{configurable:true,value:true})}});
await p.goto(root+'/experiments/previews/');await p.getByRole('button',{name:'Play preview'}).first().click();assert.equal(await p.locator('[aria-pressed=true]').count(),1);await p.getByRole('button',{name:'Play preview'}).click();assert.equal(await p.locator('[aria-pressed=true]').count(),1);
await p.goto(root+'/experiments/vinyl/');await p.getByRole('button',{name:'Play preview'}).click();assert.equal(await p.locator('.disc').evaluate(n=>getComputedStyle(n).animationName),'none');
await c.close();await browser.close();assert.deepEqual(errors,[]);await writeFile('test-results/report.json',JSON.stringify({results,errors},null,2));console.log(`${results.length} desktop/mobile demo checks passed; filtering, poster export, drum pad, exclusive audio controls and reduced motion passed.`);
