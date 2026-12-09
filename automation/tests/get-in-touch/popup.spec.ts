import { test, expect } from '../../fixtures/base';
import { caseMeta, declareNonAutomated } from '../../fixtures/case-test';
import { GetInTouchDialog } from '../../pages/components/GetInTouchDialog';
import { CONTACT_FORM } from '../../testdata/contact-form';
import { ROUTES } from '../../testdata/routes';
import { activeElementFocusIndicator } from '../../utils/focus';
import { boxOf, boxesOf, sameColumn, sameRow, topToBottom } from '../../utils/layout';
import { gotoRoute } from '../../utils/navigation';
import { scrollLockState, scrollToY, scrollY } from '../../utils/scroll';
import { norm } from '../../utils/text';
import type { Page, TestInfo } from '@playwright/test';

/** popup Get in Touch: เปิด/ปิด, layout, focus (GT001–GT019, GT073–GT077) */
const tc = caseMeta('get-in-touch');
const INTRO =
  'We bring together creativity, technology, media, and innovation to create meaningful experiences, connect people, and empower businesses through a complete ecosystem of solutions.';

async function openOnHome(page: Page, testInfo: TestInfo) {
  await gotoRoute(page, testInfo, ROUTES.home);
  const dlg = new GetInTouchDialog(page);
  const opener = await dlg.openFromNavbar();
  return { dlg, opener };
}

async function expectDefaultForm(dlg: GetInTouchDialog) {
  const f = dlg.form;
  for (const field of [f.name, f.email, f.phone, f.message]) await expect.soft(field).toHaveValue('');
  await expect.soft(f.interest).toHaveText(CONTACT_FORM.placeholders.interest);
}

test(...tc('GT001'), async ({ page }, testInfo) => {
  // Q-090: ปุ่มบน Navbar แสดงเฉพาะหน้า Home (หน้า EVP ตรวจใน GT035)
  await gotoRoute(page, testInfo, ROUTES.home);
  const dlg = new GetInTouchDialog(page);
  if (!(await dlg.header.isCollapsed())) {
    const btn = await boxOf(dlg.header.getInTouch);
    const bar = await boxOf(dlg.header.banner);
    expect.soft(btn.x + btn.width / 2, 'ปุ่มอยู่ฝั่งขวาของ Navbar').toBeGreaterThan(bar.x + bar.width / 2);
    expect.soft(btn.y + btn.height, 'ปุ่มอยู่ในแถบ Navbar').toBeLessThanOrEqual(bar.y + bar.height + 1);
  }
  await dlg.openFromNavbar();
  await expect(dlg.root).toBeVisible();
  expect(await dlg.isModal(), 'dialog แบบ modal (aria-modal="true" หรือ native showModal)').toBe(true);
  await expect(dlg.heading).toHaveText('Get in Touch');
  await expectDefaultForm(dlg);
});

test(...tc('GT002'), async ({ page }, testInfo) => {
  const { dlg } = await openOnHome(page, testInfo);
  const box = await boxOf(dlg.root);
  const vh = page.viewportSize()!.height;
  expect.soft(Math.abs(box.y + box.height - vh), `bottom sheet ชิดขอบล่างจอ (ล่าง ${Math.round(box.y + box.height)} / ${vh})`).toBeLessThanOrEqual(2);
  await expectDefaultForm(dlg);
});

test(...tc('GT003'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const before = page.url();
  // CTA ในส่วนของหน้า Home ที่เปิด popup (ปุ่ม aria-haspopup="dialog" ใน main)
  const cta = page.locator('main').getByRole('button').and(page.locator('[aria-haspopup="dialog"]')).first();
  await expect(cta, 'มี CTA เปิด Get in Touch ใน section ของหน้า').toBeVisible();
  testInfo.annotations.push({ type: 'observed', description: `CTA ที่ใช้: "${norm(await cta.innerText())}"` });
  await cta.click();
  await expect(new GetInTouchDialog(page).root).toBeVisible();
  await expect(page).toHaveURL(before);
});

