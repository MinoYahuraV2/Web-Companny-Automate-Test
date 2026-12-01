import { test, expect } from '../../fixtures/base';
import { caseMeta } from '../../fixtures/case-test';
import { Header } from '../../pages/components/Header';
import { MEGA_PANEL, MOUSE_LEAVE_CLOSE_MS, SOLUTION_MENU, TECH_COLUMNS } from '../../testdata/menu';
import { ROUTES, localePath } from '../../testdata/routes';
import { isFocused } from '../../utils/keyboard';
import { boxOf, boxesOf, sameColumn, sameRow } from '../../utils/layout';
import { gotoRoute, urlPattern } from '../../utils/navigation';

/** Desktop Mega menu (MN019–MN035) + หัวข้อ/ลิงก์ที่ใช้ร่วมทุกขนาดจอ (MN028–MN032) */
const P = 'menu';
const tc = caseMeta(P);

test(...tc('MN019'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await h.solutionTrigger.hover();
  await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'true');
  await expect(await h.megaPanel()).toBeVisible();
});

test(...tc('MN020'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await h.solutionTrigger.click();
  await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'true');
  await expect(await h.megaPanel()).toBeVisible();
});

test(...tc('MN021'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await h.solutionTrigger.click();
  await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'true');
  // คลิกซ้ำด้วยเมาส์ตามที่ผู้ใช้ทำจริง (เมาส์ยังอยู่บนปุ่ม)
  await h.solutionTrigger.click();
  await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'false');
});

test(...tc('MN022'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await h.solutionTrigger.hover();
  await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'true');
  const panel = await h.megaPanel();
  const pb = await boxOf(panel);
  // เลื่อนเมาส์ลงไปใต้ panel (นอก trigger และ panel)
  await page.mouse.move(pb.x + pb.width / 2, pb.y + pb.height + 150);
  expect(await h.solutionTrigger.getAttribute('aria-expanded'), 'ยังเปิดอยู่ทันทีหลังเมาส์ออก').toBe('true');
  await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'false', { timeout: MOUSE_LEAVE_CLOSE_MS });
});

test(...tc('MN023'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await h.solutionTrigger.hover();
  const panel = await h.megaPanel();
  await expect(panel).toBeVisible();
  const target = await boxOf(h.submenuLink(panel, SOLUTION_MENU[0].items[0].label));
  await page.mouse.move(target.x + 5, target.y + target.height / 2, { steps: 15 });
  await page.waitForTimeout(MOUSE_LEAVE_CLOSE_MS);
  await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'true');
  await expect(panel).toBeVisible();
});

test(...tc('MN024'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await h.solutionTrigger.click();
  await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'false');
  expect(await isFocused(h.solutionTrigger), 'focus กลับไปที่ปุ่ม "Solution for Event"').toBe(true);
});

test(...tc('MN025'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await h.solutionTrigger.click();
  const panel = await h.megaPanel();
  const pb = await boxOf(panel);
  await page.mouse.click(pb.x + pb.width / 2, pb.y + pb.height + 120);
  await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'false');
});

test(...tc('MN026'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const item = SOLUTION_MENU[1].items[0]; // Service: Business Matching Solution (หน้าพัฒนาแล้ว)
  const panel = await h.openSolutions();
  await h.submenuLink(panel, item.label).click();
  await expect(page).toHaveURL(urlPattern(localePath(item.href)));
  await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'false');
});

test(...tc('MN027'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const panel = await h.openSolutions();
  const headings = SOLUTION_MENU.map((g) => h.categoryHeading(panel, g.heading));
  for (const [i, hd] of headings.entries()) await expect(hd, SOLUTION_MENU[i].heading).toBeVisible();
  const boxes = await boxesOf(headings);
  expect(boxes.every((b, i) => i === 0 || b.x > boxes[i - 1].x), 'เรียง Platform → Service → Media → Tech').toBe(true);
});

test(...tc('MN028'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const container = await h.openSolutions();
  for (const g of SOLUTION_MENU) {
    const hd = h.categoryHeading(container, g.heading);
    await expect(hd).toBeVisible();
    const info = await hd.evaluate((el) => ({ inLink: !!el.closest('a'), href: el.getAttribute('href'), role: el.getAttribute('role') }));
    expect.soft(info.inLink || info.href !== null || info.role === 'link', `"${g.heading}" ไม่ใช่ลิงก์`).toBe(false);
  }
  const before = page.url();
  await h.categoryHeading(container, SOLUTION_MENU[0].heading).click();
  await expect(page, 'กดหัวข้อหมวดแล้วไม่นำทาง').toHaveURL(before);
});

