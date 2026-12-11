import assert from 'node:assert/strict';

export async function checkMotion(browser, baseURL) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'no-preference', colorScheme: 'light' });
  try {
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
    console.log('MOTION passed:', JSON.stringify({ thumbnailScale: 1.02, cardLift: 0, metadataShift, nativeTransitions: result.calls, sharedTitleDuration: result.duration }));
  } finally { await page.close(); }
}
