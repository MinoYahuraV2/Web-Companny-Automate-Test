import { test, expect } from '../../fixtures/base';
import { caseMeta } from '../../fixtures/case-test';
import { GetInTouchDialog } from '../../pages/components/GetInTouchDialog';
import { CONTACT_FORM } from '../../testdata/contact-form';
import { ROUTES, localePath } from '../../testdata/routes';
import { isUnbuilt, unbuiltReason } from '../../testdata/unbuilt-routes';
import { mockFormSubmit } from '../../utils/form-mock';
import { boxOf } from '../../utils/layout';
import { gotoRoute, skipIfUnbuilt } from '../../utils/navigation';
import { norm } from '../../utils/text';
import type { Locator, Page, TestInfo } from '@playwright/test';

/** popup Get in Touch: ฟิลด์ ตัวเลือก และ validation (GT020–GT056) */
const tc = caseMeta('get-in-touch');

const MSG = {
  name: 'Please enter your name',
  email: 'Please enter a valid email address, e.g. name@company.com',
  phone: 'Please enter a valid phone number (9–10 digits)',
  interest: 'Please select your interest',
};

async function open(page: Page, testInfo: TestInfo, route: string = ROUTES.home) {
  await gotoRoute(page, testInfo, route);
  const dlg = new GetInTouchDialog(page);
  await dlg.openFromNavbar();
  return { dlg, form: dlg.form };
}

async function labelText(form: GetInTouchDialog['form'], field: Locator): Promise<string> {
  const id = await field.getAttribute('id');
  return norm(await form.form.locator(`label[for="${id}"]`).innerText());
}

/** blur แล้วรอให้ validation แสดงผล */
async function blurAndCheck(form: GetInTouchDialog['form'], field: Locator) {
  await field.blur();
  await field.page().waitForTimeout(150);
  return { invalid: await form.isInvalid(field), message: await form.errorText(field) };
}

test(...tc('GT020'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  expect.soft(await labelText(form, form.name)).toBe('Name *');
  await expect.soft(form.name).toHaveAttribute('placeholder', CONTACT_FORM.placeholders.name);
  await expect.soft(form.form.getByRole('textbox', { name: 'Name', exact: true }), 'label ผูกกับช่อง').toHaveCount(1);
});

test(...tc('GT021'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  expect.soft(await labelText(form, form.email)).toBe('Company Email *');
  await expect.soft(form.email).toHaveAttribute('placeholder', CONTACT_FORM.placeholders.email);
  await expect.soft(form.email).toHaveAttribute('type', 'email');
  await expect.soft(form.form.getByRole('textbox', { name: 'Company Email', exact: true }), 'label ผูกกับช่อง').toHaveCount(1);
});

test(...tc('GT022'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  expect.soft(await labelText(form, form.phone)).not.toContain('*');
  await expect.soft(form.phone).toHaveAttribute('placeholder', CONTACT_FORM.placeholders.phone);
  await expect.soft(form.phone).toHaveAttribute('type', 'tel');
  await expect.soft(form.form.getByRole('textbox', { name: 'Phone', exact: true }), 'label ผูกกับช่อง').toHaveCount(1);
});

test(...tc('GT023'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await expect(form.countryCode).toHaveValue(CONTACT_FORM.defaultCountryCode);
});

test(...tc('GT024'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  expect.soft(await labelText(form, form.interest)).toBe('Your Interest *');
  await expect.soft(form.interest).toHaveText(CONTACT_FORM.placeholders.interest);
});

test(...tc('GT025'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  expect.soft(await labelText(form, form.message)).not.toContain('*');
  await expect.soft(form.message).toHaveAttribute('placeholder', CONTACT_FORM.placeholders.message);
  expect.soft(await form.message.evaluate((e) => e.tagName)).toBe('TEXTAREA');
  await expect.soft(form.form.getByRole('textbox', { name: 'Your Message', exact: true }), 'label ผูกกับช่อง').toHaveCount(1);
});

test(...tc('GT026'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await expect.soft(form.submit).toHaveText(CONTACT_FORM.submit, { useInnerText: true });
  await expect.soft(form.submit).toBeEnabled();
  const fb = await boxOf(form.form);
  expect.soft((await boxOf(form.submit)).width, 'เต็มความกว้างฟอร์ม').toBeGreaterThanOrEqual(fb.width - 4);
});

