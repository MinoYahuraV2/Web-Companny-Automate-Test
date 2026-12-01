import { test, expect } from '../../fixtures/base';
import { caseMeta, declareNonAutomated } from '../../fixtures/case-test';
import { ContactPage } from '../../pages/ContactPage';
import { CONTACT_FORM } from '../../testdata/contact-form';
import { CONTACT_PAGE } from '../../testdata/contact-page';
import { ROUTES, localePath } from '../../testdata/routes';
import { env } from '../../utils/env';
import { activeElementFocusIndicator } from '../../utils/focus';
import { mockFormSubmit } from '../../utils/form-mock';
import { tabUntilFocused } from '../../utils/keyboard';
import { boxOf, boxesOf, horizontalOverflow, inside, readingOrder, sameColumn, sameRow, topToBottom } from '../../utils/layout';
import { gotoRoute, urlPattern } from '../../utils/navigation';
import { norm } from '../../utils/text';
import type { Page, TestInfo } from '@playwright/test';

/** Contact Us: ฟอร์ม Get in Touch (CT025–CT067) */
const tc = caseMeta('contact-us');

/** ฟอร์มไม่ส่ง request เลย (ยืนยันแล้ว 2026-12-01 โดยไม่ใช้ guard) จึงเป็นบั๊กเดียวกับ HM100/HM101 */
const NO_REQUEST = 'ฟอร์มไม่ส่ง request ใดออกไปเลย (endpoint ยังไม่ต่อ Q-010 — บั๊กเดียวกับ HM100/HM101)';

async function open(page: Page, testInfo: TestInfo) {
  await gotoRoute(page, testInfo, ROUTES.contact);
  const cp = new ContactPage(page);
  await cp.form.form.scrollIntoViewIfNeeded();
  return { cp, form: cp.form };
}

const KEYS = ['name', 'email', 'phone', 'interest', 'message'] as const;

test(...tc('CT025'), async ({ page }, testInfo) => {
  const { cp } = await open(page, testInfo);
  await expect(cp.formHeading).toBeVisible();
  await expect(cp.main.getByText(CONTACT_PAGE.formDescription, { exact: true })).toBeVisible();
});

test(...tc('CT026'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  for (const f of form.fields()) await expect.soft(f).toBeVisible();
  expect.soft(readingOrder(await boxesOf(form.fields())), 'ลำดับฟิลด์').toBe(true);
  await expect.soft(form.submit, 'ปุ่ม SEND MESSAGE').toHaveText(CONTACT_FORM.submit, { useInnerText: true });
});

test(...tc('CT027'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const labels = await form.form.locator('label[for]').evaluateAll((els) => els.map((e) => (e as HTMLElement).innerText.replace(/\s+/g, ' ').trim()));
  for (const [k, req] of [['name', true], ['email', true], ['phone', false], ['interest', true], ['message', false]] as const) {
    expect.soft(labels, `label "${CONTACT_FORM.labels[k]}${req ? ' *' : ''}"`).toContain(`${CONTACT_FORM.labels[k]}${req ? ' *' : ''}`);
  }
  await expect.soft(form.name).toHaveAttribute('placeholder', CONTACT_FORM.placeholders.name);
  await expect.soft(form.email).toHaveAttribute('placeholder', CONTACT_FORM.placeholders.email);
  await expect.soft(form.countryCode).toHaveValue(CONTACT_FORM.defaultCountryCode);
  await expect.soft(form.phone).toHaveAttribute('placeholder', CONTACT_FORM.placeholders.phone);
  await expect.soft(form.interest).toHaveText(CONTACT_FORM.placeholders.interest);
  await expect.soft(form.message).toHaveAttribute('placeholder', CONTACT_FORM.placeholders.message);
});

test(...tc('CT028'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  for (const [k, req] of [['name', true], ['email', true], ['phone', false], ['interest', true], ['message', false]] as const) {
    const field = { name: form.name, email: form.email, phone: form.phone, interest: form.interest, message: form.message }[k];
    const label = norm(await form.form.locator(`label[for="${await field.getAttribute('id')}"]`).innerText());
    expect.soft(label.endsWith('*'), `${CONTACT_FORM.labels[k]} ${req ? 'มี' : 'ไม่มี'} *`).toBe(req);
    const required = await field.evaluate((e) => e.hasAttribute('required') || e.getAttribute('aria-required') === 'true');
    expect.soft(required, `${CONTACT_FORM.labels[k]} required`).toBe(req);
  }
});

