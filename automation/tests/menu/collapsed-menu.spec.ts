import { test, expect } from '../../fixtures/base';
import { caseMeta } from '../../fixtures/case-test';
import { Header } from '../../pages/components/Header';
import { NAV_LABELS, SOLUTION_MENU } from '../../testdata/menu';
import { ROUTES } from '../../testdata/routes';
import { isActiveStyled } from '../../utils/focus';
import { isFocused } from '../../utils/keyboard';
import { boxOf, boxesOf, sameColumn, sameRow, topToBottom } from '../../utils/layout';
import { gotoRoute, urlPattern } from '../../utils/navigation';
import { scrollLockState, scrollToY, scrollY } from '../../utils/scroll';

/** เมนู Hamburger: Tablet dropdown (MN039–MN049) และ Mobile full-screen (MN050–MN060) */
const P = 'menu';
const tc = caseMeta(P);

/** ไอคอนของปุ่ม Hamburger: ชื่อปุ่มบอกสถานะ (Open menu / Close menu) */
async function expectBurgerOpen(h: Header, open: boolean) {
  await expect(h.burger).toHaveAttribute('aria-expanded', open ? 'true' : 'false');
  await expect(h.burger).toHaveAccessibleName(open ? /close/i : /open/i);
}

test(...tc('MN039'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const menu = await h.openMenu();
  await expectBurgerOpen(h, true);
  const nav = await boxOf(h.banner);
  const mb = await boxOf(menu);
  expect(mb.y, 'แผงเมนูอยู่ใต้ Navbar').toBeGreaterThanOrEqual(nav.y + nav.height - 2);
  // overlay: จุดใต้แผงเมนูต้องเป็นชั้นพื้นหลังมืด ไม่ใช่เนื้อหาหน้าเว็บ
  const vp = page.viewportSize()!;
  const below = mb.y + mb.height + (vp.height - (mb.y + mb.height)) / 2;
  const hit = await page.evaluate(([x, y]) => {
    const el = document.elementFromPoint(x, y) as HTMLElement | null;
    if (!el) return null;
    const s = getComputedStyle(el);
    return { tag: el.tagName, inMain: !!el.closest('main'), bg: s.backgroundColor };
  }, [vp.width / 2, below] as const);
  expect(hit, 'มี element ใต้แผงเมนู').not.toBeNull();
  expect(hit!.inMain, `ใต้แผงเมนูต้องเป็น overlay ไม่ใช่เนื้อหาหน้า (เจอ ${hit!.tag} bg=${hit!.bg})`).toBe(false);
});

test(...tc('MN040'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const menu = await h.openMenu();
  const nav = await boxOf(h.banner);
  const navBottom = nav.y + nav.height;
  // ส่วนหัว: โลโก้, EN | TH, Get in Touch, ปุ่ม X อยู่ในแถบ Navbar
  for (const [name, loc] of [
    ['โลโก้', h.logo],
    ['EN', h.langItem('EN')],
    ['TH', h.langItem('TH')],
    ['Get in Touch', h.getInTouch],
    ['ปุ่ม X', h.burger],
  ] as const) {
    await expect.soft(loc, name).toBeVisible();
    if (await loc.isVisible()) {
      const b = await boxOf(loc);
      expect.soft(b.y + b.height, `${name} อยู่ในแถบหัว (ไม่อยู่ในแผงเมนู)`).toBeLessThanOrEqual(navBottom + 1);
    }
  }
  const items = [h.navLink(NAV_LABELS.home), h.navLink(NAV_LABELS.aboutUs), h.solutionTrigger, h.navLink(NAV_LABELS.contactUs)];
  expect(topToBottom(await boxesOf(items)), `รายการเรียง ${NAV_LABELS.menuItems.join(' → ')}`).toBe(true);
  await expect(menu).toBeVisible();
});