test(...tc('GT028'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const lb = await form.openInterest();
  const opts = (await lb.getByRole('option').allInnerTexts()).map((t) => t.split('\n').map((s) => s.trim()).filter(Boolean));
  expect(opts.map((o) => o[0]), 'ชื่อตัวเลือก').toEqual(CONTACT_FORM.interestOptions.map((o) => o.label));
  expect.soft(opts.map((o) => o.slice(1).join(' ')), 'คำอธิบาย').toEqual(CONTACT_FORM.interestOptions.map((o) => o.desc));
});

test(...tc('GT029'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const field = await boxOf(form.interest);
  const lb = await form.openInterest();
  const lbBox = await boxOf(lb);
  expect.soft(lbBox.y, 'list ลอยใต้ช่อง').toBeGreaterThanOrEqual(field.y + field.height - 2);
  const rotated = await form.interest.locator('svg').first().evaluate((el) => {
    const s = getComputedStyle(el) as CSSStyleDeclaration & { rotate?: string };
    return (!!s.rotate && s.rotate !== 'none' && parseFloat(s.rotate) % 360 !== 0) || /matrix\(-1/.test(s.transform);
  });
  expect.soft(rotated, 'ลูกศรเปลี่ยนเป็น ▴').toBe(true);
  await page.keyboard.press('Escape');
  await expect(form.interest).toHaveAttribute('aria-expanded', 'false');
});

test(...tc('GT030'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const lb = await form.openInterest();
  const box = await boxOf(lb);
  const vp = page.viewportSize()!;
  // picker อาจเป็น container ของ listbox: หาหัว "Your Interest" และปุ่ม ✕ ใกล้ listbox
  const sheet = lb.locator('xpath=ancestor-or-self::*[.//*[normalize-space()="Your Interest"]][1]');
  expect.soft(vp.height - (box.y + box.height), `bottom sheet อยู่ล่างจอ (ล่าง ${Math.round(box.y + box.height)} / ${vp.height})`).toBeLessThanOrEqual(32);
  await expect.soft(sheet.getByText('Your Interest', { exact: true }).first(), 'หัว "Your Interest" ของ picker').toBeVisible();
  await expect.soft(sheet.getByRole('button', { name: /close|ปิด/i }).first(), 'ปุ่ม ✕ ของ picker').toBeVisible();
  await expect.soft(lb.getByRole('option')).toHaveCount(5);
});

test(...tc('GT031'), async ({ page }, testInfo) => {
  const { dlg, form } = await open(page, testInfo);
  const lb = await form.openInterest();
  const closeBtn = lb.locator('xpath=ancestor-or-self::*[.//button][1]').getByRole('button', { name: /close|ปิด/i }).first();
  await expect(closeBtn, 'picker มีปุ่ม ✕').toBeVisible();
  await closeBtn.click();
  await expect(lb).toBeHidden();
  await expect(dlg.root, 'popup ยังเปิด').toBeVisible();
  await expect(form.interest).toHaveText(CONTACT_FORM.placeholders.interest);
});

test(...tc('GT032'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await form.chooseInterest('Platform for Event');
  await expect(form.interest).toHaveText('Platform for Event');
  await expect(form.interest).toHaveAttribute('aria-expanded', 'false');
});

test(...tc('GT033'), async ({ page }, testInfo) => {
  const { dlg, form } = await open(page, testInfo);
  await form.interest.focus();
  await page.keyboard.press('Enter');
  await expect(form.interest).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(form.interest, 'Esc ปิด list').toHaveAttribute('aria-expanded', 'false');
  await expect(dlg.root, 'popup ไม่ปิด').toBeVisible();
  await page.keyboard.press('Space');
  await expect(form.interest).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(form.interest).not.toHaveText(CONTACT_FORM.placeholders.interest);
});

test(...tc('GT035'), async ({ page }, testInfo) => {
  const targets = [ROUTES.solutionPlatform, ROUTES.solutionService, ROUTES.solutionMedia];
  for (const r of targets.filter((x) => isUnbuilt(x))) testInfo.annotations.push({ type: 'skipped-route', description: unbuiltReason(r)! });
  const built = targets.filter((x) => !isUnbuilt(x));
  testInfo.skip(built.length === 0, 'หน้า solution ทุกหน้ายังไม่พัฒนา');
  for (const route of built) {
    const { dlg, form } = await open(page, testInfo, route);
    const selected = norm(await form.interest.innerText());
    const lb = await form.openInterest();
    const opts = (await lb.getByRole('option').allInnerTexts()).map((t) => t.split('\n')[0].trim());
    testInfo.annotations.push({ type: 'observed', description: `${localePath(route)}: ค่าเริ่มต้น "${selected}" ตัวเลือก ${opts.join(' | ')}` });
    expect.soft(opts, `${route}: ตัวเลือกเป็นรายการย่อยของ solution (ไม่ใช่ชุดหน้า Home)`).not.toEqual(CONTACT_FORM.interestOptions.map((o) => o.label));
    expect.soft(selected, `${route}: มีค่าเริ่มต้นถูกเลือก`).not.toBe(CONTACT_FORM.placeholders.interest);
    await page.keyboard.press('Escape');
    await dlg.close.click().catch(() => {});
  }
});

test(...tc('GT036'), async ({ page }, testInfo) => {
  skipIfUnbuilt(testInfo, ROUTES.solutionTech);
  const { form } = await open(page, testInfo, ROUTES.solutionTech);
  const lb = await form.openInterest();
  await expect(lb).toHaveAttribute('aria-multiselectable', 'true');
});

test(...tc('GT037'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await form.message.fill('a'.repeat(1001));
  const len = (await form.message.inputValue()).length;
  expect(len <= 1000 || (await form.isInvalid(form.message)), `1,001 ตัว: เก็บได้ ${len}`).toBe(true);
  await form.message.fill('a'.repeat(1000));
  expect((await form.message.inputValue()).length, '1,000 ตัวพอดีผ่าน').toBe(1000);
  expect(await form.isInvalid(form.message)).toBe(false);
});

test(...tc('GT038'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await form.name.focus();
  const r = await blurAndCheck(form, form.name);
  expect.soft(r.invalid, 'aria-invalid="true" หลัง blur').toBe(true);
  expect.soft(r.message, 'ข้อความ error').toBe(MSG.name);
});

test(...tc('GT039'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await form.name.fill('N');
  const r = await blurAndCheck(form, form.name);
  expect.soft(r.invalid).toBe(true);
  expect.soft(r.message).toBe(MSG.name);
});

test(...tc('GT040'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  for (const v of ['Na', 'N'.repeat(100)]) {
    await form.name.fill(v);
    const r = await blurAndCheck(form, form.name);
    expect.soft(r.invalid, `${v.length} ตัวอักษรไม่ error`).toBe(false);
  }
});

test(...tc('GT041'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await form.name.fill('N'.repeat(101));
  const len = (await form.name.inputValue()).length;
  const r = await blurAndCheck(form, form.name);
  expect(len <= 100 || (r.invalid && r.message === MSG.name), `101 ตัว: เก็บได้ ${len} invalid=${r.invalid}`).toBe(true);
});

test(...tc('GT042'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await form.email.focus();
  const r = await blurAndCheck(form, form.email);
  expect.soft(r.invalid, 'aria-invalid หลัง blur').toBe(true);
  expect.soft(r.message).toBe(MSG.email);
});

test(...tc('GT043'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await form.email.fill('nattaya@brightexpo');
  const r = await blurAndCheck(form, form.email);
  expect.soft(r.invalid).toBe(true);
  expect.soft(r.message).toBe(MSG.email);
});

test(...tc('GT044'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  for (const v of ['nattaya', '@brightexpo.co.th', 'nattaya @brightexpo.co.th']) {
    await form.email.fill(v);
    const r = await blurAndCheck(form, form.email);
    expect.soft(r.invalid, `"${v}" invalid`).toBe(true);
    expect.soft(r.message, `"${v}" ข้อความ`).toBe(MSG.email);
  }
});

test(...tc('GT045'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  for (const v of ['test@gmail.com', 'test@hotmail.com']) {
    await form.email.fill(v);
    const r = await blurAndCheck(form, form.email);
    expect.soft(r.invalid, `"${v}" ไม่ถูกบล็อก`).toBe(false);
  }
});

for (const [id, values] of [
  ['GT046', ['81234567']],
  ['GT047', ['08123456789']],
  ['GT048', ['81 234', '81abc5678']],
] as const) {
  test(...tc(id), async ({ page }, testInfo) => {
    const { form } = await open(page, testInfo);
    for (const v of values) {
      await form.phone.fill(v);
      const r = await blurAndCheck(form, form.phone);
      expect.soft(r.invalid, `"${v}" invalid`).toBe(true);
      expect.soft(r.message, `"${v}" ข้อความ`).toBe(MSG.phone);
    }
  });
}

test(...tc('GT049'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  for (const v of ['812345678', '0812345678']) {
    await form.phone.fill(v);
    expect.soft((await blurAndCheck(form, form.phone)).invalid, `"${v}" ไม่ error`).toBe(false);
  }
});

test(...tc('GT050'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await form.phone.focus();
  expect((await blurAndCheck(form, form.phone)).invalid, 'Phone ว่างไม่ error').toBe(false);
  await form.fillValid({ phone: '' });
  await form.submit.click();
  expect(await form.isInvalid(form.phone), 'ไม่ขวางการส่ง').toBe(false);
});

test(...tc('GT051'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await mockFormSubmit(page);
  await form.name.fill(CONTACT_FORM.valid.name);
  await form.email.fill(CONTACT_FORM.valid.email);
  await form.submit.click();
  await expect.poll(() => form.errorText(form.interest)).toBe(MSG.interest);
});

test(...tc('GT052'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page);
  await form.submit.click();
  await expect.poll(() => form.errorText(form.name)).toBe(MSG.name);
  expect.soft(await form.errorText(form.email)).toBe(MSG.email);
  expect.soft(await form.errorText(form.interest)).toBe(MSG.interest);
  expect.soft(mock.requests, 'ไม่มี request').toEqual([]);
  await expect.soft(form.submit, 'ปุ่มไม่ disabled').toBeEnabled();
  await expect.soft(form.name, 'focus ไปที่ Name').toBeFocused();
  await expect.soft(form.name, 'เลื่อนให้เห็น').toBeInViewport();
});

