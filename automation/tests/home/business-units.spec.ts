import { test, expect } from '../../fixtures/base';
import { caseMeta } from '../../fixtures/case-test';
import { HomePage } from '../../pages/HomePage';
import { HOME } from '../../testdata/home';
import { ROUTES, localePath } from '../../testdata/routes';
import { isUnbuilt, unbuiltReason } from '../../testdata/unbuilt-routes';
import { activeElementFocusIndicator } from '../../utils/focus';
import { skipTabOrderOnWebKit, tabUntilFocused } from '../../utils/keyboard';
import { boxesOf, sameColumn, sameRow, topToBottom } from '../../utils/layout';
import { gotoRoute, normalizePath, skipIfUnbuilt, urlPattern } from '../../utils/navigation';
import { escapeRe, norm, simpleName } from '../../utils/text';

/** BU cards (HM018–HM030) */
const tc = caseMeta('home');

function exploreLink(home: HomePage, i: number) {
  return home.buCards.nth(i).getByRole('link').first();
}

test(...tc('HM018'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  await expect(home.buCards).toHaveCount(4);
  for (const [i, bu] of HOME.businessUnits.entries()) {
    const card = home.buCards.nth(i);
    // ชื่อ BU บนการ์ด: หัวข้อ หรือ alt ของโลโก้ ("EVENTPASS PLATFORM" หรืออย่างน้อยชื่อ BU)
    const heading = norm(await card.getByRole('heading').first().innerText().catch(() => ''));
    const logo = await simpleName(card.getByRole('img').first()).catch(() => '');
    const re = new RegExp(`(eventpass\\s+)?${bu.word}`, 'i');
    expect.soft(re.test(heading) || re.test(logo), `การ์ดที่ ${i + 1} เป็น ${bu.name} (หัวข้อ="${heading}", alt โลโก้="${logo}")`).toBe(true);
    expect.soft(logo, `โลโก้การ์ด ${bu.name} มี alt ตามชื่อ BU`).toMatch(new RegExp(bu.word, 'i'));
  }
});

test(...tc('HM019'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  for (const [i, bu] of HOME.businessUnits.entries()) {
    expect.soft(norm(await home.buCards.nth(i).getByRole('paragraph').first().innerText()), bu.name).toBe(bu.descEn);
  }
});

for (const [i, bu] of HOME.businessUnits.entries()) {
  test(...tc(bu.caseId), async ({ page }, testInfo) => {
    skipIfUnbuilt(testInfo, bu.route);
    await gotoRoute(page, testInfo, ROUTES.home);
    const home = new HomePage(page);
    const link = exploreLink(home, i);
    await expect(link).toHaveText(new RegExp(`^\\s*${HOME.buExploreLabel}`, 'i'), { useInnerText: true });
    await link.click();
    await expect(page).toHaveURL(urlPattern(localePath(bu.route)));
  });
}

test(...tc('HM024'), async ({ page }, testInfo) => {
  skipTabOrderOnWebKit(testInfo);
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  for (const [i, bu] of HOME.businessUnits.entries()) {
    const link = exploreLink(home, i);
    await expect.soft(link, `accessible name ของ EXPLORE การ์ด ${bu.word}`).toHaveAccessibleName(new RegExp(bu.word, 'i'));
    await tabUntilFocused(page, link, 80);
    expect.soft((await activeElementFocusIndicator(page)).visible, `focus visible: EXPLORE ${bu.word}`).toBe(true);
  }
});

test(...tc('HM025'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home, { lang: 'th' });
  const home = new HomePage(page);
  for (const [i, bu] of HOME.businessUnits.entries()) {
    const card = home.buCards.nth(i);
    expect.soft(norm(await card.getByRole('paragraph').first().innerText()), `คำอธิบาย TH การ์ด ${bu.word}`).toBe(HOME.buTh.desc);
    await expect.soft(card.getByRole('link').first(), `ปุ่ม TH การ์ด ${bu.word}`).toHaveText(new RegExp(`^\\s*${HOME.buTh.button}`), { useInnerText: true });
  }
});

test(...tc('HM026'), async ({ page }, testInfo) => {
  const built = HOME.businessUnits.filter((b) => !isUnbuilt(b.route));
  for (const b of HOME.businessUnits.filter((x) => isUnbuilt(x.route))) {
    testInfo.annotations.push({ type: 'skipped-route', description: `${b.word}: ${unbuiltReason(b.route)}` });
  }
  testInfo.skip(built.length === 0, 'หน้า solution ทุกหน้ายังไม่พัฒนา');
  for (const bu of built) {
    await gotoRoute(page, testInfo, ROUTES.home, { lang: 'th' });
    const home = new HomePage(page);
    const i = HOME.businessUnits.indexOf(bu);
    const link = exploreLink(home, i);
    expect.soft(normalizePath((await link.getAttribute('href'))!), `href ของ ${bu.word}`).toBe(normalizePath(localePath(bu.route, 'th')));
    await link.click();
    await expect(page).toHaveURL(urlPattern(localePath(bu.route, 'th')));
  }
});

test(...tc('HM027'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  expect(sameRow(await boxesOf(await home.buCards.all())), '4 การ์ดแถวเดียว').toBe(true);
});

test(...tc('HM028'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  const [pl, sv, md, tc_] = await boxesOf(await home.buCards.all());
  const d = [pl, sv, md, tc_].map((b) => `(${Math.round(b.x)},${Math.round(b.y)})`).join(' ');
  expect.soft(sameRow([pl, sv]), `แถวบน Platform | Service ${d}`).toBe(true);
  expect.soft(sameRow([md, tc_]), `แถวล่าง Media | Tech ${d}`).toBe(true);
  expect.soft(md.y, `แถวล่างอยู่ใต้แถวบน ${d}`).toBeGreaterThan(pl.y + 1);
  expect.soft(sv.x, `Service อยู่ขวา Platform ${d}`).toBeGreaterThan(pl.x);
  for (const [i] of HOME.businessUnits.entries()) {
    await expect.soft(exploreLink(home, i), 'ปุ่มเหมือน Desktop').toHaveText(new RegExp(`^\\s*${escapeRe(HOME.buExploreLabel)}`, 'i'), { useInnerText: true });
  }
});

test(...tc('HM029'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const home = new HomePage(page);
  const boxes = await boxesOf(await home.buCards.all());
  expect(topToBottom(boxes), 'ซ้อนบนลงล่าง Platform → Service → Media → Tech').toBe(true);
  expect(sameColumn(boxes), '1 คอลัมน์').toBe(true);
});