test(...tc('CT029'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  for (const k of KEYS) {
    await expect.soft(form.form.getByLabel(CONTACT_FORM.labels[k], { exact: false }).first(), `getByLabel("${CONTACT_FORM.labels[k]}")`).toBeVisible();
  }
  await expect.soft(form.countryCode, 'country code มีชื่อที่เข้าถึงได้').toHaveAccessibleName(/\S/);
});

test(...tc('CT030'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const t = await form.email.evaluate((e) => [e.getAttribute('type'), e.getAttribute('inputmode')]);
  expect(t[0] === 'email' || t[1] === 'email', `type=${t[0]} inputmode=${t[1]}`).toBe(true);
});

test(...tc('CT031'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await expect(form.countryCode).toHaveValue(CONTACT_FORM.defaultCountryCode);
});

test(...tc('CT033'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await expect(form.interest).toHaveText(CONTACT_FORM.placeholders.interest);
  const lb = await form.openInterest();
  await expect(lb.getByRole('option', { selected: true })).toHaveCount(0);
});

test(...tc('CT034'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const lb = await form.openInterest();
  const labels = await lb.getByRole('option').evaluateAll((els) => els.map((e) => (e as HTMLElement).innerText.split('\n')[0].trim()));
  expect(labels).toEqual(CONTACT_FORM.interestOptions.map((o) => o.label));
});

test(...tc('CT035'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const lb = await form.openInterest();
  const opts = lb.getByRole('option');
  for (const [i, o] of CONTACT_FORM.interestOptions.entries()) {
    expect.soft(norm(await opts.nth(i).innerText()), o.label).toContain(o.desc);
  }
});

test(...tc('CT036'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await form.chooseInterest('Media for Event');
  await expect(form.interest).toHaveText('Media for Event');
  await expect(form.interest).toHaveAttribute('aria-expanded', 'false');
});

test(...tc('CT037'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const field = await boxOf(form.interest);
  const lb = await boxOf(await form.openInterest());
  expect.soft(lb.y, 'รายการอยู่ใต้ช่อง').toBeGreaterThanOrEqual(field.y + field.height - 2);
  expect.soft(lb.y - (field.y + field.height), 'ติดกับช่อง (ไม่ใช่ bottom sheet)').toBeLessThanOrEqual(24);
});

test(...tc('CT038'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const lb = await form.openInterest();
  const box = await boxOf(lb);
  const vp = page.viewportSize()!;
  const d = `ล่างสุด ${Math.round(box.y + box.height)} / จอ ${vp.height}`;
  expect.soft(vp.height - (box.y + box.height), `bottom sheet ชิดขอบล่างจอ ${d}`).toBeLessThanOrEqual(32);
  await expect.soft(lb.getByRole('option')).toHaveCount(5);
  await lb.getByRole('option').nth(1).click();
  await expect(lb).toBeHidden();
  await expect(form.interest).toHaveText(CONTACT_FORM.interestOptions[1].label);
});

test(...tc('CT039'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const lb = await form.openInterest();
  await page.keyboard.press('Escape');
  await expect(lb).toBeHidden();
  await expect(form.interest).toHaveText(CONTACT_FORM.placeholders.interest);
  await expect(form.interest, 'focus กลับไปที่ช่อง').toBeFocused();
});

test(...tc('CT040'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await form.interest.focus();
  await expect(form.interest).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('Enter');
  await expect(form.interest).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(form.interest).not.toHaveText(CONTACT_FORM.placeholders.interest);
});

test(...tc('CT041'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page);
  expect(await form.message.evaluate((e) => e.tagName)).toBe('TEXTAREA');
  await form.message.click();
  await page.keyboard.type('line 1');
  await page.keyboard.press('Enter');
  await page.keyboard.type('line 2');
  await page.keyboard.press('Shift+Enter');
  await page.keyboard.type('line 3');
  await expect(form.message).toHaveValue('line 1\nline 2\nline 3');
  expect(mock.requests, 'ไม่ส่งฟอร์ม').toEqual([]);
});

