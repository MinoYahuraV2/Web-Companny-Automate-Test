import { test, expect } from '../../fixtures/base';
import { caseMeta, declareNonAutomated } from '../../fixtures/case-test';
import { Header } from '../../pages/components/Header';
import { ANCHOR_OFFSET, SOLUTION_MENU } from '../../testdata/menu';
import { ROUTES, localePath } from '../../testdata/routes';
import { boxOf } from '../../utils/layout';
import { gotoRoute, skipIfUnbuilt, urlPattern } from '../../utils/navigation';
import { anchorTop, documentMarked, markDocument, scrollLockState, scrollToY, waitForScrollEnd } from '../../utils/scroll';

/** Scroll to section (MN082–MN089) */
const P = 'menu';
const tc = caseMeta(P);

const tech = SOLUTION_MENU[3];
const media = SOLUTION_MENU[2];
const service = SOLUTION_MENU[1];
const venue = tech.items.find((i) => i.label === 'Venue Platform')!;
const contentService = media.items.find((i) => i.label === 'Content Service')!;
const eventTools = service.items.find((i) => i.label === 'Event Tools & Interactions')!;

test(...tc('MN082'), async ({ page }, testInfo) => {
  // ตามเคส: "Venue Platform" บน /en/solutions/tech
  skipIfUnbuilt(testInfo, ROUTES.solutionTech);
  await gotoRoute(page, testInfo, ROUTES.solutionTech);
  await markDocument(page);
  const h = new Header(page);
  const container = await h.openSolutions();
  await h.submenuLink(container, venue.label).click();
  await expect(page).toHaveURL(urlPattern(localePath(venue.href)));
  await waitForScrollEnd(page);
  expect(await documentMarked(page), 'ไม่โหลดหน้าใหม่').toBe(true);
  await expect(page.locator('[id="venue"]')).toBeInViewport();
});

test(...tc('MN083'), async ({ page }, testInfo) => {
  // ตามเคส: "Content Service" จาก /en/solutions/platform ไป /en/solutions/media
  skipIfUnbuilt(testInfo, ROUTES.solutionPlatform, ROUTES.solutionMedia);
  await gotoRoute(page, testInfo, ROUTES.solutionPlatform);
  const h = new Header(page);
  const container = await h.openSolutions();
  await h.submenuLink(container, contentService.label).click();
  await expect(page).toHaveURL(urlPattern(localePath(contentService.href)));
  await waitForScrollEnd(page);
  await expect(page.locator('[id="content-service"]')).toBeInViewport();
});

test(...tc('MN084'), async ({ page }, testInfo) => {
  // ตามเคส: "Explore Tech →" บน /en/solutions/tech หลัง scroll ลง
  skipIfUnbuilt(testInfo, ROUTES.solutionTech);
  await gotoRoute(page, testInfo, ROUTES.solutionTech);
  await scrollToY(page, 1500);
  const h = new Header(page);
  const container = await h.openSolutions();
  await h.category(container, tech.heading).getByRole('link', { name: tech.explore.label, exact: true }).click();
  expect(await waitForScrollEnd(page), 'กลับบนสุด').toBe(0);
});

for (const id of ['MN085', 'MN086'] as const) {
  test(...tc(id), async ({ page }, testInfo) => {
    const expected = id === 'MN085' ? ANCHOR_OFFSET.desktop : ANCHOR_OFFSET.collapsed;
    await gotoRoute(page, testInfo, ROUTES.home);
    const h = new Header(page);
    const container = await h.openSolutions();
    await h.submenuLink(container, eventTools.label).click();
    await expect(page).toHaveURL(urlPattern(localePath(eventTools.href)));
    await waitForScrollEnd(page);
    const top = await anchorTop(page, 'event-tools');
    const nav = await boxOf(h.banner);
    expect(top, '#event-tools มีอยู่ในหน้า').not.toBeNull();
    expect(top!, `top ของ section ≈ ${expected}px (±${ANCHOR_OFFSET.tolerance})`).toBeGreaterThanOrEqual(expected - ANCHOR_OFFSET.tolerance);
    expect(top!, `top ของ section ≈ ${expected}px (±${ANCHOR_OFFSET.tolerance})`).toBeLessThanOrEqual(expected + ANCHOR_OFFSET.tolerance);
    expect(top!, 'อยู่ใต้ขอบล่างของ Navbar').toBeGreaterThanOrEqual(nav.y + nav.height - 1);
  });
}

test(...tc('MN087'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const container = await h.openSolutions();
  await h.submenuLink(container, eventTools.label).click();
  await expect(page).toHaveURL(urlPattern(localePath(eventTools.href)));
  await expect(h.burger, 'เมนูปิด').toHaveAttribute('aria-expanded', 'false');
  expect((await scrollLockState(page)).locked, 'ปลด body scroll lock').toBe(false);
  await waitForScrollEnd(page);
  await expect(page.locator('[id="event-tools"]')).toBeInViewport();
});

test(...tc('MN088'), async ({ page }, testInfo) => {
  const target = '/solutions/service#event-promotion';
  skipIfUnbuilt(testInfo, target);
  await page.goto(localePath(target));
  await waitForScrollEnd(page);
  const h = new Header(page);
  await expect(page.locator('[id="event-promotion"]')).toBeInViewport();
  const top = await anchorTop(page, 'event-promotion');
  const nav = await boxOf(h.banner);
  expect(top!, 'section อยู่ใต้ Navbar').toBeGreaterThanOrEqual(nav.y + nav.height - 1);
});

test(...tc('MN089'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const container = await h.openSolutions();
  await h.category(container, service.heading).getByRole('link', { name: service.explore.label, exact: true }).click();
  await expect(page).toHaveURL(urlPattern(localePath(service.explore.href)));
  await page.goBack();
  await expect(page).toHaveURL(urlPattern(localePath(ROUTES.home)));
  if (await h.isCollapsed()) {
    await expect(h.burger, 'เมนูมือถือปิดอยู่').toHaveAttribute('aria-expanded', 'false');
  } else {
    await expect(h.solutionTrigger, 'mega menu ปิดอยู่').toHaveAttribute('aria-expanded', 'false');
  }
});

// MN090 (manual) และเคส manual/visual อื่นของหน้า Menu
declareNonAutomated(P);
