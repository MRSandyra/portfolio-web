import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const reviewDirectory = fileURLToPath(new URL('../.impeccable/review/', import.meta.url));
await fs.mkdir(reviewDirectory, { recursive: true });
import { createServer } from 'node:http';
import assert from 'node:assert/strict';
import { checkMotion } from './check-motion.mjs';
const dist = path.resolve('dist');
const animationChunks = [];
for (const file of await fs.readdir(path.join(dist, '_astro'))) {
  if (file.endsWith('.js') && (await fs.readFile(path.join(dist, '_astro', file), 'utf8')).includes('GSAP target')) animationChunks.push(file);
}
const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.pdf': 'application/pdf', '.xml': 'application/xml' };
const server = createServer(async (req, res) => {
  try {
    let file = path.resolve(dist, '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
    if (!file.startsWith(dist + path.sep) && file !== dist) { res.writeHead(403); res.end(); return; }
    if (!path.extname(file)) file = path.join(file, 'index.html');
    let contents;
    try { contents = await fs.readFile(file); } catch { res.statusCode = 404; file = path.join(dist, '404.html'); contents = await fs.readFile(file); }
    res.setHeader('Content-Type', mime[path.extname(file)] || 'application/octet-stream');
    res.end(contents);
  } catch { res.writeHead(500); res.end(); }
});
(async () => {
  await new Promise(resolve => server.listen(4322, '127.0.0.1', resolve));
  const { projects } = await import('../src/data/projects.js');
  const browser = await chromium.launch({ headless: true, executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined });
  const errors = []; const failures = []; const contrast = []; const brokenLinks = [];
  const routes = ['/', '/projects', ...projects.map(p => '/projects/' + p.slug), '/resume', '/contact', '/404.html'];
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce', colorScheme: 'light' });
    page.on('pageerror', error => errors.push(error.message));
    const allLinks = new Set();
    const inspect = () => page.evaluate(() => {
      const rgb = value => { const parts = value.match(/[\d.]+/g)?.map(Number) || [0,0,0]; return parts; };
      const blend = (a,b) => { const alpha = a[3] ?? 1; return [0,1,2].map(i => a[i]*alpha+b[i]*(1-alpha)); };
      const luminance = c => c.slice(0,3).reduce((s,v,i) => { v/=255; return s + (v<=.04045 ? v/12.92 : ((v+.055)/1.055)**2.4)*[.2126,.7152,.0722][i]; },0);
      const background = element => { const chain=[]; for(let e=element;e;e=e.parentElement) chain.push(e); return chain.reverse().reduce((bg,e)=>blend(rgb(getComputedStyle(e).backgroundColor),bg),[255,255,255]); };
      const contrastFailures=[];
      for(const element of document.querySelectorAll('body *')) {
        if(![...element.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())) continue;
        const style=getComputedStyle(element), box=element.getBoundingClientRect();
        if(!box.width||!box.height||style.visibility==='hidden'||style.display==='none'||element.closest('[aria-hidden="true"], .sr-only')) continue;
        const fill = element instanceof SVGElement ? style.fill : style.color;
        if(!fill || fill==='none') continue;
        const bg=background(element), fg=blend(rgb(fill),bg), l1=luminance(fg),l2=luminance(bg),ratio=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);
        const large=parseFloat(style.fontSize)>=24 || (parseFloat(style.fontSize)>=18.66 && Number(style.fontWeight)>=700);
        if(ratio < (large?3:4.5)-.01) contrastFailures.push({text:element.textContent.trim().slice(0,65),ratio:+ratio.toFixed(2),fill,bg});
      }
      const artworkOverflow=[...document.querySelectorAll('.project-art text')].filter(element=>{const box=element.getBBox();return box.x<0||box.y<0||box.x+box.width>638||box.y+box.height>300;}).map(element=>element.textContent);
      for(const svg of document.querySelectorAll('.project-art svg')){
        const labels=[...svg.querySelectorAll('text')];
        for(let i=0;i<labels.length;i++)for(let j=i+1;j<labels.length;j++){
          const a=labels[i].getBBox(),b=labels[j].getBBox();
          if(Math.min(a.x+a.width,b.x+b.width)-Math.max(a.x,b.x)>2&&Math.min(a.y+a.height,b.y+b.height)-Math.max(a.y,b.y)>2)artworkOverflow.push('Overlapping text: '+labels[i].textContent+' / '+labels[j].textContent);
        }
      }
      return {overflow:document.documentElement.scrollWidth-innerWidth,h1:document.querySelectorAll('h1').length,contrastFailures,artworkOverflow,links:[...document.querySelectorAll('a[href^="/"]')].map(a=>a.getAttribute('href')),missingImages:[...document.images].filter(img=>img.complete&&!img.naturalWidth).map(img=>img.src)};
    });
    for(const route of routes) {
      await page.goto('http://127.0.0.1:4322'+route,{waitUntil:'networkidle'});
      await page.evaluate(()=>document.fonts.ready);
      for(const width of [320,390,768,1024,1440]) {
        await page.setViewportSize({width,height:1000});
        for(const theme of ['light','dark']) {
          await page.evaluate(theme=>document.documentElement.classList.toggle('dark',theme==='dark'),theme);
          const result=await inspect();
          if(result.overflow>1||result.h1!==1||result.missingImages.length||result.artworkOverflow.length) failures.push({route,width,theme,overflow:result.overflow,h1:result.h1,missingImages:result.missingImages,artworkOverflow:result.artworkOverflow});
          if(result.contrastFailures.length) contrast.push({route,width,theme,items:result.contrastFailures});
          result.links.forEach(link=>allLinks.add(link));
        }
      }
    }
    for(const href of allLinks) {
      const url=new URL(href,'http://127.0.0.1:4322');
      const response=await page.request.get(url.href);
      if(!response.ok()) brokenLinks.push({href,status:response.status()});
      if(url.hash) { const html=await response.text(); const id=decodeURIComponent(url.hash.slice(1)); if(!html.includes(`id="${id}"`)) brokenLinks.push({href,missingAnchor:id}); }
    }
    console.log('LAYOUT',JSON.stringify({routes:routes.length,viewports:5,themes:2,failures,contrast,brokenLinks,errors}));
    await fs.writeFile(path.join(reviewDirectory,'layout-report.json'),JSON.stringify({routes:routes.length,failures,contrast,brokenLinks,errors},null,2));
    // Filter URL, accessibility state, and router lifecycle.
    await page.setViewportSize({width:1440,height:1000});
    await page.goto('http://127.0.0.1:4322/projects',{waitUntil:'networkidle'});
    assert.equal(await page.locator('[data-preview-kind]').count(),11,'all eleven projects without images have authored artwork');
    assert.equal(new Set(await page.locator('[data-preview-kind]').evaluateAll(elements=>elements.map(element=>element.dataset.previewKind))).size,11,'each authored thumbnail has a project-specific composition');
    for(const category of ['Data Engineering','Machine Learning & AI','Applied Systems','Analysis & Visualization','all']) {
      await page.locator(`[data-filter="${category}"]`).click();
      const expected=category==='all'?projects.length:projects.filter(p=>p.categories.includes(category)).length;
      assert.equal(await page.locator('[data-project]:visible').count(),expected,category);
      assert.equal(await page.locator(`[data-filter="${category}"]`).getAttribute('aria-pressed'),'true');
    }
    await page.locator('[data-filter="Machine Learning & AI"]').click();
    await page.reload({waitUntil:'networkidle'});
    assert.match(await page.locator('#filter-status').innerText(),/Machine Learning/);
    await page.locator('[data-filter="all"]').click();
    const titleName=await page.locator('#title-panganwatch').evaluate(el=>getComputedStyle(el).viewTransitionName);
    await page.locator('a[href="/projects/panganwatch"]').first().click();
    await page.waitForURL('**/projects/panganwatch');
    await page.locator('h1').waitFor();
    assert.equal(await page.locator('h1').evaluate(el=>getComputedStyle(el).viewTransitionName),titleName);
    await page.goBack(); await page.waitForURL('**/projects');
    await page.locator('[data-filter="Applied Systems"]').click();
    assert.equal(await page.locator('[data-project]:visible').count(),projects.filter(p=>p.categories.includes('Applied Systems')).length);
    await page.locator('#theme-toggle').click();
    const dark=await page.evaluate(()=>document.documentElement.classList.contains('dark'));
    await page.locator('a[href="/contact"]').first().click(); await page.waitForURL('**/contact');
    assert.equal(await page.evaluate(()=>document.documentElement.classList.contains('dark')),dark);
    // Form states are mocked locally; no external submission is sent.
    await page.getByRole('button',{name:'Send message',exact:true}).click();
    assert.equal(await page.locator('[aria-invalid="true"]').count(),3);
    assert.equal(await page.locator('#name').evaluate(el=>el===document.activeElement),true);
    await page.locator('#name').fill('Local test'); await page.locator('#email').fill('test@example.com'); await page.locator('#message').fill('Local interface validation only.');
    await page.route('http://127.0.0.1:4322/',route=>route.request().method()==='POST'?route.fulfill({status:500,body:'test failure'}):route.continue());
    await page.getByRole('button',{name:'Send message',exact:true}).click(); await page.locator('#form-error').waitFor({state:'visible'});
    await page.unroute('http://127.0.0.1:4322/');
    await page.route('http://127.0.0.1:4322/',route=>route.request().method()==='POST'?route.fulfill({status:200,body:'test success'}):route.continue());
    await page.getByRole('button',{name:'Send message',exact:true}).click(); await page.locator('#form-success').waitFor({state:'visible'});
    await page.setViewportSize({width:390,height:844});
    await page.locator('#menu-toggle').click(); assert.equal(await page.locator('#mobile-menu').isVisible(),true);
    await page.keyboard.press('Escape'); assert.equal(await page.locator('#mobile-menu').isVisible(),false);
    assert.equal(await page.locator('#menu-toggle').evaluate(el=>el===document.activeElement),true);
    await page.locator('#menu-toggle').click(); await page.locator('#mobile-menu a[href="/projects"]').click(); await page.waitForURL('**/projects');
    assert.equal(await page.locator('#mobile-menu').isVisible(),false);
    console.log('INTERACTIONS passed: filters, filter restoration, shared title, back navigation, theme persistence, mobile menu, form validation/error/success');
    await checkMotion(browser, 'http://127.0.0.1:4322');
    // Reduced motion skips the animation chunk; static reading works without JS.
    const reduced=await browser.newPage({reducedMotion:'reduce'}); const reducedRequests=[];
    reduced.on('request',request=>reducedRequests.push(request.url()));
    await reduced.goto('http://127.0.0.1:4322/',{waitUntil:'networkidle'});
    assert.equal(reducedRequests.some(url=>animationChunks.some(file=>url.endsWith(file))),false);
    assert.equal(await reduced.locator('[data-hero-line]').first().evaluate(el=>getComputedStyle(el).transform),'none');
    await reduced.close();
    const staticPage=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
    for(const route of ['/','/projects','/projects/panganwatch','/contact']) {
      await staticPage.goto('http://127.0.0.1:4322'+route); assert.equal(await staticPage.locator('h1').isVisible(),true);
      assert.equal(await staticPage.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0);
      if (route === '/') {
        assert.equal(await staticPage.locator('.scene-static').isVisible(),true,'implementation flow survives without JavaScript');
        assert.equal(await staticPage.locator('[data-scene-pause]').isVisible(),false,'no inert pause control without JavaScript');
        assert.equal(await staticPage.locator('.scene-tabs').isVisible(),false,'no inert visualization controls without JavaScript');
        await staticPage.screenshot({path:path.join(reviewDirectory,'no-js-mobile.png'),fullPage:true});
      }
    }
    assert.equal(await staticPage.locator('#contact-form').getAttribute('novalidate'),null);
    await staticPage.close();
    console.log('FALLBACKS passed: reduced motion, no-JavaScript content, native form validation');
    const performancePage = await browser.newPage({ viewport: { width: 390, height: 844 }, colorScheme: 'light' });
    const cdp = await performancePage.context().newCDPSession(performancePage);
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 93750, connectionType: 'cellular4g' });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const paintSamples = [];
    for (let run = 0; run < 3; run++) {
      await performancePage.goto('http://127.0.0.1:4322/', { waitUntil: 'networkidle' });
      paintSamples.push(await performancePage.evaluate(() => Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0)));
    }
    const medianFcpMs = [...paintSamples].sort((a,b)=>a-b)[1];
    console.log('PERFORMANCE', JSON.stringify({ profile: '1.6 Mbps down, 750 Kbps up, 150ms latency, 4x CPU, cache disabled, 390px', paintSamples, medianFcpMs }));
    await fs.writeFile(path.join(reviewDirectory,'performance-report.json'), JSON.stringify({paintSamples,medianFcpMs},null,2));
    assert.ok(medianFcpMs > 0 && medianFcpMs < 1500, 'median FCP target');
    await performancePage.close();
    // One batched visual review, from the production build, with resolved motion.
    await page.unroute('http://127.0.0.1:4322/');
    await page.evaluate(()=>localStorage.setItem('theme','light'));
    for(const [route,name,width] of [['/','desktop',1440],['/','mobile',390],['/projects/panganwatch','case-desktop',1440],['/projects/panganwatch','case-mobile',390],['/projects/nusalens','nusalens-desktop',1440],['/contact','contact-mobile',390],['/resume','resume-desktop',1440],['/projects','projects-desktop',1440]]) {
      await page.setViewportSize({width,height:1000});
      await page.goto('http://127.0.0.1:4322'+route,{waitUntil:'networkidle'});
      await page.evaluate(()=>document.fonts.ready);
      await page.locator('img').evaluateAll(async images => {
        await Promise.all(images.map(async image => { image.loading = 'eager'; await image.decode(); }));
      });
      await page.screenshot({path:path.join(reviewDirectory,name+'.png'),fullPage:true});
    }
    console.log('SCREENSHOTS saved in .impeccable/review');
    await page.evaluate(()=>localStorage.setItem('theme','dark'));
    await page.setViewportSize({width:1440,height:1000});
    await page.goto('http://127.0.0.1:4322/',{waitUntil:'networkidle'});
    await page.screenshot({path:path.join(reviewDirectory,'desktop-dark.png'),fullPage:true});
    await page.screenshot({path:path.join(reviewDirectory,'hero-dark.png')});
    await page.setViewportSize({width:390,height:1000});
    await page.screenshot({path:path.join(reviewDirectory,'mobile-dark.png'),fullPage:true});
    await page.setViewportSize({width:1440,height:1000});
    await page.goto('http://127.0.0.1:4322/projects/panganwatch',{waitUntil:'networkidle'});
    await page.screenshot({path:path.join(reviewDirectory,'case-dark.png'),fullPage:true});
    await page.goto('http://127.0.0.1:4322/projects',{waitUntil:'networkidle'});
    await page.screenshot({path:path.join(reviewDirectory,'projects-dark.png'),fullPage:true});
    for(const card of await page.locator('[data-project]:has([data-preview-kind])').all()){
      const slug=(await card.getAttribute('href')).split('/').at(-1);
      await card.locator('.project-figure').screenshot({path:path.join(reviewDirectory,'thumb-'+slug+'.png')});
    }
    assert.equal(failures.length,0,'layout failures'); assert.equal(brokenLinks.length,0,'broken links'); assert.equal(errors.length,0,'client errors'); assert.equal(contrast.length,0,'contrast failures');
  } finally { await browser.close(); server.close(); }
})().catch(error=>{console.error(error);server.close();process.exitCode=1;});
