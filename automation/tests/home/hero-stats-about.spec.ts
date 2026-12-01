import { test, expect } from '../../fixtures/base';
import { caseMeta } from '../../fixtures/case-test';
import { HomePage } from '../../pages/HomePage';
import { HOME } from '../../testdata/home';
import { ROUTES, localePath } from '../../testdata/routes';
import { VIEWPORTS, viewportNameOf, type ViewportName } from '../../utils/viewports';
import { boxesOf, horizontalOverflow, sameRow } from '../../utils/layout';
import { gotoRoute } from '../../utils/navigation';
import { norm, shownTexts, simpleName } from '../../utils/text';
import type { Browser } from '@playwright/test';

/** Hero, Stats, At EVENTPASS GROUP (HM001–HM017) */
const tc = caseMeta('home');

async function imageInfo(img: import('@playwright/test').Locator) {
  return img.evaluate((el) => ({
    tag: el.tagName,
    naturalWidth: el instanceof HTMLImageElement ? el.naturalWidth : 0,
    currentSrc: el instanceof HTMLImageElement ? el.currentSrc : '',
    bg: getComputedStyle(el).backgroundImage,
  }));
}

test(...tc('HM001'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  await expect(home.hero.getByRole('img'), 'มีรูป hero 1 รูป').toHaveCount(1);
  const info = await imageInfo(home.heroImage);
  expect(info.tag, `รูป hero ต้องเป็น <img> (เจอ <${info.tag.toLowerCase()}> background=${info.bg})`).toBe('IMG');
  expect(info.naturalWidth, 'รูปโหลดสำเร็จ (naturalWidth > 0)').toBeGreaterThan(0);
});

test(...tc('HM002'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  const name = await simpleName(home.heroImage);
  expect(name, 'alt ไม่ว่าง').not.toBe('');
  expect(name, 'alt สื่อถึง EventPass Group / Passion for events').toMatch(/eventpass group|passion for events/i);
});

test(...tc('HM003'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  expect(await home.heroImage.evaluate((el) => !!el.closest('a')), 'ไม่อยู่ใน <a>').toBe(false);
  const before = page.url();
  await home.heroImage.click();
  await expect(page).toHaveURL(before);
});

/** currentSrc ของรูป hero ที่ขนาดจอหนึ่ง (เปิด context ใหม่) */
async function heroSrcAt(browser: Browser, baseURL: string, vp: ViewportName, isMobile: boolean): Promise<string> {
  const ctx = await browser.newContext({ baseURL, viewport: VIEWPORTS[vp], isMobile, hasTouch: isMobile });
  try {
    const p = await ctx.newPage();
    await p.goto(localePath(ROUTES.home));
    const img = new HomePage(p).heroImage;
    const info = await imageInfo(img);
    return info.currentSrc || `(ไม่ใช่ <img>: ${info.tag})`;
  } finally {
    await ctx.close();
  }
}

for (const id of ['HM004', 'HM005', 'HM006'] as const) {
  test(...tc(id), async ({ page, browser, baseURL }, testInfo) => {
    await gotoRoute(page, testInfo, ROUTES.home);
    const home = new HomePage(page);
    const info = await imageInfo(home.heroImage);
    expect(info.tag, `รูป hero ต้องเป็น <img> ที่มี currentSrc (เจอ <${info.tag.toLowerCase()}>)`).toBe('IMG');
    const me = viewportNameOf(testInfo.project.name);
    const others = (Object.keys(VIEWPORTS) as ViewportName[]).filter((v) => v !== me);
    for (const vp of others) {
      const src = await heroSrcAt(browser, baseURL!, vp, vp !== 'desktop');
      expect.soft(info.currentSrc, `currentSrc ของ ${me} ต้องต่างจาก ${vp} (${src})`).not.toBe(src);
    }
  });
}

test(...tc('HM007'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  await home.stats.scrollIntoViewIfNeeded();
  // ตัวเลขอาจนับขึ้น (count-up) toHaveText จะรอจนถึงค่าสุดท้าย
  await expect(home.statValues).toHaveText([...HOME.stats.values]);
});

test(...tc('HM008'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  expect(await shownTexts(home.statLabels)).toEqual([...HOME.stats.labelsEn]);
});

test(...tc('HM009'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home, { lang: 'th' });
  const home = new HomePage(page);
  await home.stats.scrollIntoViewIfNeeded();
  expect(await shownTexts(home.statLabels)).toEqual([...HOME.stats.labelsTh]);
  await expect(home.statValues).toHaveText([...HOME.stats.values]);
});

test(...tc('HM010'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home, { lang: 'th' });
  const home = new HomePage(page);
  await home.stats.scrollIntoViewIfNeeded();
  const { scrollWidth, clientWidth } = await horizontalOverflow(page);
  expect.soft(scrollWidth, 'ไม่มี horizontal scroll ของหน้า').toBeLessThanOrEqual(clientWidth);
  const overflow = await home.statLabels.evaluateAll((els) =>
    els
      .map((el) => ({ t: (el as HTMLElement).innerText, sw: el.scrollWidth, cw: (el.parentElement as HTMLElement).clientWidth }))
      .filter((x) => x.sw > x.cw),
  );
  expect(overflow, 'label ที่ล้นกล่อง').toEqual([]);
});

test(...tc('HM012'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  const cells = await home.statValues.all();
  expect(cells.length).toBe(4);
  expect(sameRow(await boxesOf(cells)), '4 ค่าอยู่แถวเดียว').toBe(true);
});

test(...tc('HM015'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  await expect(home.about.getByRole('heading', { name: HOME.about.headingEn, exact: true })).toBeVisible();
  expect(norm(await home.about.getByRole('paragraph').first().innerText())).toBe(HOME.about.textEn);
});

test(...tc('HM016'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home, { lang: 'th' });
  const home = new HomePage(page);
  await expect(home.about.getByRole('heading', { level: 2 }).first()).toHaveText(HOME.about.headingTh);
  expect(norm(await home.about.getByRole('paragraph').first().innerText())).toBe(HOME.about.textTh);
});

test(...tc('HM017'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  const img = home.about.getByRole('img').first();
  await expect(img).toBeVisible();
  expect(await simpleName(img), 'alt ไม่ว่าง').not.toBe('');
});