test(...tc('MN029'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const container = await h.openSolutions();
  let total = 0;
  for (const g of SOLUTION_MENU) {
    const links = h.category(container, g.heading).getByRole('link');
    await expect.soft(links, `${g.heading}: ${g.items.length} รายการ + Explore 1`).toHaveCount(g.items.length + 1);
    total += await links.count();
  }
  expect(total, 'รวม 21 ลิงก์').toBe(21);
});

test(...tc('MN030'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const container = await h.openSolutions();
  for (const g of SOLUTION_MENU) {
    const names = await h.category(container, g.heading).getByRole('list').getByRole('link').allInnerTexts();
    expect.soft(names.map((n) => n.trim()), g.heading).toEqual(g.items.map((i) => i.label));
  }
});

test(...tc('MN031'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const container = await h.openSolutions();
  const link = h.category(container, 'Service for Event').getByRole('link', { name: /Register and Ticketing Solution/ });
  await expect(link).toHaveCount(1);
  expect((await link.innerText()).trim()).toBe('Register and Ticketing Solution');
});

test(...tc('MN032'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const container = await h.openSolutions();
  for (const g of SOLUTION_MENU) {
    const group = h.category(container, g.heading);
    const explore = group.getByRole('link', { name: g.explore.label, exact: true });
    await expect.soft(explore, `ปุ่ม "${g.explore.label}"`).toBeVisible();
    // ลูกศร → ในดีไซน์เป็นไอคอน
    await expect.soft(explore.locator('svg'), `ไอคอนลูกศรของ "${g.explore.label}"`).toHaveCount(1);
    // อยู่ท้ายหมวด: เป็นลิงก์สุดท้ายของหมวด
    const last = (await group.getByRole('link').last().innerText()).trim();
    expect.soft(last, `"${g.explore.label}" อยู่ท้ายหมวด`).toBe(g.explore.label);
  }
});

test(...tc('MN033'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const panel = await h.openSolutions();
  const explores = SOLUTION_MENU.map((g) => h.category(panel, g.heading).getByRole('link', { name: g.explore.label, exact: true }));
  const boxes = await boxesOf(explores);
  expect(sameRow(boxes, 1), `y ของปุ่ม Explore: ${boxes.map((b) => b.y.toFixed(1)).join(', ')}`).toBe(true);
  for (const [i, g] of SOLUTION_MENU.entries()) {
    const items = await boxesOf(g.items.map((it) => h.submenuLink(panel, it.label)));
    const lowest = Math.max(...items.map((b) => b.y + b.height));
    expect.soft(boxes[i].y, `${g.explore.label} อยู่ล่างสุดของคอลัมน์`).toBeGreaterThanOrEqual(lowest);
  }
});

test(...tc('MN034'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const panel = await h.openSolutions();
  const pb = await boxOf(panel);
  expect(Math.abs(pb.width - MEGA_PANEL.width), `panel กว้าง ${pb.width}px`).toBeLessThanOrEqual(1);
  const radius = await panel.evaluate((el) => {
    const nodes = [el, ...Array.from(el.children)] as HTMLElement[];
    return Math.max(...nodes.map((n) => parseFloat(getComputedStyle(n).borderTopLeftRadius) || 0));
  });
  expect(radius, 'มุมโค้ง').toBe(MEGA_PANEL.radius);
  const nav = await boxOf(h.banner);
  expect(pb.y, 'panel อยู่ใต้ Navbar').toBeGreaterThanOrEqual(nav.y + nav.height - 1);
});

test(...tc('MN035'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  const panel = await h.openSolutions();
  const left = await boxesOf(TECH_COLUMNS.left.map((l) => h.submenuLink(panel, l)));
  const right = await boxesOf(TECH_COLUMNS.right.map((l) => h.submenuLink(panel, l)));
  const describe = (labels: string[], boxes: { x: number; y: number }[]) =>
    labels.map((l, i) => `${l}(x=${Math.round(boxes[i].x)},y=${Math.round(boxes[i].y)})`).join(', ');
  const detail = `ซ้าย: ${describe(TECH_COLUMNS.left, left)} | ขวา: ${describe(TECH_COLUMNS.right, right)}`;
  expect(sameColumn(left), `คอลัมน์ซ้าย x เท่ากัน — ${detail}`).toBe(true);
  expect(sameColumn(right), `คอลัมน์ขวา x เท่ากัน — ${detail}`).toBe(true);
  expect(right[0].x, 'คอลัมน์ขวาอยู่ขวาของคอลัมน์ซ้าย').toBeGreaterThan(left[0].x);
});
