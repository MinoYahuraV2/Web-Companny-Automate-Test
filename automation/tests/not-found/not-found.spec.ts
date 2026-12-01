import { test, expect } from '../../fixtures/base';
import { caseMeta, declareNonAutomated } from '../../fixtures/case-test';
import { Header } from '../../pages/components/Header';
import { NotFoundPage } from '../../pages/NotFoundPage';
import { NAV_LABELS } from '../../testdata/menu';
import { NOT_FOUND } from '../../testdata/not-found';
import { localePath } from '../../testdata/routes';
import { isUnbuilt, unbuiltReason } from '../../testdata/unbuilt-routes';
import { activeElementFocusIndicator } from '../../utils/focus';
import { focusedInfo, skipTabOrderOnWebKit, tabUntilFocused } from '../../utils/keyboard';
import { boxOf, boxesOf, horizontalOverflow, sameRow } from '../../utils/layout';
import { dismissCookieBanner, normalizePath, skipIfUnbuilt, urlPattern } from '../../utils/navigation';
import { waitForScrollEnd } from '../../utils/scroll';
import type { Page } from '@playwright/test';

/** หน้า 404 (NF001–NF049) */
const P = '404';
const tc = caseMeta(P);

async function open404(page: Page, path: string = NOT_FOUND.missingPath) {
  const response = await page.goto(path);
  await dismissCookieBanner(page);
  return { response, nf: new NotFoundPage(page, path) };
}

test(...tc('NF001'), async ({ page }) => {
  const { nf } = await open404(page);
  await expect(nf.heading).toHaveText(NOT_FOUND.heading);
  await expect(nf.code).toBeVisible();
});

test(...tc('NF002'), async ({ page }) => {
  const { response } = await open404(page);
  expect(response?.status(), 'HTTP status').toBe(404);
});

for (const [id, path] of [
  ['NF003', NOT_FOUND.nestedMissingPath],
  ['NF006', `${NOT_FOUND.missingPath}/`],
] as const) {
  test(...tc(id), async ({ page }) => {
    const { response, nf } = await open404(page, path);
    await expect(nf.heading).toHaveText(NOT_FOUND.heading);
    expect(response?.status(), `HTTP status ของ ${path}`).toBe(404);
  });
}

test(...tc('NF004'), async ({ page }) => {
  const path = `${NOT_FOUND.missingPath}#section`;
  const { nf } = await open404(page, path);
  await expect(nf.heading).toHaveText(NOT_FOUND.heading);
  await expect(page, 'ไม่ redirect').toHaveURL(urlPattern(path));
});

test(...tc('NF005'), async ({ page }) => {
  const path = '/en/#unknown-anchor';
  const { response } = await open404(page, path);
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { name: NOT_FOUND.heading })).toHaveCount(0);
  await expect(page).toHaveURL(urlPattern(path));
  expect(await waitForScrollEnd(page), 'อยู่ด้านบนของหน้า').toBe(0);
});

test(...tc('NF007'), async ({ page }) => {
  for (const path of ['/en/about-us', '/en/about-us/']) {
    const res = await page.goto(path);
    expect.soft(res?.status(), `HTTP status ของ ${path}`).toBe(200);
    await expect.soft(page.getByRole('heading', { name: NOT_FOUND.heading }), `${path} ไม่แสดงหน้า 404`).toHaveCount(0);
    await expect.soft(page, `${path} อยู่ที่หน้า About Us`).toHaveURL(/\/en\/about-us\/?$/);
  }
});

test(...tc('NF008'), async ({ page }) => {
  // Expected ยังรอทีมกำหนด (Q-005): ยอมรับได้ 2 แบบ คือ 404 หรือ redirect ไปตัวพิมพ์เล็ก
  const { response, nf } = await open404(page, '/en/CONTACT');
  const redirected = normalizePath(page.url()) === normalizePath(localePath('/contact'));
  const is404 = response?.status() === 404 && (await nf.heading.textContent())?.trim() === NOT_FOUND.heading;
  testInfoNote(`ผลจริง: status=${response?.status()} url=${page.url()}`);
  expect(redirected || is404, `ต้องเป็น 404 หรือ redirect ไป /en/contact/ (ได้ status ${response?.status()} ที่ ${page.url()})`).toBe(true);
});