test(...tc('GT004'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  // ปุ่ม Get in Touch ท้ายหน้า: ปุ่มเปิด dialog ที่อยู่หลัง section สุดท้ายของ main หรือใน footer
  const candidates = page.locator('main section:last-of-type, footer').getByRole('button', { name: /get in touch/i });
  const count = await candidates.count();
  testInfo.annotations.push({ type: 'observed', description: `พบปุ่ม Get in Touch ท้ายหน้า ${count} ปุ่ม` });
  expect(count, 'มีปุ่ม Get in Touch ท้ายหน้า (section สุดท้าย หรือ footer)').toBeGreaterThan(0);
  await candidates.first().click();
  await expect(new GetInTouchDialog(page).root).toBeVisible();
});

test(...tc('GT005'), async ({ page }, testInfo) => {
  const { dlg } = await openOnHome(page, testInfo);
  const box = await boxOf(dlg.root);
  const vp = page.viewportSize()!;
  expect.soft(Math.abs(box.x + box.width / 2 - vp.width / 2), 'อยู่กึ่งกลางแนวนอน').toBeLessThanOrEqual(4);
  expect.soft(await dlg.isModal(), 'modal').toBe(true);
  const backdrop = await dlg.root.evaluate((d) => getComputedStyle(d, '::backdrop').backgroundColor);
  expect.soft(backdrop, `overlay มืดคลุมพื้นหลัง (::backdrop = ${backdrop})`).toMatch(/rgba\(\s*0,\s*0,\s*0,\s*0?\.\d+\)|rgb\(\s*\d{1,2},\s*\d{1,2},\s*\d{1,2}\)/);
  const form = await boxOf(dlg.form.form);
  const intro = await boxOf(dlg.intro);
  expect.soft(intro.x, 'ข้อความอยู่คอลัมน์ขวา ฟอร์มซ้าย').toBeGreaterThan(form.x + form.width / 2);
  // แถว Phone ใช้กล่อง country code เป็นขอบซ้าย (ช่องเบอร์อยู่ถัดไปในแถวเดียวกัน)
  const f = dlg.form;
  expect.soft(sameColumn(await boxesOf([f.name, f.email, f.countryCode, f.interest, f.message])), 'ฟิลด์เรียงแนวตั้ง 1 คอลัมน์').toBe(true);
});

test(...tc('GT006'), async ({ page }, testInfo) => {
  const { dlg } = await openOnHome(page, testInfo);
  const box = await boxOf(dlg.root);
  const vp = page.viewportSize()!;
  expect.soft(Math.abs(box.x + box.width / 2 - vp.width / 2), 'modal กลางจอ').toBeLessThanOrEqual(4);
  const heading = await boxOf(dlg.heading);
  const intro = await boxOf(dlg.intro);
  expect.soft(intro.y, 'ข้อความแนะนำอยู่ใต้หัวเรื่อง').toBeGreaterThanOrEqual(heading.y + heading.height - 1);
  await expect.soft(dlg.intro.getByRole('img'), 'ไม่มีภาพ').toHaveCount(0);
  const [n, e, ph, it, msg] = await boxesOf(dlg.form.fields());
  expect.soft(sameRow([n, e]) && e.x > n.x, 'Name | Company Email').toBe(true);
  expect.soft(sameRow([ph, it]) && it.x > ph.x, 'Phone | Your Interest').toBe(true);
  const fb = await boxOf(dlg.form.form);
  expect.soft(msg.width, 'Your Message เต็มความกว้าง').toBeGreaterThanOrEqual(fb.width - 4);
  expect.soft((await boxOf(dlg.form.submit)).width, 'ปุ่มเต็มความกว้าง').toBeGreaterThanOrEqual(fb.width - 4);
});

test(...tc('GT007'), async ({ page }, testInfo) => {
  const { dlg } = await openOnHome(page, testInfo);
  const box = await boxOf(dlg.root);
  const vh = page.viewportSize()!.height;
  expect.soft(Math.abs(box.y + box.height - vh), `ชิดขอบล่างจอ (ล่าง ${Math.round(box.y + box.height)} / ${vh})`).toBeLessThanOrEqual(2);
  const boxes = await boxesOf(dlg.form.fields());
  expect.soft(topToBottom(boxes), 'ฟิลด์ 1 คอลัมน์ บนลงล่าง').toBe(true);
});

