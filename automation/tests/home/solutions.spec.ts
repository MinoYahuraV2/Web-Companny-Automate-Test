import { test, expect } from '../../fixtures/base';
import { caseMeta } from '../../fixtures/case-test';
import { HomePage } from '../../pages/HomePage';
import { HOME } from '../../testdata/home';
import { ROUTES, localePath } from '../../testdata/routes';
import { activeElementFocusIndicator } from '../../utils/focus';
import { tabUntilFocused } from '../../utils/keyboard';
import { boxOf, horizontalOverflow } from '../../utils/layout';
import { gotoRoute, skipIfUnbuilt, urlPattern } from '../../utils/navigation';
import { documentMarked, markDocument } from '../../utils/scroll';
import { norm, shownTexts } from '../../utils/text';
import type { Locator } from '@playwright/test';

/** Our Solution for Event (HM031–HM055) */
const tc = caseMeta('home');

const tabs = (home: HomePage) => home.solutions.getByRole('tab');
const tab = (home: HomePage, name: string) => home.solutions.getByRole('tab', { name, exact: true });
const panel = (home: HomePage) => home.solutions.getByRole('tabpanel').filter({ visible: true }).first();
const dots = (home: HomePage) => home.solutions.getByRole('group').getByRole('button');

async function selectedTab(home: HomePage): Promise<string> {
  return norm(await home.solutions.getByRole('tab', { selected: true }).innerText());
}

/** ข้อความที่มองเห็นทั้งหมดใน banner (รวมข้อความในรูปที่มี alt) */
async function bannerText(p: Locator): Promise<string> {
  return norm(await p.innerText());
}

test(...tc('HM031'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  await expect(home.solutions.getByRole('heading', { level: 2 })).toHaveText(HOME.solutions.headingEn);
  expect(await shownTexts(tabs(home))).toEqual([...HOME.solutions.tabsEn]);
});

test(...tc('HM032'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  await expect(tab(home, 'Platform')).toHaveAttribute('aria-selected', 'true');
  const logo = panel(home).getByRole('img').first();
  await expect(logo, 'banner แสดงโลโก้ / ภาพของ Platform').toHaveAccessibleName(/platform/i);
});

test(...tc('HM033'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  const text = await bannerText(panel(home));
  const b = HOME.solutions.platformBanner;
  expect.soft(text, 'ข้อความนำ').toContain(b.lead);
  expect.soft(text, 'ชื่อ platform').toContain(b.title);
  expect.soft(text, 'คำบรรยาย').toContain(b.desc);
});

test(...tc('HM034'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  for (const chip of HOME.solutions.platformBanner.chips) {
    const el = panel(home).getByText(chip, { exact: true });
    await expect.soft(el, `chip "${chip}"`).toBeVisible();
    if (await el.count()) expect.soft(await el.first().evaluate((e) => !!e.closest('a')), `"${chip}" ไม่เป็นลิงก์`).toBe(false);
  }
});

test(...tc('HM035'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  const text = await bannerText(panel(home));
  expect.soft(text, 'คำบรรยาย Mobile').toContain(HOME.solutions.platformBanner.descMobile);
  for (const chip of HOME.solutions.platformBanner.chips) {
    await expect.soft(panel(home).getByText(chip, { exact: true }).filter({ visible: true }), `ไม่แสดง chip "${chip}"`).toHaveCount(0);
  }
});

for (const [id, name] of [
  ['HM036', 'Media'],
  ['HM037', 'Service'],
  ['HM038', 'Tech'],
] as const) {
  test(...tc(id), async ({ page }, testInfo) => {
    await gotoRoute(page, testInfo, ROUTES.home);
    const home = new HomePage(page);
    const before = page.url();
    await markDocument(page);
    await tab(home, name).click();
    await expect(tab(home, name)).toHaveAttribute('aria-selected', 'true');
    for (const other of HOME.solutions.tabsEn.filter((t) => t !== name)) {
      await expect.soft(tab(home, other), `${other} ไม่ active`).toHaveAttribute('aria-selected', 'false');
    }
    await expect(panel(home), `banner เป็นเนื้อหา EVP ${name}`).toHaveAccessibleName(new RegExp(name, 'i'));
    await expect(page).toHaveURL(before);
    expect(await documentMarked(page), 'ไม่โหลดหน้าใหม่').toBe(true);
  });
}

test(...tc('HM039'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  await tab(home, 'Tech').click();
  await expect(tab(home, 'Tech')).toHaveAttribute('aria-selected', 'true');
  await tab(home, 'Platform').click();
  await expect(tab(home, 'Platform')).toHaveAttribute('aria-selected', 'true');
  await expect(panel(home)).toHaveAccessibleName(/platform/i);
});

test(...tc('HM040'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  await tabUntilFocused(page, tab(home, 'Platform'), 80);
  expect.soft((await activeElementFocusIndicator(page)).visible, 'focus visible ที่ tab').toBe(true);
  await page.keyboard.press('ArrowRight');
  let next = await selectedTab(home);
  if (next === 'Platform') {
    // บางแบบต้องกด Enter/Space หลังเลื่อนด้วยลูกศร
    await page.keyboard.press('Enter');
    next = await selectedTab(home);
  }
  expect(next, 'ลูกศรขวา/Enter เปลี่ยน tab').toBe('Media');
  await expect(panel(home)).toHaveAccessibleName(/media/i);
});

