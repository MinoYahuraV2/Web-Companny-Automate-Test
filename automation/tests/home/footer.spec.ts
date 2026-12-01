import { test, expect } from '../../fixtures/base';
import { caseMeta } from '../../fixtures/case-test';
import { Footer } from '../../pages/components/Footer';
import { ROUTES, localePath } from '../../testdata/routes';
import { FOOTER } from '../../testdata/footer';
import { activeElementFocusIndicator } from '../../utils/focus';
import { focusedInfo, skipTabOrderOnWebKit, tabUntilFocused } from '../../utils/keyboard';
import { boxOf, boxesOf, isNotCovered, sameRow } from '../../utils/layout';
import { dismissCookieBanner, gotoRoute, skipIfUnbuilt, urlPattern } from '../../utils/navigation';
import { anchorTop, waitForScrollEnd } from '../../utils/scroll';
import { shownTexts } from '../../utils/text';

/** Footer (HM108–HM138) ตรวจบนหน้า Home */
const tc = caseMeta('home');

async function open(page: import('@playwright/test').Page, testInfo: import('@playwright/test').TestInfo, lang: 'en' | 'th' = 'en') {
  await gotoRoute(page, testInfo, ROUTES.home, { lang });
  const footer = new Footer(page);
  await footer.root.scrollIntoViewIfNeeded();
  return footer;
}

/** ข้อความลิงก์ในคอลัมน์ ตามลำดับที่แสดงบนจอ (บนลงล่าง ซ้ายไปขวา) */
async function visualOrder(footer: Footer, column: string): Promise<string[]> {
  const links = await footer.column(column).getByRole('link').all();
  const items = [];
  for (const l of links) items.push({ text: (await l.innerText()).trim(), box: await boxOf(l) });
  items.sort((a, b) => (Math.abs(a.box.y - b.box.y) > 2 ? a.box.y - b.box.y : a.box.x - b.box.x));
  return items.map((i) => i.text);
}

test(...tc('HM108'), async ({ page }, testInfo) => {
  const footer = await open(page, testInfo);
  await expect(footer.logo).toBeVisible();
  await expect(footer.logo).toHaveAccessibleName(/eventpass group.*passion for events/i);
});

test(...tc('HM109'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.aboutUs);
  const footer = new Footer(page);
  await footer.root.scrollIntoViewIfNeeded();
  await expect(footer.logoLink, 'โลโก้ใน footer เป็นลิงก์').toHaveCount(1);
  await footer.logoLink.click();
  await expect(page).toHaveURL(urlPattern(localePath(ROUTES.home)));
});

test(...tc('HM110'), async ({ page }, testInfo) => {
  const footer = await open(page, testInfo);
  await expect.soft(footer.root.getByText(FOOTER.companyEn, { exact: true })).toBeVisible();
  await expect.soft(footer.root.getByText(FOOTER.addressEn, { exact: true })).toBeVisible();
});

test(...tc('HM111'), async ({ page }, testInfo) => {
  const footer = await open(page, testInfo, 'th');
  await expect.soft(footer.root.getByText(FOOTER.companyTh, { exact: true })).toBeVisible();
  await expect.soft(footer.root.getByText(FOOTER.addressTh, { exact: true })).toBeVisible();
});

test(...tc('HM112'), async ({ page }, testInfo) => {
  const footer = await open(page, testInfo);
  for (const col of FOOTER.columns) await expect.soft(footer.columnHeading(col), col).toBeVisible();
});

test(...tc('HM113'), async ({ page }, testInfo) => {
  const footer = await open(page, testInfo);
  expect(await visualOrder(footer, 'Service')).toEqual([...FOOTER.serviceDesktop]);
});

test(...tc('HM114'), async ({ page }, testInfo) => {
  const footer = await open(page, testInfo);
  expect(await visualOrder(footer, 'Service')).toEqual([...FOOTER.serviceCollapsed]);
});

