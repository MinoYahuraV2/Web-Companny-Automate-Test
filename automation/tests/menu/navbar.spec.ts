import { test, expect } from '../../fixtures/base';
import { caseMeta } from '../../fixtures/case-test';
import { Header } from '../../pages/components/Header';
import { NAV_LABELS } from '../../testdata/menu';
import { ROUTES, SOLUTION_ROUTES, localePath } from '../../testdata/routes';
import { isUnbuilt, unbuiltReason } from '../../testdata/unbuilt-routes';
import { isActiveStyled } from '../../utils/focus';
import { boxOf, boxesOf, leftToRight } from '../../utils/layout';
import { gotoRoute, urlPattern } from '../../utils/navigation';
import { scrollToY } from '../../utils/scroll';

const P = 'menu';
const tc = caseMeta(P);

test(...tc('MN001'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const items = [
    h.navLink(NAV_LABELS.home),
    h.navLink(NAV_LABELS.aboutUs),
    h.solutionTrigger,
    h.navLink(NAV_LABELS.contactUs),
    h.langItem('EN'),
    h.langItem('TH'),
    h.getInTouch,
  ];
  for (const [i, item] of items.entries()) await expect(item, NAV_LABELS.desktopOrder[i]).toBeVisible();
  const boxes = await boxesOf(items);
  expect(leftToRight(boxes), `ลำดับซ้ายไปขวา: ${NAV_LABELS.desktopOrder.join(', ')}`).toBe(true);
});

test(...tc('MN002'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'false');
  const icon = h.solutionTrigger.locator('svg').first();
  await expect(icon).toBeVisible();
  const btn = await boxOf(h.solutionTrigger);
  const ic = await boxOf(icon);
  expect(ic.x, 'ไอคอนอยู่ด้านขวาของข้อความ').toBeGreaterThan(btn.x + btn.width / 2);
});

test(...tc('MN003'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await expect(h.logo).toBeVisible();
  await expect(h.logoImage).toHaveAttribute('alt', /\S/);
  await expect(h.logoImage).toHaveAttribute('alt', /eventpass group/i);
  const box = await boxOf(h.logo);
  const vw = page.viewportSize()!.width;
  expect(box.x, 'โลโก้อยู่ซ้าย').toBeLessThan(vw / 3);
  expect(box.y, 'โลโก้อยู่บน').toBeLessThan(80);
});

test(...tc('MN004'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.aboutUs);
  const h = new Header(page);
  await h.logo.click();
  await expect(page).toHaveURL(urlPattern(localePath(ROUTES.home)));
});

for (const [id, label, route] of [
  ['MN005', NAV_LABELS.home, ROUTES.home],
  ['MN006', NAV_LABELS.aboutUs, ROUTES.aboutUs],
  ['MN007', NAV_LABELS.contactUs, ROUTES.contact],
] as const) {
  test(...tc(id), async ({ page }, testInfo) => {
    // เริ่มจากหน้าอื่น เพื่อให้เห็นว่ากดแล้วเปลี่ยนหน้าจริง
    await gotoRoute(page, testInfo, route === ROUTES.home ? ROUTES.aboutUs : ROUTES.home);
    const h = new Header(page);
    await h.ensureNavVisible();
    const link = h.navLink(label);
    const href = await link.getAttribute('href');
    expect(new URL(href!, page.url()).pathname, `href ของ "${label}"`).toMatch(new RegExp(`^${localePath(route).replace(/\/$/, '')}/?$`));
    await link.click();
    await expect(page).toHaveURL(urlPattern(localePath(route)));
  });
}

test(...tc('MN008'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await expect(h.getInTouch).toBeVisible();
  const btn = await boxOf(h.getInTouch);
  for (const other of [h.navLink(NAV_LABELS.contactUs), h.langItem('TH'), h.logo]) {
    const b = await boxOf(other);
    expect(btn.x, 'Get in Touch อยู่ขวาสุดของ Navbar').toBeGreaterThan(b.x);
  }
  await h.getInTouch.click();
  await expect(page.getByRole('dialog', { name: NAV_LABELS.getInTouch })).toBeVisible();
});

test(...tc('MN009'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await expect(h.langItem('EN')).toBeVisible();
  await expect(h.langItem('TH')).toBeVisible();
  const en = await isActiveStyled(h.langItem('EN'));
  const th = await isActiveStyled(h.langItem('TH'));
  expect(en.active, `EN active (aria-current=${en.ariaCurrent})`).toBe(true);
  expect(th.active, 'TH ไม่ active').toBe(false);
});