test(...tc('MN041'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await h.openMenu();
  const acc = h.solutionTrigger;
  await expect(acc).toHaveAttribute('aria-expanded', 'false');
  await acc.click();
  await expect(acc).toHaveAttribute('aria-expanded', 'true');
  await expect(await h.controlled(acc)).toBeVisible();
  // chevron ˄: ไอคอนหมุน 180° (CSS rotate หรือ transform)
  const rotated = await acc.locator('svg').first().evaluate((el) => {
    const s = getComputedStyle(el) as CSSStyleDeclaration & { rotate?: string };
    return (s.rotate && s.rotate !== 'none' && parseFloat(s.rotate) % 360 !== 0) || /matrix\(-1/.test(s.transform);
  });
  expect(rotated, 'chevron เปลี่ยนเป็น ˄').toBe(true);
});

test(...tc('MN042'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const sub = await h.openSolutions();
  await h.solutionTrigger.click();
  await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'false');
  await expect(sub).toBeHidden();
});

test(...tc('MN043'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const sub = await h.openSolutions();
  const [pl, sv, md, tc] = await boxesOf(SOLUTION_MENU.map((g) => h.category(sub, g.heading)));
  expect(sameRow([pl, sv]), 'แถวแรก Platform | Service').toBe(true);
  expect(sameRow([md, tc]), 'แถวสอง Media | Tech').toBe(true);
  expect(md.y, 'แถวสองอยู่ใต้แถวแรก').toBeGreaterThan(pl.y);
  expect(sv.x, 'Service อยู่ขวาของ Platform').toBeGreaterThan(pl.x);
  expect(tc.x, 'Tech อยู่ขวาของ Media').toBeGreaterThan(md.x);
});

test(...tc('MN044'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const menu = await h.openMenu();
  const mb = await boxOf(menu);
  const vp = page.viewportSize()!;
  // แตะพื้นที่ overlay ใต้แผงเมนู
  await page.mouse.click(vp.width / 2, Math.min(vp.height - 20, mb.y + mb.height + 100));
  await expectBurgerOpen(h, false);
  await expect(menu).toBeHidden();
});

test(...tc('MN045'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const menu = await h.openMenu();
  await h.closeMenuWithX();
  await expect(menu).toBeHidden();
});

test(...tc('MN046'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const menu = await h.openMenu();
  await page.keyboard.press('Escape');
  await expectBurgerOpen(h, false);
  await expect(menu).toBeHidden();
  expect(await isFocused(h.burger), 'focus กลับที่ปุ่ม Hamburger').toBe(true);
});

for (const id of ['MN047', 'MN054'] as const) {
  test(...tc(id), async ({ page }, testInfo) => {
    await gotoRoute(page, testInfo, ROUTES.home);
    const h = new Header(page);
    const before = await scrollToY(page, 500);
    await h.openMenu();
    const lock = await scrollLockState(page);
    expect(lock.locked, `ขณะเมนูเปิด html/body ต้อง overflow:hidden หรือ position:fixed (html=${lock.html}, body=${lock.body}, position=${lock.bodyPosition})`).toBe(true);
    await h.closeMenuWithX();
    expect((await scrollLockState(page)).locked, 'หลังปิดเมนูปลดล็อก').toBe(false);
    expect(Math.abs((await scrollY(page)) - before), 'scroll กลับตำแหน่งเดิม').toBeLessThanOrEqual(2);
  });
}

test(...tc('MN048'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await h.openSolutions();
  await h.closeMenuWithX();
  await h.openMenu();
  await expect(h.solutionTrigger, 'เปิดเมนูใหม่แล้ว accordion หุบ').toHaveAttribute('aria-expanded', 'false');
});

test(...tc('MN050'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const menu = await h.openMenu();
  await expectBurgerOpen(h, true);
  const vp = page.viewportSize()!;
  const mb = await boxOf(menu);
  const nav = await boxOf(h.banner);
  // เต็มจอ = กว้างเท่า viewport และคลุมตั้งแต่ใต้ Navbar ถึงขอบล่างจอ
  expect(Math.abs(mb.width - vp.width), `กว้าง ${mb.width} / viewport ${vp.width}`).toBeLessThanOrEqual(1);
  expect(Math.abs(mb.y - (nav.y + nav.height)), 'เริ่มใต้ Navbar').toBeLessThanOrEqual(2);
  expect(Math.abs(mb.y + mb.height - vp.height), `ขอบล่าง ${mb.y + mb.height} / viewport ${vp.height}`).toBeLessThanOrEqual(2);
});