for (const ex of HOME.solutions.explore) {
  test(...tc(ex.caseId), async ({ page }, testInfo) => {
    skipIfUnbuilt(testInfo, ex.route);
    await gotoRoute(page, testInfo, ROUTES.home);
    const home = new HomePage(page);
    await tab(home, ex.tab).click();
    await expect(tab(home, ex.tab)).toHaveAttribute('aria-selected', 'true');
    const link = panel(home).getByRole('link', { name: /explore/i }).first();
    await link.click();
    await expect(page).toHaveURL(urlPattern(localePath(ex.route)));
  });
}

test(...tc('HM045'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  await expect(dots(home)).toHaveCount(4);
  const active = dots(home).and(page.locator('[aria-current="true"], [aria-selected="true"], [aria-pressed="true"]'));
  await expect(active, 'มีจุด active 1 จุด').toHaveCount(1);
  expect(norm(await active.getAttribute('aria-label')), 'จุด active ตรงกับสไลด์ปัจจุบัน').toBe(await selectedTab(home));
});

test(...tc('HM046'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  for (const i of [1, 2, 3]) {
    const dot = dots(home).nth(i);
    const label = norm(await dot.getAttribute('aria-label'));
    await dot.click();
    await expect.soft(dot, `จุดที่ ${i + 1} active`).toHaveAttribute('aria-current', 'true');
    await expect.soft(home.solutions.getByRole('tab', { selected: true }), `tab ${label} active`).toHaveText(label);
    await expect.soft(panel(home), `banner เปลี่ยนเป็น ${label}`).toHaveAccessibleName(new RegExp(label, 'i'));
  }
});

test(...tc('HM048'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  const tl = await boxOf(home.solutions.getByRole('tablist'));
  const dg = await boxOf(home.solutions.getByRole('group'));
  const pn = await boxOf(panel(home));
  expect.soft(dg.y, 'dots อยู่ใต้ tabs').toBeGreaterThanOrEqual(tl.y + tl.height - 1);
  expect.soft(dg.y + dg.height, 'dots อยู่เหนือ banner').toBeLessThanOrEqual(pn.y + 1);
});

test(...tc('HM049'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  const dg = await boxOf(home.solutions.getByRole('group'));
  const pn = await boxOf(panel(home));
  expect(dg.y, 'dots อยู่ใต้ banner').toBeGreaterThanOrEqual(pn.y + pn.height - 1);
});

test(...tc('HM050'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  const p = panel(home);
  const img = await boxOf(p.getByRole('img').first());
  const textBlock = p.getByText(HOME.solutions.platformBanner.title).first();
  await expect.soft(textBlock, 'มีข้อความใน banner').toBeVisible();
  const explore = await boxOf(p.getByRole('link', { name: /explore/i }).first());
  if (await textBlock.isVisible()) {
    expect.soft((await boxOf(textBlock)).y, 'ข้อความอยู่เหนือภาพ').toBeLessThan(img.y);
  }
  expect.soft(explore.y + explore.height, 'ปุ่ม EXPLORE อยู่เหนือภาพ').toBeLessThanOrEqual(img.y + 1);
});

test(...tc('HM053'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home, { lang: 'th' });
  const home = new HomePage(page);
  await expect(home.solutions.getByRole('heading', { level: 2 })).toHaveText(HOME.solutions.headingTh);
  expect(await shownTexts(tabs(home))).toEqual([...HOME.solutions.tabsTh]);
});

test(...tc('HM054'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home, { lang: 'th' });
  const home = new HomePage(page);
  const link = panel(home).getByRole('link').first();
  await expect.soft(link, 'ปุ่มยังเป็น "EXPLORE" (ไม่แปล)').toHaveAccessibleName(/^explore/i);
  const text = await bannerText(panel(home));
  expect.soft(text, 'ข้อความ banner เหมือน Desktop EN').toContain(HOME.solutions.platformBanner.desc);
});

test(...tc('HM055'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home, { lang: 'th' });
  const home = new HomePage(page);
  await home.solutions.scrollIntoViewIfNeeded();
  const { scrollWidth, clientWidth } = await horizontalOverflow(page);
  expect.soft(scrollWidth, 'ไม่มี horizontal scroll ของหน้า').toBeLessThanOrEqual(clientWidth);
  const res = await home.solutions.getByRole('tablist').evaluate((tl) => {
    const rects = Array.from(tl.querySelectorAll('[role="tab"]')).map((t) => t.getBoundingClientRect());
    const overlap = rects.some((a, i) => rects.some((b, j) => j > i && a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1));
    const s = getComputedStyle(tl);
    const scrollable = /(auto|scroll)/.test(s.overflowX);
    const overflows = tl.scrollWidth > tl.clientWidth + 1;
    return { overlap, scrollable, overflows };
  });
  expect.soft(res.overlap, 'tabs ไม่ซ้อนกัน').toBe(false);
  expect.soft(!res.overflows || res.scrollable, 'tabs ไม่ล้น container (หรือเลื่อนภายในแถบได้)').toBe(true);
});
