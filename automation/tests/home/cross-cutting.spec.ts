import { test, expect } from '../../fixtures/base';
import { caseMeta, declareNonAutomated } from '../../fixtures/case-test';
import { Footer } from '../../pages/components/Footer';
import { Header } from '../../pages/components/Header';
import { ROUTES, localePath } from '../../testdata/routes';
import { isUnbuilt, unbuiltReason } from '../../testdata/unbuilt-routes';
import { horizontalOverflow } from '../../utils/layout';
import { gotoRoute } from '../../utils/navigation';

/** Cross-cutting บนหน้า Home (HM139–HM149) */
const tc = caseMeta('home');

/** หน้าที่ใช้เทียบ title / footer (หน้าที่ยังไม่พัฒนาจะถูกข้ามและบันทึกไว้) */
const OTHER_PAGES = [
  ROUTES.aboutUs,
  ROUTES.contact,
  ROUTES.solutionPlatform,
  ROUTES.solutionService,
  ROUTES.solutionMedia,
  ROUTES.solutionTech,
  ROUTES.cookiesPolicy,
  ROUTES.privacyPolicy,
  ROUTES.termsAndConditions,
];

/** เลื่อนผ่านทุก section ให้ส่วนที่โหลดทีหลังแสดงก่อนตรวจ */
async function scrollThrough(page: import('@playwright/test').Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += Math.round(window.innerHeight * 0.8)) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 80));
    }
  });
}

test(...tc('HM139'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const content = await page.locator('meta[name="viewport"]').getAttribute('content');
  expect(content?.replace(/\s/g, '')).toContain('width=device-width');
  expect(content?.replace(/\s/g, '')).toContain('initial-scale=1');
});

for (const [id, lang] of [
  ['HM140', 'en'],
  ['HM141', 'th'],
] as const) {
  test(...tc(id), async ({ page }, testInfo) => {
    await gotoRoute(page, testInfo, ROUTES.home, { lang });
    await scrollThrough(page);
    const { scrollWidth, clientWidth } = await horizontalOverflow(page);
    expect(scrollWidth, `scrollWidth ${scrollWidth} <= clientWidth ${clientWidth}`).toBeLessThanOrEqual(clientWidth);
  });
}

test(...tc('HM142'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const homeTitle = (await page.title()).trim();
  expect(homeTitle, 'title ไม่ว่าง').not.toBe('');
  const dup: string[] = [];
  for (const route of OTHER_PAGES) {
    if (isUnbuilt(route)) {
      testInfo.annotations.push({ type: 'skipped-route', description: unbuiltReason(route)! });
      continue;
    }
    await page.goto(localePath(route));
    if ((await page.title()).trim() === homeTitle) dup.push(route);
  }
  expect(dup, 'หน้าที่ title ซ้ำกับ Home').toEqual([]);
});

test(...tc('HM143'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  expect.soft(await page.evaluate(() => document.documentElement.lang)).toBe('en');
  await gotoRoute(page, testInfo, ROUTES.home, { lang: 'th' });
  expect.soft(await page.evaluate(() => document.documentElement.lang)).toBe('th');
});

test(...tc('HM144'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  await expect(page.locator('h1')).toHaveCount(1);
});

test(...tc('HM145'), async ({ page, request }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const hrefs = await page.evaluate(() => Array.from(document.querySelectorAll('header a[href], main a[href], footer a[href]')).map((a) => a.getAttribute('href')!));
  const here = new URL(page.url());
  const internal = [...new Set(hrefs.map((h) => new URL(h, here)).filter((u) => u.origin === here.origin).map((u) => u.pathname))];
  const bad: string[] = [];
  for (const path of internal) {
    if (isUnbuilt(path)) {
      testInfo.annotations.push({ type: 'skipped-route', description: unbuiltReason(path)! });
      continue;
    }
    if (/careers/i.test(path)) continue; // Careers (TBD) Q-017
    const res = await request.get(new URL(path, page.url()).toString(), { maxRedirects: 5 });
    if (res.status() >= 400) bad.push(`${path} (${res.status()})`);
  }
  testInfo.annotations.push({ type: 'checked', description: internal.join(', ') });
  expect(bad, 'ลิงก์ภายในที่ตอบ >= 400').toEqual([]);
});

test(...tc('HM146'), async ({ page }, testInfo) => {
  for (const lang of ['en', 'th'] as const) {
    await gotoRoute(page, testInfo, ROUTES.home, { lang });
    await expect.soft(new Header(page).banner, `header (${lang})`).toBeVisible();
    const footer = new Footer(page);
    await footer.root.scrollIntoViewIfNeeded();
    await expect.soft(footer.root, `footer (${lang})`).toBeVisible();
  }
});

test(...tc('HM147'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const homeFooter = await new Footer(page).snapshot();
  const diff: string[] = [];
  for (const route of OTHER_PAGES) {
    if (isUnbuilt(route)) {
      testInfo.annotations.push({ type: 'skipped-route', description: unbuiltReason(route)! });
      continue;
    }
    await page.goto(localePath(route));
    const other = await new Footer(page).snapshot();
    if (JSON.stringify(other) !== JSON.stringify(homeFooter)) {
      const missing = homeFooter.filter((x) => !other.includes(x));
      const extra = other.filter((x) => !homeFooter.includes(x));
      diff.push(`${route}: ขาด [${missing.join(' | ')}] เกิน [${extra.join(' | ')}]`);
    }
  }
  expect(diff, 'footer ที่ต่างจาก Home').toEqual([]);
});

test(...tc('HM148'), async ({ page, consoleErrors }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  await page.waitForLoadState('networkidle');
  expect(consoleErrors.items, `console error ที่ไม่อยู่ใน allowlist (กรองออก ${consoleErrors.allowed.length} รายการ)`).toEqual([]);
});

test(...tc('HM149'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  await scrollThrough(page);
  const missing = await page.locator('img:not([alt])').evaluateAll((els) => els.map((e) => (e as HTMLImageElement).src));
  expect(missing, '<img> ที่ไม่มี alt').toEqual([]);
});

declareNonAutomated('home');