test(...tc('CT042'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const long = 'ก'.repeat(1001);
  await form.name.fill(long);
  await form.message.fill(long);
  const card = await boxOf(form.form);
  for (const [n, f] of [['Name', form.name], ['Your Message', form.message]] as const) {
    expect.soft(inside(await boxOf(f), card, 2), `${n} ไม่ล้นการ์ด`).toBe(true);
    const len = (await f.inputValue()).length;
    const invalid = await form.isInvalid(f);
    testInfoNote(testInfo, `${n}: เก็บได้ ${len} ตัวอักษร invalid=${invalid}`);
    expect.soft(len <= 1000 || invalid, `${n} ถูกจำกัดหรือแสดง invalid`).toBe(true);
  }
  const { scrollWidth, clientWidth } = await horizontalOverflow(page);
  expect.soft(scrollWidth, 'หน้าไม่ล้น').toBeLessThanOrEqual(clientWidth);
});

for (const id of ['CT043', 'CT044', 'CT045'] as const) {
  test(...tc(id), async ({ page }, testInfo) => {
    const { form } = await open(page, testInfo);
    await tabUntilFocused(page, form.name, 150);
    const expected = ['name', 'email', 'countryCode', 'phone', 'interest', 'message', 'submit'];
    const got: string[] = [];
    for (let i = 0; i < expected.length; i++) {
      if (i > 0) await page.keyboard.press('Tab');
      got.push(await page.evaluate(() => {
        const el = document.activeElement as HTMLElement;
        return el.getAttribute('name') || (el.getAttribute('role') === 'combobox' ? 'interest' : '') || (el.getAttribute('type') === 'submit' ? 'submit' : el.tagName);
      }));
    }
    expect(got).toEqual(expected);
  });
}

test(...tc('CT046'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await tabUntilFocused(page, form.name, 150);
  const missing: string[] = [];
  for (let i = 0; i < 7; i++) {
    if (i > 0) await page.keyboard.press('Tab');
    const name = await page.evaluate(() => (document.activeElement as HTMLElement).getAttribute('name') || (document.activeElement as HTMLElement).innerText.trim());
    if (!(await activeElementFocusIndicator(page)).visible) missing.push(name);
  }
  expect(missing, 'ช่อง/ปุ่มที่ไม่มี focus indicator').toEqual([]);
});

test(...tc('CT047'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const boxes = await boxesOf([...form.fields(), form.submit]);
  expect.soft(topToBottom(boxes), 'y เพิ่มขึ้น').toBe(true);
  expect.soft(sameColumn([boxes[0], boxes[1], boxes[3], boxes[4], boxes[5]]), 'x เท่ากัน').toBe(true);
});

test(...tc('CT048'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const [n, e, ph, it, msg] = await boxesOf(form.fields());
  const sub = await boxOf(form.submit);
  const card = await boxOf(form.form);
  const d = `Name(${Math.round(n.x)},${Math.round(n.y)}) Email(${Math.round(e.x)},${Math.round(e.y)})`;
  expect.soft(sameRow([n, e]) && e.x > n.x, `Name | Company Email ${d}`).toBe(true);
  expect.soft(sameRow([ph, it]) && it.x > ph.x, 'Phone | Your Interest').toBe(true);
  expect.soft(msg.width, 'Your Message เต็มแถว').toBeGreaterThanOrEqual(card.width - 4);
  expect.soft(sub.width, 'ปุ่มเต็มแถว').toBeGreaterThanOrEqual(card.width - 4);
});

test(...tc('CT049'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const boxes = await boxesOf(form.fields());
  const card = await boxOf(form.form);
  expect.soft(topToBottom(boxes), 'เรียงแนวตั้ง').toBe(true);
  for (const [i, b] of boxes.entries()) if (i !== 2) expect.soft(b.width, `${KEYS[i]} เต็มความกว้างการ์ด`).toBeGreaterThanOrEqual(card.width - 4);
  const { scrollWidth, clientWidth } = await horizontalOverflow(page);
  expect.soft(scrollWidth, 'ไม่มี horizontal scroll').toBeLessThanOrEqual(clientWidth);
});

