import { test, expect } from '../../fixtures/base';
import { caseMeta } from '../../fixtures/case-test';
import { HomePage } from '../../pages/HomePage';
import { HOME } from '../../testdata/home';
import { ROUTES } from '../../testdata/routes';
import { activeElementFocusIndicator } from '../../utils/focus';
import { tabUntilFocused } from '../../utils/keyboard';
import { boxesOf, columnCount, horizontalOverflow, sameRow } from '../../utils/layout';
import { gotoRoute } from '../../utils/navigation';
import { norm, shownTexts } from '../../utils/text';
import type { Locator } from '@playwright/test';

/** Our Trust Customer (HM056–HM069) */
const tc = caseMeta('home');

const tabs = (home: HomePage) => home.customers.getByRole('tab');
const tab = (home: HomePage, name: string) => home.customers.getByRole('tab', { name, exact: true });
const panel = (home: HomePage) => home.customers.getByRole('tabpanel').filter({ visible: true }).first();
const logos = (home: HomePage) => panel(home).getByRole('img');

async function names(l: Locator): Promise<string[]> {
  return l.evaluateAll((els) => els.map((e) => (e.getAttribute('alt') ?? e.getAttribute('aria-label') ?? '').trim()));
}

test(...tc('HM056'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  await expect(home.customers.getByRole('heading', { level: 2 })).toHaveText(HOME.customers.headingEn);
  expect(await shownTexts(tabs(home))).toEqual([...HOME.customers.tabsEn]);
});

test(...tc('HM057'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  const selected = norm(await home.customers.getByRole('tab', { selected: true }).innerText());
  expect(selected, 'tab เริ่มต้น').toBe(HOME.customers.defaultTab);
});

test(...tc('HM058'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  await tab(home, 'Brands').click();
  await expect(tab(home, 'Brands')).toHaveAttribute('aria-selected', 'true');
  await expect.soft(logos(home), 'โลโก้ 36 รายการ').toHaveCount(HOME.customers.brands.length);
  expect.soft(await names(logos(home)), 'alt ตามลำดับแบรนด์').toEqual([...HOME.customers.brands]);
  const boxes = await boxesOf(await logos(home).all());
  expect.soft(columnCount(boxes), 'กริด 9 คอลัมน์ (9×4)').toBe(9);
});

for (const [id, name] of [
  ['HM059', 'Government and NPO'],
  ['HM060', 'Corporate'],
  ['HM061', 'Organizer'],
] as const) {
  test(...tc(id), async ({ page }, testInfo) => {
    await gotoRoute(page, testInfo, ROUTES.home);
    const home = new HomePage(page);
    await tab(home, 'Brands').click();
    await expect(tab(home, 'Brands')).toHaveAttribute('aria-selected', 'true');
    const brandSet = await names(logos(home));
    const before = page.url();
    await tab(home, name).click();
    await expect(tab(home, name)).toHaveAttribute('aria-selected', 'true');
    await expect(panel(home)).toHaveAccessibleName(name);
    const set = await names(logos(home));
    expect(set.length, 'มีโลโก้').toBeGreaterThan(0);
    expect(set, `ชุดโลโก้ของ ${name} ต่างจาก Brands`).not.toEqual(brandSet);
    await expect(page).toHaveURL(before);
  });
}

test(...tc('HM062'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  const linked = await logos(home).evaluateAll((els) => els.filter((e) => e.closest('a') || e.hasAttribute('href')).length);
  expect(linked, 'โลโก้ที่เป็นลิงก์').toBe(0);
});

test(...tc('HM063'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  const all = await names(logos(home));
  expect(all.filter((n) => !n), 'โลโก้ที่ไม่มี alt').toEqual([]);
  // alt ต้องเป็นชื่อแบรนด์ ไม่ใช่ข้อความทั่วไปแบบ "... logo 1"
  expect(all.filter((n) => /\blogo\s*\d+$/i.test(n)), 'alt ที่ไม่ใช่ชื่อแบรนด์').toEqual([]);
});

test(...tc('HM064'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  expect.soft(sameRow(await boxesOf(await tabs(home).all())), 'tabs 4 อันแถวเดียว').toBe(true);
  await tab(home, 'Brands').click();
  await expect.soft(logos(home), 'โลโก้ 36 รายการ').toHaveCount(36);
  expect.soft(columnCount(await boxesOf(await logos(home).all())), `กริด ${HOME.customers.tabletColumns} คอลัมน์`).toBe(HOME.customers.tabletColumns);
});

test(...tc('HM065'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  await home.customers.scrollIntoViewIfNeeded();
  const { scrollWidth, clientWidth } = await horizontalOverflow(page);
  expect.soft(scrollWidth, 'หน้าไม่มี horizontal scroll').toBeLessThanOrEqual(clientWidth);
  const last = tab(home, HOME.customers.tabsEn[3]);
  await last.scrollIntoViewIfNeeded();
  await last.click();
  await expect(last, 'กด tab สุดท้ายได้').toHaveAttribute('aria-selected', 'true');
});

test(...tc('HM066'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  await home.customers.scrollIntoViewIfNeeded();
  expect(columnCount(await boxesOf(await logos(home).all())), 'กริดโลโก้ Mobile').toBe(HOME.customers.mobileColumns);
});

test(...tc('HM067'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home, { lang: 'th' });
  const home = new HomePage(page);
  await expect(home.customers.getByRole('heading', { level: 2 })).toHaveText(HOME.customers.headingTh);
  expect(await shownTexts(tabs(home))).toEqual([...HOME.customers.tabsTh]);
});

test(...tc('HM068'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home, { lang: 'th' });
  const home = new HomePage(page);
  await home.customers.scrollIntoViewIfNeeded();
  const { scrollWidth, clientWidth } = await horizontalOverflow(page);
  expect.soft(scrollWidth, 'หน้าไม่มี horizontal scroll').toBeLessThanOrEqual(clientWidth);
  const res = await home.customers.getByRole('tablist').evaluate((tl) => {
    const rects = Array.from(tl.querySelectorAll('[role="tab"]')).map((t) => t.getBoundingClientRect());
    const overlap = rects.some((a, i) => rects.some((b, j) => j > i && a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1));
    const scrollable = /(auto|scroll)/.test(getComputedStyle(tl).overflowX);
    return { overlap, overflows: tl.scrollWidth > tl.clientWidth + 1, scrollable };
  });
  expect.soft(res.overlap, 'tab ไม่ทับกัน').toBe(false);
  expect.soft(!res.overflows || res.scrollable, 'ไม่ล้น container (หรือเลื่อนภายในแถบได้)').toBe(true);
});

test(...tc('HM069'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  const first = home.customers.getByRole('tab', { selected: true });
  await tabUntilFocused(page, first, 80);
  expect.soft((await activeElementFocusIndicator(page)).visible, 'focus visible ที่ tab').toBe(true);
  const before = await names(logos(home));
  const start = norm(await first.innerText());
  await page.keyboard.press('ArrowRight');
  if (norm(await home.customers.getByRole('tab', { selected: true }).innerText()) === start) await page.keyboard.press('Enter');
  const now = norm(await home.customers.getByRole('tab', { selected: true }).innerText());
  expect(now, 'เปลี่ยน tab ด้วยคีย์บอร์ด').not.toBe(start);
  expect(await names(logos(home)), 'กริดโลโก้เปลี่ยน').not.toEqual(before);
});