for (const s of FOOTER.serviceLinks) {
  test(...tc(s.caseId), async ({ page }, testInfo) => {
    skipIfUnbuilt(testInfo, s.route);
    const footer = await open(page, testInfo);
    await footer.link(s.label).click();
    await expect(page).toHaveURL(urlPattern(localePath(s.route)));
  });
}

test(...tc('HM119'), async ({ page }, testInfo) => {
  const footer = await open(page, testInfo);
  expect(await shownTexts(footer.column('About').getByRole('link'))).toEqual([...FOOTER.aboutLinksEn]);
});

test(...tc('HM120'), async ({ page }, testInfo) => {
  const footer = await open(page, testInfo, 'th');
  const about = await shownTexts(footer.root.getByRole('navigation').nth(1).getByRole('link'));
  const company = await shownTexts(footer.root.getByRole('navigation').nth(2).getByRole('listitem'));
  expect.soft(about, 'About (TH)').toEqual([...FOOTER.aboutLinksTh]);
  expect.soft(company, 'Company (TH)').toEqual([...FOOTER.companyLinksTh]);
});

test(...tc('HM121'), async ({ page }, testInfo) => {
  const footer = await open(page, testInfo);
  await footer.link('Eventpass Group').click();
  await expect(page).toHaveURL(urlPattern(localePath(ROUTES.aboutUs)));
  expect(await waitForScrollEnd(page), 'อยู่บนสุดของหน้า').toBe(0);
});

for (const [id, label, anchor] of [
  ['HM122', 'Leadership', 'leadership'],
  ['HM123', 'Milestones', 'milestones'],
] as const) {
  test(...tc(id), async ({ page }, testInfo) => {
    const footer = await open(page, testInfo);
    await footer.link(label).click();
    await expect(page).toHaveURL(urlPattern(localePath(`${ROUTES.aboutUs}#${anchor}`)));
    await waitForScrollEnd(page);
    await expect(page.locator(`[id="${anchor}"]`)).toBeInViewport();
  });
}

test(...tc('HM124'), async ({ page }) => {
  await page.goto(localePath(`${ROUTES.aboutUs}#leadership`));
  await dismissCookieBanner(page);
  await waitForScrollEnd(page);
  await expect(page.locator('[id="leadership"]')).toBeInViewport();
  const nav = await boxOf(page.getByRole('banner'));
  const top = await anchorTop(page, 'leadership');
  expect(top!, 'section ไม่ถูก navbar บัง').toBeGreaterThanOrEqual(nav.y + nav.height - 1);
});

test(...tc('HM125'), async ({ page }, testInfo) => {
  const footer = await open(page, testInfo);
  await footer.link('Leadership').click();
  await expect(page).toHaveURL(/about-us/);
  await page.goBack();
  await expect(page).toHaveURL(urlPattern(localePath(ROUTES.home)));
});

test(...tc('HM126'), async ({ page }, testInfo) => {
  const footer = await open(page, testInfo);
  expect(await shownTexts(footer.column('Company').getByRole('listitem'))).toEqual([...FOOTER.companyLinksEn]);
});

test(...tc('HM127'), async ({ page }, testInfo) => {
  const footer = await open(page, testInfo);
  await footer.column('Company').getByRole('link', { name: 'Contact Us', exact: true }).click();
  await expect(page).toHaveURL(urlPattern(localePath(ROUTES.contact)));
});

test(...tc('HM128'), async ({ page, request }, testInfo) => {
  const footer = await open(page, testInfo);
  const careers = footer.column('Company').getByText('Careers', { exact: true });
  await expect(careers).toBeVisible();
  const href = await careers.evaluate((el) => el.closest('a')?.getAttribute('href') ?? null);
  testInfo.annotations.push({ type: 'observed', description: href ? `Careers เป็นลิงก์ไป ${href}` : 'Careers เป็นข้อความ ไม่ใช่ลิงก์' });
  if (href) {
    const res = await request.get(new URL(href, page.url()).toString());
    expect(res.status(), 'Careers ไม่พาไปหน้า 404').not.toBe(404);
  }
});

test(...tc('HM129'), async ({ page }, testInfo) => {
  const footer = await open(page, testInfo);
  expect(await shownTexts(footer.legalList.getByRole('link'))).toEqual([...FOOTER.legalLinks.map((l) => l.label)]);
});