test(...tc('GT008'), async ({ page }, testInfo) => {
  const { dlg } = await openOnHome(page, testInfo);
  expect.soft(norm(await dlg.intro.innerText())).toContain(INTRO);
  await expect.soft(dlg.intro.getByRole('img').or(dlg.intro.locator('img, [role="img"]')).first(), 'มีภาพประกอบ').toBeVisible();
});

test(...tc('GT009'), async ({ page }, testInfo) => {
  const { dlg } = await openOnHome(page, testInfo);
  expect.soft(norm(await dlg.intro.innerText())).toContain(INTRO);
  const heading = await boxOf(dlg.heading);
  expect.soft((await boxOf(dlg.intro)).y, 'อยู่ใต้หัวเรื่อง').toBeGreaterThanOrEqual(heading.y + heading.height - 1);
  await expect.soft(dlg.intro.locator('img, [role="img"]').filter({ visible: true }), 'ไม่แสดงภาพ').toHaveCount(0);
});

test(...tc('GT010'), async ({ page }, testInfo) => {
  const { dlg } = await openOnHome(page, testInfo);
  await dlg.close.click();
  await expect(dlg.root).toBeHidden();
  await expect(page.locator('main')).toBeVisible();
});

test(...tc('GT011'), async ({ page }, testInfo) => {
  const { dlg } = await openOnHome(page, testInfo);
  await page.keyboard.press('Escape');
  await expect(dlg.root).toBeHidden();
});

test(...tc('GT012'), async ({ page }, testInfo) => {
  const { dlg } = await openOnHome(page, testInfo);
  const box = await boxOf(dlg.root);
  // คลิกภายในกรอบ (ที่หัวเรื่อง) ไม่ปิด
  await dlg.heading.click();
  await expect(dlg.root, 'คลิกภายในกรอบไม่ปิด').toBeVisible();
  const vp = page.viewportSize()!;
  const outside = box.y > 20 ? { x: vp.width / 2, y: box.y / 2 } : { x: box.x > 20 ? box.x / 2 : vp.width / 2, y: box.y + box.height + 5 };
  expect(outside.y < box.y || outside.x < box.x || outside.y > box.y + box.height, 'มีพื้นที่ overlay นอกกรอบ').toBe(true);
  await page.mouse.click(outside.x, outside.y);
  await expect(dlg.root, 'คลิก overlay แล้วปิด').toBeHidden();
});

test(...tc('GT013'), async ({ page }, testInfo) => {
  const { dlg } = await openOnHome(page, testInfo);
  expect(await dlg.close.evaluate((e) => e.tagName)).toBe('BUTTON');
  await expect(dlg.close).toHaveAttribute('aria-label', /\S/);
});

test(...tc('GT014'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const before = await scrollToY(page, 600);
  const dlg = new GetInTouchDialog(page);
  await dlg.openFromNavbar();
  const lock = await scrollLockState(page);
  expect(lock.locked, `ขณะเปิด html/body overflow:hidden หรือ position:fixed (html=${lock.html} body=${lock.body})`).toBe(true);
  await dlg.close.click();
  await expect(dlg.root).toBeHidden();
  expect((await scrollLockState(page)).locked, 'ปลดล็อกหลังปิด').toBe(false);
  expect(Math.abs((await scrollY(page)) - before), 'scroll กลับตำแหน่งเดิม').toBeLessThanOrEqual(2);
  expect(await scrollToY(page, before + 300), 'เลื่อนหน้าได้').toBeGreaterThan(before);
});