test(...tc('CT050'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await expect.soft(form.submit, 'ตัวพิมพ์ใหญ่').toHaveText(CONTACT_FORM.submit, { useInnerText: true });
  const sub = await boxOf(form.submit);
  const card = await boxOf(form.form);
  expect.soft(Math.abs(sub.width - card.width), `กว้างเท่าการ์ด (${Math.round(sub.width)} / ${Math.round(card.width)})`).toBeLessThanOrEqual(2);
});

test(...tc('CT051'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page);
  await form.submit.click();
  for (const [f, n] of [[form.name, 'Name'], [form.email, 'Company Email'], [form.interest, 'Your Interest']] as const) {
    await expect.poll(() => form.isInvalid(f), `${n} invalid`).toBe(true);
  }
  expect(mock.requests, 'ไม่มี POST').toEqual([]);
});

for (const [id, skip] of [
  ['CT052', 'name'],
  ['CT053', 'email'],
  ['CT054', 'interest'],
] as const) {
  test(...tc(id), async ({ page }, testInfo) => {
    const { form } = await open(page, testInfo);
    const mock = await mockFormSubmit(page);
    if (skip !== 'name') await form.name.fill(CONTACT_FORM.valid.name);
    if (skip !== 'email') await form.email.fill(CONTACT_FORM.valid.email);
    if (skip !== 'interest') await form.chooseInterest(CONTACT_FORM.interestOptions[0].label);
    await form.submit.click();
    const field = { name: form.name, email: form.email, interest: form.interest }[skip];
    await expect.poll(() => form.isInvalid(field), `${skip} invalid`).toBe(true);
    expect(mock.requests, 'ไม่มี POST').toEqual([]);
  });
}

for (const [id, email] of [
  ['CT055', 'abc'],
  ['CT056', 'a@b'],
] as const) {
  test(...tc(id), async ({ page }, testInfo) => {
    const { form } = await open(page, testInfo);
    const mock = await mockFormSubmit(page);
    await form.fillValid({ email });
    await form.submit.click();
    await expect.poll(() => form.isInvalid(form.email), `"${email}" invalid`).toBe(true);
    expect(mock.requests).toEqual([]);
  });
}

test(...tc('CT057'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page);
  await form.fillValid({ name: '     ' });
  await form.submit.click();
  await expect.poll(() => form.isInvalid(form.name), 'Name ช่องว่างล้วน invalid').toBe(true);
  expect(mock.requests).toEqual([]);
});

test(...tc('CT058'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page);
  await form.fillValid({ phone: '', message: '' });
  await form.submit.click();
  for (const f of form.fields()) expect.soft(await form.isInvalid(f), 'ไม่มีช่อง invalid').toBe(false);
  await expect.poll(() => mock.requests.length, { message: NO_REQUEST, timeout: 5000 }).toBeGreaterThan(0);
});

test(...tc('CT059'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page);
  await form.fillValid({ phone: '81abc5678' });
  const value = await form.phone.inputValue();
  await form.submit.click();
  const rejected = !/[a-z]/i.test(value);
  const invalid = await form.isInvalid(form.phone);
  testInfoNote(testInfo, `ค่าในช่อง Phone: "${value}" invalid=${invalid}`);
  expect.soft(rejected || invalid, 'ไม่รับตัวอักษร หรือแสดง invalid').toBe(true);
  expect(mock.requests, 'ฟอร์มไม่ถูกส่ง').toEqual([]);
});

test(...tc('CT060'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page, { hold: true });
  await form.fillValid();
  await form.submit.click();
  await expect.poll(() => mock.requests.length, { message: NO_REQUEST, timeout: 5000 }).toBeGreaterThan(0);
  const loading = await form.submit.evaluate((b) => (b as HTMLButtonElement).disabled || b.getAttribute('aria-disabled') === 'true' || b.getAttribute('aria-busy') === 'true');
  expect.soft(loading, 'Loading').toBe(true);
  mock.release();
  await expect(page.getByText(/thank you/i).first(), 'Success').toBeVisible();
});