test(...tc('NF009'), async ({ page }) => {
  let dialog = false;
  page.on('dialog', async (d) => {
    dialog = true;
    await d.dismiss();
  });
  for (const path of ['/en/%E0%B8%97%E0%B8%94%E0%B8%AA%E0%B8%AD%E0%B8%9A', '/en/abc?x=%3Cscript%3Ealert(1)%3C%2Fscript%3E']) {
    const { response, nf } = await open404(page, path);
    expect.soft(response?.status(), `HTTP status ของ ${path}`).toBe(404);
    await expect.soft(nf.heading, path).toHaveText(NOT_FOUND.heading);
    const bodyText = await page.locator('body').innerText();
    expect.soft(bodyText, 'ไม่แสดง script เป็นข้อความ').not.toContain('<script>');
  }
  expect(dialog, 'ไม่มี script ทำงาน (ไม่มี alert)').toBe(false);
});

test(...tc('NF010'), async ({ page }) => {
  await open404(page);
  await expect(page).toHaveURL(urlPattern(NOT_FOUND.missingPath));
});

test(...tc('NF011'), async ({ page }) => {
  await open404(page);
  await expect(page).toHaveTitle(NOT_FOUND.titlePattern);
});

test(...tc('NF012'), async ({ page }) => {
  await open404(page);
  const robots = await page.locator('meta[name="robots"]').evaluateAll((els) => els.map((e) => e.getAttribute('content') ?? ''));
  expect(robots.some((c) => /noindex/i.test(c)), `meta robots: ${JSON.stringify(robots)}`).toBe(true);
});

test(...tc('NF013'), async ({ page }) => {
  const { nf } = await open404(page);
  await expect(nf.code).toBeVisible();
  await expect(nf.code).toHaveText(NOT_FOUND.code);
});

test(...tc('NF014'), async ({ page }) => {
  const { nf } = await open404(page);
  await expect(nf.heading).toHaveText(NOT_FOUND.heading);
  expect(await nf.heading.evaluate((el) => el.tagName)).toBe('H1');
});

test(...tc('NF015'), async ({ page }) => {
  const { nf } = await open404(page);
  await expect(nf.description).toHaveText(NOT_FOUND.description);
});

test(...tc('NF016'), async ({ page }) => {
  const { nf } = await open404(page);
  await expect(nf.chipsIntro).toBeVisible();
});

for (const [id, key] of [
  ['NF017', 'backToHome'],
  ['NF019', 'contactUs'],
] as const) {
  test(...tc(id), async ({ page }) => {
    const { nf } = await open404(page);
    const btn = nf[key];
    await expect(btn).toBeVisible();
    await expect(btn).toBeEnabled();
    // ตัวพิมพ์ใหญ่ในดีไซน์อาจมาจาก CSS จึงเทียบข้อความที่แสดงจริง (innerText)
    await expect(btn).toHaveText(NOT_FOUND[key], { useInnerText: true });
  });
}

test(...tc('NF018'), async ({ page }) => {
  const { nf } = await open404(page);
  await nf.backToHome.click();
  await expect(page).toHaveURL(urlPattern(localePath('/')));
  await expect(page.getByRole('heading', { level: 1 })).not.toHaveText(NOT_FOUND.heading);
});

test(...tc('NF020'), async ({ page }) => {
  const { nf } = await open404(page);
  await nf.contactUs.click();
  await expect(page).toHaveURL(urlPattern(localePath('/contact')));
});