test(...tc('GT053'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page);
  await form.fillValid({ email: 'nattaya@brightexpo' });
  await form.submit.click();
  await expect(form.email, 'focus ไปที่ Company Email').toBeFocused();
  expect(mock.requests).toEqual([]);
});

test(...tc('GT054'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await form.email.fill('nattaya@brightexpo');
  await form.email.blur();
  await expect.poll(() => form.isInvalid(form.email)).toBe(true);
  await form.email.fill('nattaya@brightexpo.co.th');
  // "หายทันที" = ระหว่างพิมพ์ ยังไม่ต้อง blur
  await expect.poll(() => form.isInvalid(form.email), { timeout: 1500 }).toBe(false);
  expect(await form.errorText(form.email)).toBe('');
});

test(...tc('GT055'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await form.submit.click();
  for (const [n, f] of [['Name', form.name], ['Company Email', form.email], ['Your Interest', form.interest]] as const) {
    await expect.soft(f, `${n} aria-invalid`).toHaveAttribute('aria-invalid', 'true');
    const ids = (await f.getAttribute('aria-describedby')) ?? '';
    expect.soft(ids, `${n} มี aria-describedby`).not.toBe('');
    if (ids) expect.soft(await form.errorText(f), `${n} ชี้ไปที่ข้อความ error`).not.toBe('');
  }
});

test(...tc('GT056'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await form.name.fill('Nattaya Srisuk');
  await form.email.fill('nattaya@brightexpo.co.th');
  await form.phone.fill('81 234 5678');
  await form.chooseInterest('Platform for Event');
  await form.message.fill('ข้อความตัวอย่าง');
  await form.message.blur();
  const invalid: string[] = [];
  for (const [n, f] of [['Name', form.name], ['Company Email', form.email], ['Phone', form.phone], ['Your Interest', form.interest], ['Your Message', form.message]] as const) {
    if (await form.isInvalid(f)) invalid.push(`${n}: ${await form.errorText(f)}`);
  }
  expect(invalid, 'ไม่มี error').toEqual([]);
});
