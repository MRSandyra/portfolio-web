import assert from 'node:assert/strict';

export async function checkMotion(browser, baseURL) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'no-preference', colorScheme: 'light' });
  try {
    await page.addInitScript(() => {
      window.__heroDisplacement = 0;
      const sample = () => {
        const line = document.querySelector('[data-hero-line]');
        if (line) window.__heroDisplacement = Math.max(window.__heroDisplacement, new DOMMatrix(getComputedStyle(line).transform).m42);
        if (performance.now() < 10000) requestAnimationFrame(sample);
      };
      requestAnimationFrame(sample);
    });
    await page.goto(baseURL + '/', { waitUntil: 'networkidle' });
    await page.waitForFunction(() => document.querySelector('[data-hero]')?.dataset.heroState === 'complete');
    assert.ok(await page.evaluate(() => window.__heroDisplacement) > 20, 'hero actually moves through its mask');
    const introDisplacement = await page.evaluate(() => window.__heroDisplacement);
    assert.equal(await page.evaluate(() => document.documentElement.classList.contains('dark')), true, 'new visitors see the chosen dark presentation');
    const scene = page.locator('[data-hero-scene]');
    await scene.locator('[data-scene-pause]').click();
    assert.equal(await scene.getAttribute('data-motion'), 'paused');
    const pausedFrame = await scene.locator('canvas').evaluate(canvas => canvas.toDataURL());
    await page.waitForTimeout(150);
    assert.equal(await scene.locator('canvas').evaluate(canvas => canvas.toDataURL()), pausedFrame, 'pause stops canvas motion');
    await scene.locator('[data-scene-mode="1"]').click();
    assert.equal(await scene.locator('[data-scene-link]').getAttribute('href'), '/projects/nusalens');
    assert.equal(await scene.locator('[data-scene-stages]').getAttribute('aria-label'), 'NusaLens implementation flow');
    assert.deepEqual(await scene.locator('[data-scene-stages] li').allTextContents(), ['Question', 'Retrieval', 'Evidence gate', 'Answer']);
    assert.equal(await scene.locator('[data-scene-mode="1"]').getAttribute('aria-pressed'), 'true');
    assert.notEqual(await scene.locator('canvas').evaluate(canvas => canvas.toDataURL()), pausedFrame, 'changing discipline redraws the visualization');
    await scene.locator('[data-scene-mode="2"]').click();
    assert.equal(await scene.locator('[data-scene-link]').getAttribute('href'), '/projects/fulfilliq');
    assert.deepEqual(await scene.locator('[data-scene-stages] li').allTextContents(), ['Orders', 'Order model', 'Reconciliation', 'Metrics']);
    await scene.locator('[data-scene-pause]').click();
    assert.equal(await scene.getAttribute('data-motion'), 'playing');
    await page.locator('[data-work-gallery] .project-figure').first().scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('[data-work-gallery]')?.dataset.revealed === 'true');
    const galleryAnimation = await page.locator('[data-work-gallery] .project-figure').first().evaluate(element => element.getAnimations().length);
    assert.ok(galleryAnimation > 0, 'gallery plays its single scroll-entry animation');
    await page.locator('[data-experience-tab="0"]').focus();
    await page.keyboard.press('ArrowDown');
    await page.locator('[data-experience-panel="1"]').waitFor({state:'visible'});
    assert.equal(await page.locator('[data-experience-tab="1"]').getAttribute('aria-selected'), 'true');
    await page.keyboard.press('End');
    await page.locator('[data-experience-panel="2"]').waitFor({state:'visible'});
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.waitForFunction(() => document.querySelector('[data-hero-scene]')?.dataset.motion === 'paused');
    assert.equal(await scene.getAttribute('data-motion'), 'paused', 'reduced motion immediately stops the animated scene');
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.goto(baseURL + '/projects', { waitUntil: 'networkidle' });
    const card = page.locator('[data-project]').first();
    const originalY = (await card.boundingBox()).y + await page.evaluate(() => scrollY);
    await card.hover();
    await page.waitForFunction(() => {
      const preview = document.querySelector('[data-project] .preview-content');
      return Math.abs(new DOMMatrix(getComputedStyle(preview).transform).a - 1.02) < .001;
    });
    assert.equal((await card.boundingBox()).y + await page.evaluate(() => scrollY), originalY, 'card does not lift on hover');
    await page.waitForFunction(() => Math.abs(new DOMMatrix(getComputedStyle(document.querySelector('[data-project] .project-meta')).transform).m41 - 4) < .02);
    const metadataShift = await card.locator('.project-meta').evaluate(element => new DOMMatrix(getComputedStyle(element).transform).m41);
    assert.ok(Math.abs(metadataShift - 4) < .1, 'metadata shifts only four pixels');
    await page.evaluate(() => {
      window.__motionEvidence = { calls: 0, duration: null };
      const original = document.startViewTransition.bind(document);
      document.startViewTransition = callback => {
        window.__motionEvidence.calls++;
        const transition = original(callback);
        transition.ready.then(() => {
          window.__motionEvidence.duration = getComputedStyle(document.documentElement, '::view-transition-group(project-panganwatch)').animationDuration;
        });
        return transition;
      };
    });
    await card.click();
    await page.waitForURL('**/projects/panganwatch');
    await page.waitForFunction(() => window.__motionEvidence?.duration);
    const result = await page.evaluate(() => window.__motionEvidence);
    assert.ok(result.calls > 0, 'navigation invokes the native View Transition API');
    assert.equal(result.duration, '0.35s', 'shared title transition takes 350ms');
    assert.equal(await page.locator('.case-title').evaluate(element => getComputedStyle(element).viewTransitionName), 'project-panganwatch');
    console.log('MOTION passed:', JSON.stringify({ introDisplacement, galleryAnimation, thumbnailScale: 1.02, cardLift: 0, metadataShift, nativeTransitions: result.calls, sharedTitleDuration: result.duration }));
  } finally { await page.close(); }
}