test(...tc('NF021'), async ({ page }) => {
  const { nf } = await open404(page);
  const chips = NOT_FOUND.chips.map((c) => nf.chip(c.label));
  for (const [i, chip] of chips.entries()) {
    await expect.soft(chip, NOT_FOUND.chips[i].label).toBeVisible();
    // ลูกศร → เป็นไอคอนหรือตัวอักษร
    const hasArrow = await chip.evaluate((el) => !!el.querySelector('svg') || /→/.test(el.textContent ?? ''));
    expect.soft(hasArrow, `${NOT_FOUND.chips[i].label} มีลูกศร →`).toBe(true);
  }
  const boxes = await boxesOf(chips);
  const order = boxes.every((b, i) => i === 0 || b.y > boxes[i - 1].y + 1 || (Math.abs(b.y - boxes[i - 1].y) <= 2 && b.x > boxes[i - 1].x));
  expect(order, 'เรียง Platform → Service → Media → Tech').toBe(true);
});

for (const chip of NOT_FOUND.chips) {
  test(...tc(chip.caseId), async ({ page }, testInfo) => {
    skipIfUnbuilt(testInfo, chip.route);
    const { nf } = await open404(page);
    await nf.chip(chip.label).click();
    await expect(page).toHaveURL(urlPattern(localePath(chip.route)));
  });
}

test(...tc('NF026'), async ({ page, request }, testInfo) => {
  const { nf } = await open404(page);
  const links = [nf.backToHome, nf.contactUs, ...NOT_FOUND.chips.map((c) => nf.chip(c.label))];
  const results: string[] = [];
  for (const link of links) {
    const name = (await link.innerText()).trim();
    const href = await link.getAttribute('href');
    expect.soft(href, `${name} มี href`).toBeTruthy();
    if (!href) continue;
    if (isUnbuilt(href)) {
      testInfo.annotations.push({ type: 'skipped-route', description: `${name}: ${unbuiltReason(href)}` });
      continue;
    }
    const res = await request.get(new URL(href, page.url()).toString(), { maxRedirects: 5 });
    results.push(`${name} → ${href} (${res.status()})`);
    expect.soft(res.status(), `${name} → ${href}`).not.toBe(404);
  }
  testInfo.annotations.push({ type: 'checked', description: results.join('; ') });
});

test(...tc('NF027'), async ({ page }) => {
  const { nf } = await open404(page);
  await nf.backToHome.click();
  await expect(page).toHaveURL(urlPattern(localePath('/')));
  await page.goBack();
  await expect(page).toHaveURL(urlPattern(NOT_FOUND.missingPath));
  await expect(nf.heading).toHaveText(NOT_FOUND.heading);
});

test(...tc('NF028'), async ({ page }) => {
  const { nf } = await open404(page);
  const res = await page.reload();
  expect(res?.status(), 'HTTP status หลัง reload').toBe(404);
  await expect(nf.heading).toHaveText(NOT_FOUND.heading);
});

test(...tc('NF029'), async ({ page }) => {
  await open404(page);
  const h = new Header(page);
  await expect(h.banner).toBeVisible();
  await expect(h.logo).toBeVisible();
  await expect(h.logoImage).toHaveAttribute('alt', /eventpass group/i);
});

test(...tc('NF030'), async ({ page }) => {
  await open404(page);
  const h = new Header(page);
  for (const label of [NAV_LABELS.home, NAV_LABELS.aboutUs, NAV_LABELS.contactUs]) await expect.soft(h.navLink(label), label).toBeVisible();
  await expect.soft(h.solutionTrigger, NAV_LABELS.solutions).toBeVisible();
  await expect.soft(h.langItem('EN')).toBeVisible();
  await expect.soft(h.langItem('TH')).toBeVisible();
  await expect.soft(h.getInTouch).toBeVisible();
  await expect(h.burger, 'ไม่แสดง Hamburger').toBeHidden();
});