for (const l of FOOTER.legalLinks) {
  test(...tc(l.caseId), async ({ page }, testInfo) => {
    const footer = await open(page, testInfo);
    await footer.legalList.getByRole('link', { name: l.label, exact: true }).click();
    await expect(page).toHaveURL(urlPattern(localePath(l.route)));
  });
}

test(...tc('HM133'), async ({ page }, testInfo) => {
  const footer = await open(page, testInfo);
  await expect(footer.copyright).toHaveText(FOOTER.copyright);
});

test.describe('cookie banner ขึ้นจริง', () => {
  test.use({ cookieConsent: 'none' });
  test(...tc('HM134'), async ({ page }, testInfo) => {
    await gotoRoute(page, testInfo, ROUTES.home, { keepBanner: true });
    const reject = page.getByRole('region', { name: 'We value your privacy' }).getByRole('button', { name: 'Reject all', exact: true });
    await expect(reject, 'cookie banner ขึ้นตอนเข้าครั้งแรก').toBeVisible();
    await reject.click();
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await waitForScrollEnd(page);
    const footer = new Footer(page);
    for (const loc of [...(await footer.legalList.getByRole('link').all()), footer.copyright]) {
      await expect.soft(loc).toBeInViewport();
      expect.soft(await isNotCovered(loc), `ไม่มี element ทับ: ${(await loc.innerText()).trim()}`).toBe(true);
    }
  });
});

test(...tc('HM135'), async ({ page }, testInfo) => {
  const footer = await open(page, testInfo);
  const rootBox = await boxOf(footer.root);
  const center = rootBox.x + rootBox.width / 2;
  for (const [n, loc] of [['โลโก้', footer.logo], ['ชื่อบริษัท', footer.root.getByText(FOOTER.companyEn, { exact: true })]] as const) {
    const b = await boxOf(loc);
    expect.soft(Math.abs(b.x + b.width / 2 - center), `${n} จัดกึ่งกลาง`).toBeLessThanOrEqual(4);
  }
  expect.soft(sameRow(await boxesOf(FOOTER.columns.map((c) => footer.columnHeading(c)))), 'Service / About / Company แถวเดียว').toBe(true);
  const cr = await boxOf(footer.copyright);
  expect.soft(Math.abs(cr.x + cr.width / 2 - center), '© จัดกึ่งกลาง').toBeLessThanOrEqual(4);
});

test(...tc('HM136'), async ({ page }, testInfo) => {
  const footer = await open(page, testInfo);
  const [about, company] = await boxesOf([footer.columnHeading('About'), footer.columnHeading('Company')]);
  expect(sameRow([about, company]), 'About และ Company อยู่แถวเดียวกัน').toBe(true);
  expect(company.x, 'Company อยู่ขวา About').toBeGreaterThan(about.x);
});

test(...tc('HM137'), async ({ page }, testInfo) => {
  skipTabOrderOnWebKit(testInfo);
  const footer = await open(page, testInfo);
  const links = await footer.root.getByRole('link').all();
  const noName: string[] = [];
  for (const l of links) {
    const name = await l.evaluate((e) => (e.getAttribute('aria-label') || (e as HTMLElement).innerText || e.querySelector('img')?.getAttribute('alt') || '').trim());
    if (!name) noName.push(await l.evaluate((e) => e.outerHTML.slice(0, 80)));
  }
  expect.soft(noName, 'ลิงก์ที่ไม่มีชื่อ').toEqual([]);
  await tabUntilFocused(page, links[0], 200);
  const noIndicator: string[] = [];
  for (let i = 0; i < links.length; i++) {
    if (i > 0) await page.keyboard.press('Tab');
    const info = await focusedInfo(page, 'footer');
    if (!info.insideSelector) break;
    if (!(await activeElementFocusIndicator(page)).visible) noIndicator.push(info.name);
  }
  expect.soft(noIndicator, 'ลิงก์ที่ไม่มี focus indicator').toEqual([]);
});