test(...tc('MN051'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const menu = await h.openMenu();
  const items = [h.navLink(NAV_LABELS.home), h.navLink(NAV_LABELS.aboutUs), h.solutionTrigger, h.navLink(NAV_LABELS.contactUs)];
  const boxes = await boxesOf(items);
  expect(topToBottom(boxes), `เรียง ${NAV_LABELS.menuItems.join(' → ')}`).toBe(true);
  const lastItem = boxes[3].y + boxes[3].height;
  const lang = await boxOf(h.langNav);
  const git = await boxOf(menu.getByRole('button', { name: NAV_LABELS.getInTouch, exact: true }));
  expect(lang.y, 'EN | TH อยู่ใต้รายการ').toBeGreaterThanOrEqual(lastItem);
  expect(git.y, 'Get in Touch อยู่ใต้รายการ').toBeGreaterThanOrEqual(lastItem);
});

test(...tc('MN052'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await h.openMenu();
  await h.solutionTrigger.click();
  await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'true');
  await h.solutionTrigger.click();
  await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'false');
});

test(...tc('MN053'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const sub = await h.openSolutions();
  const boxes = await boxesOf(SOLUTION_MENU.map((g) => h.category(sub, g.heading)));
  expect(topToBottom(boxes), 'Platform → Service → Media → Tech บนลงล่าง').toBe(true);
  expect(sameColumn(boxes), '1 คอลัมน์ (x เท่ากัน)').toBe(true);
});

test(...tc('MN055'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const before = await scrollToY(page, 500);
  await h.openMenu();
  await h.closeMenuWithX();
  expect(Math.abs((await scrollY(page)) - before), 'scrollY กลับตำแหน่งเดิม').toBeLessThanOrEqual(2);
  expect((await scrollLockState(page)).locked, 'scroll ได้ตามปกติ').toBe(false);
  const after = await scrollToY(page, before + 300);
  expect(after, 'เลื่อนหน้าต่อได้').toBeGreaterThan(before);
});

test(...tc('MN056'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const menu = await h.openMenu();
  await h.solutionTrigger.click();
  await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'true');
  const scrollable = await menu.evaluate((el) => el.scrollHeight > el.clientHeight);
  expect(scrollable, 'เมนูมีเนื้อหายาวกว่าจอ').toBe(true);
  await menu.evaluate((el) => el.scrollTo({ top: el.scrollHeight, behavior: 'instant' as ScrollBehavior }));
  expect(await menu.evaluate((el) => el.scrollTop), 'เมนู scroll ภายในได้').toBeGreaterThan(0);
  await expect(menu.getByRole('link', { name: 'Explore Tech', exact: true })).toBeInViewport();
  await expect(menu.getByRole('button', { name: NAV_LABELS.getInTouch, exact: true })).toBeInViewport();
});

test(...tc('MN057'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const menu = await h.openMenu();
  await h.closeMenuWithX();
  await expectBurgerOpen(h, false);
  await expect(menu).toBeHidden();
});

test(...tc('MN058'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const menu = await h.openMenu();
  await menu.getByRole('button', { name: NAV_LABELS.getInTouch, exact: true }).or(h.getInTouch).first().click();
  await expect(page.getByRole('dialog', { name: NAV_LABELS.getInTouch })).toBeVisible();
  await expect(h.burger, 'เมนูปิด').toHaveAttribute('aria-expanded', 'false');
});

test(...tc('MN059'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await h.openMenu();
  await expect(h.langItem('EN')).toBeVisible();
  await expect(h.langItem('TH')).toBeVisible();
  expect((await isActiveStyled(h.langItem('EN'))).active, 'EN active').toBe(true);
  await h.langNav.getByRole('link', { name: NAV_LABELS.th, exact: true }).click();
  await expect(page).toHaveURL(urlPattern('/th/'));
});