test(...tc('NF031'), async ({ page }) => {
  await open404(page);
  const h = new Header(page);
  await expect.soft(h.banner.getByRole('link', { name: NAV_LABELS.aboutUs, exact: true }).filter({ visible: true }), 'ซ่อนเมนูข้อความ').toHaveCount(0);
  await expect.soft(h.logo, 'โลโก้').toBeVisible();
  await expect.soft(h.langItem('EN'), 'EN').toBeVisible();
  await expect.soft(h.langItem('TH'), 'TH').toBeVisible();
  await expect.soft(h.getInTouch, 'Get in Touch').toBeVisible();
  await expect(h.burger, 'Hamburger').toBeVisible();
});

test(...tc('NF032'), async ({ page }) => {
  await open404(page);
  const h = new Header(page);
  await expect(h.logo).toBeVisible();
  await expect(h.burger).toBeVisible();
  await expect.soft(h.banner.getByRole('link', { name: NAV_LABELS.aboutUs, exact: true }).filter({ visible: true }), 'ไม่แสดงเมนูข้อความ').toHaveCount(0);
  await expect.soft(page.getByRole('navigation', { name: 'Language' }).filter({ visible: true }), 'ไม่แสดง EN|TH').toHaveCount(0);
  await expect.soft(h.getInTouch, 'ไม่แสดง Get in Touch').toBeHidden();
});

test(...tc('NF033'), async ({ page }) => {
  await open404(page);
  const h = new Header(page);
  const th = h.langNav.getByRole('link', { name: NAV_LABELS.th, exact: true });
  const href = await th.getAttribute('href');
  testInfoNote(`ลิงก์ TH บนหน้า 404 ชี้ไป ${href}`);
  const navigation = page.waitForEvent('framenavigated');
  await th.click();
  await navigation;
  await page.waitForLoadState();
  await expect(page, 'ยังอยู่ที่ path เดิมเวอร์ชัน TH (ไม่ไป Home)').toHaveURL(urlPattern(NOT_FOUND.missingPath.replace('/en/', '/th/')));
  expect(await page.evaluate(() => document.documentElement.lang)).toBe('th');
  await expect(page.getByRole('heading', { level: 1 }), 'ข้อความเปลี่ยนเป็นภาษาไทย').not.toHaveText(NOT_FOUND.heading);
});

test(...tc('NF034'), async ({ page }) => {
  await open404(page);
  const footer = page.getByRole('contentinfo').or(page.locator('footer')).first();
  await expect(footer).toBeVisible();
  await expect.soft(footer.getByText(NOT_FOUND.footer.company, { exact: true }).first()).toBeVisible();
  for (const col of NOT_FOUND.footer.columns) await expect.soft(footer.getByText(col, { exact: true }).first(), `คอลัมน์ ${col}`).toBeVisible();
  for (const link of NOT_FOUND.footer.policyLinks) await expect.soft(footer.getByRole('link', { name: link, exact: true }), `ลิงก์ ${link}`).toBeVisible();
});

test(...tc('NF035'), async ({ page }) => {
  const { nf } = await open404(page);
  const [home, contact] = await boxesOf([nf.backToHome, nf.contactUs]);
  expect(sameRow([home, contact]), 'อยู่แถวเดียวกัน').toBe(true);
  expect(home.x, 'BACK TO HOME อยู่ซ้าย').toBeLessThan(contact.x);
});

test(...tc('NF036'), async ({ page }) => {
  const { nf } = await open404(page);
  const [home, contact] = await boxesOf([nf.backToHome, nf.contactUs]);
  const container = await boxOf(nf.backToHome.locator('xpath=..'));
  expect(home.y + home.height, 'BACK TO HOME อยู่บน CONTACT US').toBeLessThanOrEqual(contact.y + 1);
  expect(Math.abs(home.width - contact.width), 'ปุ่มกว้างเท่ากัน').toBeLessThanOrEqual(1);
  expect(Math.abs(home.width - container.width), `ปุ่มเต็มความกว้าง container (${home.width} / ${container.width})`).toBeLessThanOrEqual(2);
});

