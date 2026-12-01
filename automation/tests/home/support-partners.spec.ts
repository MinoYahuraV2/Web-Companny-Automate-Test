import { test, expect } from '../../fixtures/base';
import { caseMeta } from '../../fixtures/case-test';
import { HomePage } from '../../pages/HomePage';
import { HOME } from '../../testdata/home';
import { ROUTES, localePath } from '../../testdata/routes';
import { activeElementFocusIndicator } from '../../utils/focus';
import { tabUntilFocused } from '../../utils/keyboard';
import { boxesOf, columnCount } from '../../utils/layout';
import { gotoRoute, urlPattern } from '../../utils/navigation';
import type { Locator } from '@playwright/test';

/** Eventpass Support (HM070–HM075) และ Our Trust Partner (HM076–HM085) */
const tc = caseMeta('home');

const supportButton = (home: HomePage) => home.support.getByRole('button').or(home.support.getByRole('link')).first();
const partnerLogos = (home: HomePage) => home.partners.getByRole('list').getByRole('img');
const prev = (home: HomePage) => home.partners.getByRole('button', { name: /prev|previous|ก่อนหน้า|</i }).first();
const next = (home: HomePage) => home.partners.getByRole('button', { name: /next|ถัดไป|>/i }).first();

async function altList(l: Locator): Promise<string[]> {
  return l.evaluateAll((els) => els.map((e) => (e.getAttribute('alt') ?? e.getAttribute('aria-label') ?? '').trim()));
}

/** โลโก้ที่อยู่ในกรอบของ carousel จริง (toBeVisible ไม่สนใจ overflow:hidden) */
async function logosInFrame(home: HomePage): Promise<string[]> {
  return home.partners.getByRole('list').first().evaluate((list) => {
    const frame = (list.parentElement ?? list).getBoundingClientRect();
    return Array.from(list.querySelectorAll('[role="img"], img'))
      .filter((e) => {
        const r = e.getBoundingClientRect();
        return r.width > 0 && r.left >= frame.left - 1 && r.right <= frame.right + 1;
      })
      .map((e) => (e.getAttribute('alt') ?? e.getAttribute('aria-label') ?? '').trim());
  });
}

test(...tc('HM070'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  await expect(home.support.getByRole('heading', { level: 2 })).toHaveText(HOME.support.heading);
  await expect(home.support.getByText(HOME.support.textEn, { exact: true })).toBeVisible();
  await expect(supportButton(home)).toHaveText(HOME.support.buttonEn, { useInnerText: true });
});

test(...tc('HM071'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  await supportButton(home).click();
  await expect(home.getInTouchDialog).toBeVisible();
  await expect(page, 'ไม่ไปหน้า Contact Us').not.toHaveURL(urlPattern(localePath(ROUTES.contact)));
});

test(...tc('HM072'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  await tabUntilFocused(page, supportButton(home), 120);
  expect.soft((await activeElementFocusIndicator(page)).visible, 'focus visible').toBe(true);
  await page.keyboard.press('Enter');
  await expect(home.getInTouchDialog).toBeVisible();
});

test(...tc('HM073'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home, { lang: 'th' });
  const home = new HomePage(page);
  await expect(home.support.getByRole('heading', { level: 2 })).toHaveText(HOME.support.heading);
  await expect.soft(home.support.getByText(HOME.support.textTh, { exact: true })).toBeVisible();
  await expect.soft(supportButton(home)).toHaveText(HOME.support.buttonTh, { useInnerText: true });
});

test(...tc('HM074'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home, { lang: 'th' });
  const home = new HomePage(page);
  await supportButton(home).click();
  await expect(page.getByRole('dialog')).toBeVisible();
});

test(...tc('HM076'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  await expect(home.partners.getByRole('heading', { level: 2 })).toHaveText(HOME.partners.headingEn);
  // ตัวพิมพ์ใหญ่ในดีไซน์อาจมาจาก CSS จึงเทียบข้อความที่แสดง
  await expect.soft(home.partners.getByText(/the trust of our partners is key/i)).toHaveText(HOME.partners.subEn, { useInnerText: true });
  await expect.soft(home.partners.getByText(HOME.partners.textEn, { exact: true })).toBeVisible();
});