test(...tc('MN010'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await h.ensureNavVisible();
  const th = h.langNav.getByRole('link', { name: NAV_LABELS.th, exact: true });
  const href = await th.getAttribute('href');
  expect(new URL(href!, page.url()).pathname).toMatch(/^\/th\/?$/);
  await th.click();
  await expect(page).toHaveURL(urlPattern('/th/'));
  await h.ensureNavVisible();
  expect((await isActiveStyled(h.langItem('TH'))).active, 'TH active').toBe(true);
});

test(...tc('MN011'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home, { lang: 'th' });
  const h = new Header(page);
  await h.ensureNavVisible();
  await h.langNav.getByRole('link', { name: NAV_LABELS.en, exact: true }).click();
  await expect(page).toHaveURL(urlPattern('/en/'));
  await h.ensureNavVisible();
  for (const label of NAV_LABELS.menuItems) {
    const item = label === NAV_LABELS.solutions ? h.solutionTrigger : h.navLink(label);
    await expect(item, label).toBeVisible();
  }
  expect((await isActiveStyled(h.langItem('EN'))).active, 'EN active').toBe(true);
});

test(...tc('MN012'), async ({ page }, testInfo) => {
  const built = SOLUTION_ROUTES.filter((r) => !isUnbuilt(r));
  const skipped = SOLUTION_ROUTES.filter((r) => isUnbuilt(r));
  for (const r of skipped) testInfo.annotations.push({ type: 'skipped-route', description: unbuiltReason(r)! });
  testInfo.skip(built.length === 0, 'หน้า solution ทุกหน้ายังไม่พัฒนา');
  const h = new Header(page);
  for (const route of built) {
    await gotoRoute(page, testInfo, route);
    await h.ensureNavVisible();
    const state = await isActiveStyled(h.solutionTrigger);
    expect.soft(state.active, `"Solution for Event" active บน ${localePath(route)}`).toBe(true);
  }
});

test(...tc('MN013'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.aboutUs);
  const h = new Header(page);
  await h.ensureNavVisible();
  const state = await isActiveStyled(h.solutionTrigger);
  expect(state.active, '"Solution for Event" ไม่ active บน About Us').toBe(false);
});

test(...tc('MN014'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await scrollToY(page, 1000);
  await expect(h.banner).toBeInViewport();
  const box = await boxOf(h.banner);
  expect(Math.abs(box.y), 'Navbar อยู่ที่ top ≈ 0').toBeLessThanOrEqual(1);
});

test(...tc('MN016'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const chat = page.getByRole('button', { name: 'Open chat' }).or(page.locator('button[aria-label*="chat" i]')).first();
  await expect(chat).toBeVisible();
  expect(await chat.evaluate((el) => !!el.closest('header, nav, [role="region"]')), 'ปุ่มแชทไม่อยู่ใน nav / panel').toBe(false);
  await h.openSolutions();
  await expect(chat, 'ขณะเปิด mega menu').toBeVisible();
  await page.keyboard.press('Escape');
  await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'false');
  await expect(chat, 'หลังปิด mega menu').toBeVisible();
});

test(...tc('MN017'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await expect(h.logo).toBeVisible();
  await expect(h.burger).toBeVisible();
  await expect(h.burger).toHaveAttribute('aria-expanded', 'false');
  for (const label of [NAV_LABELS.home, NAV_LABELS.aboutUs, NAV_LABELS.contactUs]) {
    await expect(h.banner.getByRole('link', { name: label, exact: true }).filter({ visible: true }), label).toHaveCount(0);
  }
  await expect(h.banner.getByRole('button', { name: NAV_LABELS.solutions }).filter({ visible: true })).toHaveCount(0);
});

test(...tc('MN018'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await expect(h.logo).toBeVisible();
  await expect(h.burger).toBeVisible();
  await expect(h.getInTouch, 'Get in Touch ไม่อยู่นอกเมนู').toBeHidden();
  await expect(page.getByRole('navigation', { name: 'Language' }).filter({ visible: true }), 'EN | TH ไม่อยู่นอกเมนู').toHaveCount(0);
  const menu = await h.openMenu();
  await expect(menu.getByRole('button', { name: NAV_LABELS.getInTouch, exact: true }).or(h.getInTouch).first()).toBeVisible();
  await expect(h.langNav).toBeVisible();
});