test(...tc('CT061'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page);
  await form.fillValid();
  await form.submit.click();
  await expect.poll(() => mock.requests.length, { message: NO_REQUEST, timeout: 5000 }).toBeGreaterThan(0);
  const body = mock.requests[0].body ?? '';
  for (const v of [CONTACT_FORM.valid.name, CONTACT_FORM.valid.email, CONTACT_FORM.defaultCountryCode, CONTACT_FORM.valid.phone, CONTACT_FORM.interestOptions[0].label, CONTACT_FORM.valid.message]) {
    expect.soft(body, `payload มี "${v}"`).toContain(v);
  }
});

test(...tc('CT062'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page, { hold: true });
  await form.fillValid();
  await form.submit.click();
  await expect.poll(() => mock.requests.length, { message: NO_REQUEST, timeout: 5000 }).toBeGreaterThan(0);
  await form.submit.click({ force: true }).catch(() => {});
  await form.submit.click({ force: true }).catch(() => {});
  mock.release();
  await page.waitForTimeout(500);
  expect(mock.requests.length, 'ส่ง POST เพียง 1 ครั้ง').toBe(1);
});

test(...tc('CT063'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page, { status: 500, body: '{"error":"mock"}' });
  await form.fillValid();
  const filled = await form.values();
  await form.submit.click();
  await expect(form.alert, 'สถานะ Error').toBeVisible();
  expect(await form.values(), 'ค่าที่กรอกยังอยู่').toEqual(filled);
  await expect(form.submit, 'กดส่งใหม่ได้').toBeEnabled();
  expect(mock.requests.length, `ต้องมี request ไปถึง mock 500 — ${NO_REQUEST}`).toBeGreaterThan(0);
});

test(...tc('CT064'), async ({ page }, testInfo) => {
  // Expected รูปแบบ Success ยังรอทีมยืนยัน (Q-023): ตรวจได้แค่ว่าแสดงสถานะ Success รูปแบบใดก็ได้
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page);
  await form.fillValid();
  await form.submit.click();
  await expect.poll(() => mock.requests.length, { message: NO_REQUEST, timeout: 5000 }).toBeGreaterThan(0);
  await expect(page.getByText(/thank you|received|success/i).first(), 'แสดงสถานะ Success').toBeVisible();
  testInfoNote(testInfo, `หลัง Success ค่าในฟอร์ม: ${JSON.stringify(await form.values().catch(() => 'ฟอร์มถูกซ่อน'))}`);
});

test(...tc('CT065'), async ({ page, network }, testInfo) => {
  expect(env.allowSubmit, 'รันโดยไม่ตั้ง ALLOW_SUBMIT=yes').toBe(false);
  const { form } = await open(page, testInfo);
  await form.fillValid();
  await form.submit.click(); // ไม่ mock: guard ต้องบล็อก request ที่เปลี่ยนข้อมูลทุกตัว
  await page.waitForTimeout(2000);
  const blocked = network.blocked.filter((b) => b.reason === 'unmocked-unsafe');
  testInfoNote(testInfo, blocked.length ? `guard บล็อก ${blocked.length} request: ${blocked.map((b) => b.url).join(', ')}` : 'ไม่มี request ที่เปลี่ยนข้อมูลออกไป');
  // request ที่ถูกบล็อกไม่ได้ไปถึง server แล้ว ล้างไว้เพื่อไม่ให้ guard ทำให้เคสนี้ fail ตอนจบ
  network.blocked.length = 0;
  expect(page.url(), 'ยังอยู่หน้าเดิม').toMatch(urlPattern(localePath(ROUTES.contact)));
});

test(...tc('CT067'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page);
  await form.name.fill(CONTACT_FORM.valid.name);
  await page.reload();
  await expect(new ContactPage(page).form.form, 'reload แล้วหน้าปกติ').toBeVisible();
  await page.goto(localePath(ROUTES.home));
  await page.goBack();
  await expect(page).toHaveURL(urlPattern(localePath(ROUTES.contact)));
  await expect(new ContactPage(page).form.form, 'back แล้วหน้าปกติ').toBeVisible();
  expect(mock.requests, 'ไม่ส่งฟอร์มซ้ำ').toEqual([]);
});

declareNonAutomated('contact-us');

function testInfoNote(testInfo: TestInfo, description: string) {
  testInfo.annotations.push({ type: 'observed', description });
}