test(...tc('HM077'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home, { lang: 'th' });
  const home = new HomePage(page);
  await expect.soft(home.partners.getByRole('heading', { level: 2 })).toHaveText(HOME.partners.headingTh);
  await expect.soft(home.partners.getByText(HOME.partners.subTh, { exact: true })).toBeVisible();
  await expect.soft(home.partners.getByText(HOME.partners.textTh, { exact: true })).toBeVisible();
});

test(...tc('HM078'), async ({ page }, testInfo) => {
  for (const lang of ['en', 'th'] as const) {
    await gotoRoute(page, testInfo, ROUTES.home, { lang });
    const home = new HomePage(page);
    expect.soft(await logosInFrame(home), `โลโก้ 8 ตัวตามลำดับ (${lang})`).toEqual([...HOME.partners.desktop]);
    await expect.soft(prev(home), `ลูกศร < (${lang})`).toBeVisible();
    await expect.soft(next(home), `ลูกศร > (${lang})`).toBeVisible();
  }
});

test(...tc('HM079'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  expect.soft(await logosInFrame(home), 'โลโก้ 6 ตัวต่อหน้า').toEqual(HOME.partners.desktop.slice(0, HOME.partners.tabletPerPage));
  await expect.soft(prev(home)).toBeVisible();
  await expect.soft(next(home)).toBeVisible();
});

test(...tc('HM080'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  const before = await logosInFrame(home);
  await expect(next(home), 'ปุ่ม > กดได้').toBeEnabled();
  await next(home).click();
  await expect.poll(async () => (await logosInFrame(home))[0], 'โลโก้แรกที่มองเห็นเปลี่ยน').not.toBe(before[0]);
});

test(...tc('HM081'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  const first = await logosInFrame(home);
  await expect(next(home), 'ปุ่ม > กดได้').toBeEnabled();
  await next(home).click();
  await expect.poll(async () => (await logosInFrame(home))[0]).not.toBe(first[0]);
  await prev(home).click();
  await expect.poll(async () => logosInFrame(home), 'กลับมาชุดก่อนหน้า').toEqual(first);
});

test(...tc('HM082'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  for (const [label, btn] of [['<', prev(home)], ['>', next(home)]] as const) {
    expect.soft(await btn.evaluate((e) => e.tagName), `${label} เป็น <button>`).toBe('BUTTON');
    await expect.soft(btn, `${label} มี aria-label`).toHaveAttribute('aria-label', /\S/);
    await expect.soft(btn, `${label} ใช้งานได้ (ไม่ disabled)`).toBeEnabled();
  }
  if (await next(home).isEnabled()) {
    await tabUntilFocused(page, next(home), 150);
    expect.soft((await activeElementFocusIndicator(page)).visible, 'focus visible').toBe(true);
    const before = await logosInFrame(home);
    await page.keyboard.press('Enter');
    await expect.poll(async () => (await logosInFrame(home))[0], 'กด Enter แล้วเลื่อน').not.toBe(before[0]);
  }
});

test(...tc('HM083'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  await home.partners.scrollIntoViewIfNeeded();
  await expect.soft(partnerLogos(home), '8 โลโก้').toHaveCount(8);
  const boxes = await boxesOf(await partnerLogos(home).all());
  expect.soft(columnCount(boxes), 'กริด 4 คอลัมน์ (4×2)').toBe(4);
  await expect.soft(home.partners.getByRole('button').filter({ visible: true }), 'ไม่มีลูกศร').toHaveCount(0);
});

test(...tc('HM085'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  const linked = await partnerLogos(home).evaluateAll((els) => els.filter((e) => e.closest('a')).length);
  expect.soft(linked, 'โลโก้ที่เป็นลิงก์').toBe(0);
  const alts = await altList(partnerLogos(home));
  expect.soft(alts.filter((a) => !a), 'โลโก้ที่ไม่มี alt').toEqual([]);
  expect.soft(alts.filter((a) => /^partner\s*\d+$/i.test(a)), 'alt ที่ไม่ใช่ชื่อพันธมิตร').toEqual([]);
});