test(...tc('GT015'), async ({ page }, testInfo) => {
  const { dlg } = await openOnHome(page, testInfo);
  await dlg.form.name.fill(CONTACT_FORM.valid.name);
  await dlg.form.email.fill(CONTACT_FORM.valid.email);
  await dlg.form.message.fill(CONTACT_FORM.valid.message);
  await dlg.close.click();
  await expect(dlg.root).toBeHidden();
  await dlg.openFromNavbar();
  await expect.soft(dlg.form.name).toHaveValue(CONTACT_FORM.valid.name);
  await expect.soft(dlg.form.email).toHaveValue(CONTACT_FORM.valid.email);
  await expect.soft(dlg.form.message).toHaveValue(CONTACT_FORM.valid.message);
});

test(...tc('GT016'), async ({ page }, testInfo) => {
  const { dlg } = await openOnHome(page, testInfo);
  expect(await dlg.root.evaluate((d) => d.contains(document.activeElement)), 'focus อยู่ใน popup').toBe(true);
});

test(...tc('GT017'), async ({ page }, testInfo) => {
  const { dlg } = await openOnHome(page, testInfo);
  const outside: string[] = [];
  for (const key of [...Array(15).fill('Tab'), ...Array(15).fill('Shift+Tab')]) {
    await page.keyboard.press(key);
    // focus ออกไปที่ <body> / แถบของเบราว์เซอร์ ไม่นับว่าหลุดไปหน้าด้านหลัง
    const where = await dlg.root.evaluate((d) => (d.contains(document.activeElement) ? 'in' : document.activeElement === document.body || !document.activeElement ? 'body' : 'out'));
    if (where === 'out') outside.push(await page.evaluate(() => (document.activeElement as HTMLElement)?.innerText?.trim().slice(0, 30) || document.activeElement?.tagName || ''));
  }
  expect(outside, 'focus ที่หลุดออกนอก popup').toEqual([]);
});

test(...tc('GT018'), async ({ page }, testInfo) => {
  const dlg = new GetInTouchDialog(page);
  await gotoRoute(page, testInfo, ROUTES.home);
  const results: string[] = [];
  for (const how of ['✕', 'Esc', 'overlay'] as const) {
    await dlg.openFromNavbar();
    const openerName = 'Get in Touch';
    if (how === '✕') await dlg.close.click();
    else if (how === 'Esc') await page.keyboard.press('Escape');
    else {
      const box = await boxOf(dlg.root);
      await page.mouse.click(page.viewportSize()!.width / 2, box.y > 20 ? box.y / 2 : box.y + box.height + 5);
    }
    await expect(dlg.root).toBeHidden();
    const focused = await page.evaluate(() => (document.activeElement as HTMLElement)?.innerText?.trim() || document.activeElement?.getAttribute('aria-label') || document.activeElement?.tagName || '');
    if (focused !== openerName) results.push(`ปิดด้วย ${how}: focus ไปที่ "${focused.slice(0, 40)}"`);
  }
  expect(results, 'focus กลับไปที่ปุ่ม "Get in Touch" ที่ใช้เปิด').toEqual([]);
});

test(...tc('GT019'), async ({ page }, testInfo) => {
  const { dlg } = await openOnHome(page, testInfo);
  // ไปที่ปุ่ม ✕ ด้วยคีย์บอร์ด (Shift+Tab จากช่องแรก) เพื่อให้ :focus-visible ทำงานเหมือนผู้ใช้จริง
  await dlg.form.name.focus();
  await page.keyboard.press('Shift+Tab');
  await expect(dlg.close).toBeFocused();
  const got = ['close'];
  for (let i = 0; i < 7; i++) {
    await page.keyboard.press('Tab');
    got.push(await page.evaluate(() => {
      const el = document.activeElement as HTMLElement;
      return el.getAttribute('name') || (el.getAttribute('role') === 'combobox' ? 'interest' : '') || (el.getAttribute('type') === 'submit' ? 'submit' : el.getAttribute('aria-label') || el.tagName);
    }));
  }
  expect(got).toEqual(['close', 'name', 'email', 'countryCode', 'phone', 'interest', 'message', 'submit']);
});