test(...tc('NF037'), async ({ page }) => {
  const { nf } = await open404(page);
  const boxes = await boxesOf(NOT_FOUND.chips.map((c) => nf.chip(c.label)));
  expect(sameRow(boxes), `y ของ chip: ${boxes.map((b) => Math.round(b.y)).join(', ')}`).toBe(true);
});

test(...tc('NF038'), async ({ page }) => {
  const { nf } = await open404(page);
  const [pl, sv, md, tc_] = await boxesOf(NOT_FOUND.chips.map((c) => nf.chip(c.label)));
  const detail = [pl, sv, md, tc_].map((b) => `(${Math.round(b.x)},${Math.round(b.y)})`).join(' ');
  expect(sameRow([pl, sv]), `แถวแรก Platform, Service ${detail}`).toBe(true);
  expect(sameRow([md, tc_]), `แถวสอง Media, Tech ${detail}`).toBe(true);
  expect(md.y, `แถวสองอยู่ใต้แถวแรก ${detail}`).toBeGreaterThan(pl.y + 1);
});

test(...tc('NF040'), async ({ page }) => {
  await open404(page);
  const { scrollWidth, clientWidth } = await horizontalOverflow(page);
  expect(scrollWidth, `scrollWidth ${scrollWidth} <= clientWidth ${clientWidth}`).toBeLessThanOrEqual(clientWidth);
});

test(...tc('NF041'), async ({ page }, testInfo) => {
  skipTabOrderOnWebKit(testInfo);
  const { nf } = await open404(page);
  await tabUntilFocused(page, nf.backToHome);
  const names = [(await focusedInfo(page)).name];
  for (let i = 0; i < 5; i++) {
    await page.keyboard.press('Tab');
    names.push((await focusedInfo(page)).name);
  }
  const expected = ['BACK TO HOME', 'CONTACT US', ...NOT_FOUND.chips.map((c) => c.label)];
  expect(names.map((n) => n.replace(/\s*→\s*$/, '').toUpperCase())).toEqual(expected.map((e) => e.toUpperCase()));
  // Enter ที่ chip สุดท้ายต้องไปปลายทางได้
  await page.keyboard.press('Enter');
  await expect(page).not.toHaveURL(urlPattern(NOT_FOUND.missingPath));
});

test(...tc('NF042'), async ({ page }, testInfo) => {
  skipTabOrderOnWebKit(testInfo);
  const { nf } = await open404(page);
  await tabUntilFocused(page, nf.backToHome);
  const missing: string[] = [];
  for (let i = 0; i < 6; i++) {
    if (i > 0) await page.keyboard.press('Tab');
    const info = await focusedInfo(page, 'main');
    if (!(await activeElementFocusIndicator(page)).visible) missing.push(info.name);
  }
  expect(missing, 'ปุ่ม/chip ที่ไม่มี focus indicator').toEqual([]);
});

test(...tc('NF045'), async ({ page }) => {
  const { nf } = await open404(page);
  for (const link of [nf.backToHome, nf.contactUs, ...NOT_FOUND.chips.map((c) => nf.chip(c.label))]) {
    const info = await link.evaluate((el) => ({ tag: el.tagName, role: el.getAttribute('role'), text: (el as HTMLElement).innerText.replace(/→/g, '').trim() }));
    expect.soft(info.tag === 'A' || info.tag === 'BUTTON' || info.role === 'link' || info.role === 'button', `${info.text} เป็น link/button`).toBe(true);
    // ชื่อที่เข้าถึงได้ต้องตรงกับข้อความที่แสดง (ไม่สนตัวพิมพ์ที่มาจาก CSS)
    await expect.soft(link, info.text).toHaveAccessibleName(new RegExp(`^${info.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i'));
  }
});

declareNonAutomated(P);

/** บันทึกผลจริงไว้ในรายงาน (เคสที่ Expected ยังรอทีมยืนยัน) */
function testInfoNote(description: string) {
  test.info().annotations.push({ type: 'observed', description });
}
