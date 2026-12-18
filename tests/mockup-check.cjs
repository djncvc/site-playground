// Run with: node tests/mockup-check.cjs (no server required).
const { chromium } = require('@playwright/test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const fs = require('node:fs');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(pathToFileURL(path.resolve(__dirname, '../mockup.html')).href);
    await page.locator('.card').first().waitFor();
    assert.equal(await page.locator('.card').count(), 7);
    await page.locator('[data-filter=activity]').click();
    assert.equal(await page.locator('.card').count(), 2);
    assert.equal(await page.locator('.card button:disabled').count(), 1);
    await page.locator('[data-filter=education]').click();
    assert.equal(await page.locator('.card button:disabled').count(), 1);
    await page.locator('[data-filter=all]').click();
    for (const lang of ['sr', 'lat', 'en']) {
      await page.locator(`[data-lang=${lang}]`).click();
      assert.equal(await page.locator('.card').count(), 7);
      assert.equal(await page.locator(`[data-lang=${lang}]`).getAttribute('aria-pressed'), 'true');
    }
    assert.match(await page.locator('h1').innerText(), /Big ideas/);
    for (const selector of ['[data-program]', '[data-mentor]']) {
      await page.locator(selector).first().click();
      assert.equal(await page.locator('dialog').isVisible(), true);
      assert.ok((await page.locator('#detail-title').innerText()).length);
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('dialog').isVisible(), false);
      assert.equal(await page.locator(selector).first().evaluate(el => el === document.activeElement), true);
    }
    await page.locator('summary').first().click();
    assert.equal(await page.locator('details').first().getAttribute('open'), '');
    fs.mkdirSync(path.resolve(__dirname, '../test-results'), { recursive: true });
    await page.locator('h1').click();
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: 'test-results/naum-mockup-desktop.png', fullPage: true });
    for (const lang of ['sr', 'lat', 'en']) {
      await page.locator(`[data-lang=${lang}]`).click();
      for (const width of [390, 768, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        const overflow = await page.evaluate(() => [...document.querySelectorAll('body *')].filter(el => el.getBoundingClientRect().right > innerWidth + 1).map(el => el.tagName + '.' + el.className));
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${lang}: overflow at ${width}: ${overflow.join(', ')}`);
      }
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: 'test-results/naum-mockup-mobile.png', fullPage: true });
    assert.deepEqual(errors, []);
    console.log('PASS: filters, closed/upcoming safeguards, dialogs and focus, FAQs, three languages, responsive widths, zero runtime errors.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