test(...tc('GT073'), async ({ page }, testInfo) => {
  const { dlg } = await openOnHome(page, testInfo);
  await dlg.form.name.fill('N'.repeat(100));
  await dlg.form.message.fill('M'.repeat(1000));
  const d = await boxOf(dlg.root);
  // popup เลื่อนภายในได้ จึงตรวจการล้นแนวนอน (ช่องที่ยังไม่ถูกเลื่อนมาอาจอยู่นอกกรอบที่มองเห็นในแนวตั้ง)
  for (const [n, f] of [['Name', dlg.form.name], ['Your Message', dlg.form.message]] as const) {
    await f.scrollIntoViewIfNeeded();
    const b = await boxOf(f);
    expect.soft(b.x >= d.x - 2 && b.x + b.width <= d.x + d.width + 2, `${n} ไม่ล้นออกนอก popup (แนวนอน)`).toBe(true);
  }
  await dlg.form.submit.scrollIntoViewIfNeeded();
  await expect(dlg.form.submit, 'ปุ่มส่งเข้าถึงได้').toBeInViewport();
});

test(...tc('GT074'), async ({ page }, testInfo) => {
  const { dlg } = await openOnHome(page, testInfo);
  await dlg.form.submit.click(); // สถานะ error ทุกช่อง
  const scroller = await dlg.root.evaluate((d) => {
    const all = [d, ...Array.from(d.querySelectorAll('*'))] as HTMLElement[];
    const s = all.find((e) => e.scrollHeight > e.clientHeight + 1 && /(auto|scroll)/.test(getComputedStyle(e).overflowY));
    return s ? { sh: s.scrollHeight, ch: s.clientHeight } : null;
  });
  expect.soft(scroller, 'bottom sheet มีส่วนที่เลื่อนภายในได้').not.toBeNull();
  await dlg.form.submit.scrollIntoViewIfNeeded();
  await expect(dlg.form.submit, 'เลื่อนถึงปุ่ม SEND MESSAGE').toBeInViewport();
});

test(...tc('GT075'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.aboutUs);
  await page.goto('/en/');
  const dlg = new GetInTouchDialog(page);
  await dlg.openFromNavbar();
  await page.goBack();
  await page.waitForLoadState();
  const stillOpen = await dlg.root.isVisible().catch(() => false);
  testInfo.annotations.push({ type: 'observed', description: `หลัง back: url=${page.url()} popup ยังเปิด=${stillOpen}` });
  expect(stillOpen, 'popup ไม่ค้าง').toBe(false);
  expect((await scrollLockState(page)).locked, 'ไม่ค้าง scroll lock').toBe(false);
});

test(...tc('GT076'), async ({ page }, testInfo) => {
  // Expected: "ถ้ามี URL/hash ของ popup" — ตรวจว่าปุ่มเปิด popup ไม่เปลี่ยน URL/hash; ถ้าไม่มี deep link ให้ SKIP
  const { dlg } = await openOnHome(page, testInfo);
  const url = page.url();
  const hasDeepLink = /#|\?/.test(new URL(url).hash + new URL(url).search) && /touch|contact|popup/i.test(url);
  testInfo.annotations.push({ type: 'observed', description: `URL ขณะ popup เปิด: ${url}` });
  testInfo.skip(!hasDeepLink, 'popup ไม่มี URL/hash ของตัวเอง (Q-009) จึงไม่มี deep link ให้ทดสอบ');
  await page.goto(url);
  await expect(dlg.root).toBeVisible();
});

test(...tc('GT077'), async ({ page }, testInfo) => {
  const { dlg } = await openOnHome(page, testInfo);
  await dlg.form.name.focus();
  await page.keyboard.press('Shift+Tab');
  await expect(dlg.close).toBeFocused();
  const missing: string[] = [];
  for (let i = 0; i < 8; i++) {
    if (i > 0) await page.keyboard.press('Tab');
    const name = await page.evaluate(() => (document.activeElement as HTMLElement).getAttribute('name') || (document.activeElement as HTMLElement).getAttribute('aria-label') || (document.activeElement as HTMLElement).innerText.trim());
    if (!(await activeElementFocusIndicator(page)).visible) missing.push(name);
  }
  expect(missing, 'element ที่ไม่มี focus indicator').toEqual([]);
});

declareNonAutomated('get-in-touch');
