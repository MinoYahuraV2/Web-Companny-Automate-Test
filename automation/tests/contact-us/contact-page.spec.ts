import { test, expect } from '../../fixtures/base';
import { caseMeta } from '../../fixtures/case-test';
import { Footer } from '../../pages/components/Footer';
import { ContactPage } from '../../pages/ContactPage';
import { CONTACT_PAGE } from '../../testdata/contact-page';
import { ROUTES } from '../../testdata/routes';
import { viewportNameOf } from '../../utils/viewports';
import { boxOf, horizontalOverflow, topToBottom } from '../../utils/layout';
import { gotoRoute } from '../../utils/navigation';
import { norm, simpleName } from '../../utils/text';

/** Contact Us: Intro, Hero, Company info + Map (CT001–CT024) */
const tc = caseMeta('contact-us');

async function open(page: import('@playwright/test').Page, testInfo: import('@playwright/test').TestInfo) {
  const res = await gotoRoute(page, testInfo, ROUTES.contact);
  return { res, cp: new ContactPage(page) };
}

test(...tc('CT001'), async ({ page }, testInfo) => {
  const { res, cp } = await open(page, testInfo);
  expect(res?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(CONTACT_PAGE.h1);
  await expect(cp.formHeading).toBeVisible();
  await expect(cp.form.form).toBeVisible();
});

test(...tc('CT002'), async ({ page }, testInfo) => {
  await open(page, testInfo);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText(CONTACT_PAGE.h1);
});

test(...tc('CT003'), async ({ page }, testInfo) => {
  const { cp } = await open(page, testInfo);
  const p = cp.intro.getByRole('paragraph').first();
  await expect(p).toBeVisible();
  const text = norm(await p.innerText());
  testInfo.annotations.push({ type: 'observed', description: `ข้อความ Intro: ${text}` });
  expect(text, 'ย่อหน้าใต้หัวข้อไม่ว่าง').not.toBe('');
});

test(...tc('CT005'), async ({ page }, testInfo) => {
  const { cp } = await open(page, testInfo);
  const info = await cp.heroImage.evaluate((el) => ({ tag: el.tagName, nw: el instanceof HTMLImageElement ? el.naturalWidth : 0, alt: el.getAttribute('alt') }));
  expect.soft(await simpleName(cp.heroImage), 'มี alt / ชื่อรูป').not.toBe('');
  expect(info.tag, `ภาพ hero ต้องเป็น <img> (เจอ <${info.tag.toLowerCase()}>)`).toBe('IMG');
  expect(info.nw, 'โหลดสำเร็จ (naturalWidth > 0)').toBeGreaterThan(0);
  expect(info.alt ?? '', 'attribute alt ไม่ว่าง').not.toBe('');
});

test(...tc('CT006'), async ({ page }, testInfo) => {
  const { cp } = await open(page, testInfo);
  expect(await cp.heroImage.evaluate((el) => !!el.closest('a')), 'ไม่อยู่ใน <a>').toBe(false);
  const before = page.url();
  await cp.heroImage.click();
  await expect(page).toHaveURL(before);
});

for (const id of ['CT007', 'CT008', 'CT009'] as const) {
  test(...tc(id), async ({ page }, testInfo) => {
    const { cp } = await open(page, testInfo);
    const vp = viewportNameOf(testInfo.project.name);
    const box = await boxOf(cp.heroImage);
    const vw = await page.evaluate(() => document.documentElement.clientWidth);
    const ratio = box.width / box.height;
    const expected = CONTACT_PAGE.heroRatio[vp];
    expect.soft(Math.abs(box.width - vw), `เต็มความกว้าง (${box.width} / ${vw})`).toBeLessThanOrEqual(2);
    expect.soft(Math.abs(ratio - expected) / expected, `สัดส่วน ${ratio.toFixed(2)} ≈ ${expected.toFixed(2)}`).toBeLessThanOrEqual(0.03);
  });
}

test(...tc('CT010'), async ({ page }, testInfo) => {
  const { cp } = await open(page, testInfo);
  await expect(cp.companyHeading).toHaveText(CONTACT_PAGE.companyHeading, { useInnerText: true });
});

test(...tc('CT011'), async ({ page }, testInfo) => {
  const { cp } = await open(page, testInfo);
  await expect(cp.address.getByText(CONTACT_PAGE.company, { exact: true })).toBeVisible();
});

test(...tc('CT012'), async ({ page }, testInfo) => {
  const { cp } = await open(page, testInfo);
  await expect(cp.address.getByText(CONTACT_PAGE.address, { exact: true })).toBeVisible();
});

test(...tc('CT013'), async ({ page }, testInfo) => {
  const { cp } = await open(page, testInfo);
  const footer = new Footer(page);
  for (const text of [CONTACT_PAGE.company, CONTACT_PAGE.address]) {
    const inPage = norm(await cp.address.getByText(text, { exact: true }).innerText().catch(() => ''));
    const inFooter = norm(await footer.root.getByText(text, { exact: true }).innerText().catch(() => ''));
    expect.soft(inPage, `Company info: ${text}`).toBe(text);
    expect.soft(inFooter, `footer: ${text}`).toBe(inPage);
  }
});

test(...tc('CT014'), async ({ page }, testInfo) => {
  const { cp } = await open(page, testInfo);
  const link = cp.main.getByRole('link', { name: CONTACT_PAGE.tel.number, exact: true });
  await expect(link).toHaveAttribute('href', CONTACT_PAGE.tel.href);
  const line = norm(await link.locator('xpath=..').innerText());
  expect(line.replace(/\s/g, ''), `ข้อความ "${CONTACT_PAGE.tel.text}"`).toBe(CONTACT_PAGE.tel.text.replace(/\s/g, ''));
  const weight = await link.evaluate((e) => Number(getComputedStyle(e).fontWeight));
  expect.soft(weight, 'เบอร์ตัวหนา').toBeGreaterThanOrEqual(600);
});

test(...tc('CT015'), async ({ page }, testInfo) => {
  const { cp } = await open(page, testInfo);
  const link = cp.main.getByRole('link', { name: CONTACT_PAGE.email.address, exact: true });
  await expect(link).toHaveAttribute('href', CONTACT_PAGE.email.href);
  expect(norm(await link.locator('xpath=..').innerText())).toBe(CONTACT_PAGE.email.text);
});

test(...tc('CT018'), async ({ page }, testInfo) => {
  const { cp } = await open(page, testInfo);
  await cp.map.scrollIntoViewIfNeeded();
  await expect(cp.map).toBeVisible();
  // ตรวจแค่ attribute ไม่รอให้แผนที่โหลด (ไม่ผูกผลเทสกับ Google)
  await expect(cp.map).toHaveAttribute('src', CONTACT_PAGE.mapDomain);
  await expect(cp.map).toHaveAttribute('title', /\S/);
});

test(...tc('CT019'), async ({ page }, testInfo) => {
  const { cp } = await open(page, testInfo);
  await expect(cp.openInMaps).toBeVisible();
  const href = await cp.openInMaps.getAttribute('href');
  testInfo.annotations.push({ type: 'observed', description: `href: ${href}` });
  expect.soft(href, 'ไปโดเมน google.com/maps').toMatch(CONTACT_PAGE.mapDomain);
  await expect.soft(cp.openInMaps).toHaveAttribute('target', '_blank');
  await expect.soft(cp.openInMaps).toHaveAttribute('rel', /noopener/);
});

test(...tc('CT022'), async ({ page }, testInfo) => {
  const { cp } = await open(page, testInfo);
  const map = await boxOf(cp.map);
  const form = await boxOf(cp.form.form);
  const heading = await boxOf(cp.companyHeading);
  const addr = await boxOf(cp.address);
  expect.soft(form.x, 'ฟอร์มอยู่ขวาของแผนที่').toBeGreaterThanOrEqual(map.x + map.width - 1);
  expect.soft(Math.abs(heading.x - map.x) <= 2 && Math.abs(addr.x - map.x) <= 2, 'หัวข้อ แผนที่ ที่อยู่ อยู่คอลัมน์ซ้าย').toBe(true);
  // เทียบขอบบนของ 2 คอลัมน์: หัวข้อ EVENTPASS GROUP (ซ้าย) กับหัวข้อ Get in Touch ของการ์ดฟอร์ม (ขวา)
  const formTop = await boxOf(cp.formHeading);
  expect.soft(Math.abs(formTop.y - heading.y), `ค่า y ใกล้เคียง (Get in Touch ${Math.round(formTop.y)} / EVENTPASS GROUP ${Math.round(heading.y)})`).toBeLessThanOrEqual(40);
});

test(...tc('CT023'), async ({ page }, testInfo) => {
  const { cp } = await open(page, testInfo);
  const map = await boxOf(cp.map);
  const addr = await boxOf(cp.address);
  const form = await boxOf(cp.form.form);
  const vw = await page.evaluate(() => document.documentElement.clientWidth);
  const d = `แผนที่(${Math.round(map.x)},${Math.round(map.y)}) ที่อยู่(${Math.round(addr.x)},${Math.round(addr.y)})`;
  expect.soft(addr.x, `ที่อยู่อยู่ข้างแผนที่ ${d}`).toBeGreaterThanOrEqual(map.x + map.width - 1);
  expect.soft(addr.y < map.y + map.height && map.y < addr.y + addr.height, `แผนที่กับที่อยู่แถวเดียวกัน ${d}`).toBe(true);
  expect.soft(form.y, 'ฟอร์มอยู่ด้านล่าง').toBeGreaterThanOrEqual(Math.max(map.y + map.height, addr.y + addr.height) - 1);
  expect.soft(form.width, `ฟอร์มเต็มความกว้าง (${Math.round(form.width)} / ${vw})`).toBeGreaterThanOrEqual(vw * 0.8);
});

test(...tc('CT024'), async ({ page }, testInfo) => {
  const { cp } = await open(page, testInfo);
  const boxes = [await boxOf(cp.companyHeading), await boxOf(cp.map), await boxOf(cp.address), await boxOf(cp.form.form)];
  expect.soft(topToBottom(boxes), 'หัวข้อ → แผนที่ → ที่อยู่ → ฟอร์ม').toBe(true);
  const { scrollWidth, clientWidth } = await horizontalOverflow(page);
  expect.soft(scrollWidth, 'ไม่มี horizontal scroll').toBeLessThanOrEqual(clientWidth);
});
