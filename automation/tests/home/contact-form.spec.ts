import { test, expect } from '../../fixtures/base';
import { caseMeta } from '../../fixtures/case-test';
import { HomePage } from '../../pages/HomePage';
import { CONTACT_FORM } from '../../testdata/contact-form';
import { HOME } from '../../testdata/home';
import { ROUTES } from '../../testdata/routes';
import { activeElementFocusIndicator } from '../../utils/focus';
import { tabUntilFocused } from '../../utils/keyboard';
import { boxOf, boxesOf, readingOrder, sameColumn, topToBottom } from '../../utils/layout';
import { mockFormSubmit } from '../../utils/form-mock';
import { gotoRoute } from '../../utils/navigation';
import { norm } from '../../utils/text';

/** A complete solution + ฟอร์ม Get in Touch ในหน้า Home (HM086–HM107) */
const tc = caseMeta('home');

const NO_REQUEST = 'ฟอร์มไม่ส่ง request ใดออกไปเลย (ยังไม่ต่อ endpoint? Q-010)';

async function open(page: import('@playwright/test').Page, testInfo: import('@playwright/test').TestInfo, lang: 'en' | 'th' = 'en') {
  await gotoRoute(page, testInfo, ROUTES.home, { lang });
  const home = new HomePage(page);
  await home.contact.scrollIntoViewIfNeeded();
  return { home, form: home.contactForm };
}

test(...tc('HM086'), async ({ page }, testInfo) => {
  const { home } = await open(page, testInfo);
  await expect(home.contact.getByRole('heading', { level: 2 })).toHaveText(HOME.contact.headingEn);
  expect(norm(await home.contact.getByRole('paragraph').first().innerText())).toBe(HOME.contact.textEn);
});

test(...tc('HM087'), async ({ page }, testInfo) => {
  const { home } = await open(page, testInfo, 'th');
  expect.soft(norm(await home.contact.getByRole('heading', { level: 2 }).innerText())).toBe(HOME.contact.headingTh);
  expect.soft(norm(await home.contact.getByRole('paragraph').first().innerText())).toBe(HOME.contact.textTh);
});

test(...tc('HM088'), async ({ page }, testInfo) => {
  const { home, form } = await open(page, testInfo);
  await expect(home.contact.getByRole('heading', { name: CONTACT_FORM.heading, exact: true })).toBeVisible();
  const boxes = await boxesOf(form.fields());
  expect.soft(readingOrder(boxes), 'ฟิลด์เรียง Name → Company Email → Phone → Your Interest → Your Message').toBe(true);
  const labels = await form.form.locator('label').evaluateAll((els) => els.map((e) => (e as HTMLElement).innerText.replace(/\s+/g, ' ').trim()));
  for (const [key, req] of [['name', true], ['email', true], ['phone', false], ['interest', true], ['message', false]] as const) {
    const text = CONTACT_FORM.labels[key];
    const label = labels.find((l) => l.replace(/\s*\*$/, '') === text);
    expect.soft(label, `label "${text}"`).toBeDefined();
    if (label) expect.soft(label.endsWith('*'), `"${text}" ${req ? 'มี' : 'ไม่มี'} *`).toBe(req);
  }
  await expect.soft(form.submit, 'ปุ่ม SEND MESSAGE').toHaveText(CONTACT_FORM.submit, { useInnerText: true });
});

test(...tc('HM089'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await expect.soft(form.name).toHaveAttribute('placeholder', CONTACT_FORM.placeholders.name);
  await expect.soft(form.email).toHaveAttribute('placeholder', CONTACT_FORM.placeholders.email);
  await expect.soft(form.phone).toHaveAttribute('placeholder', CONTACT_FORM.placeholders.phone);
  await expect.soft(form.interest).toHaveText(CONTACT_FORM.placeholders.interest);
  await expect.soft(form.message).toHaveAttribute('placeholder', CONTACT_FORM.placeholders.message);
});

test(...tc('HM090'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo, 'th');
  const th = CONTACT_FORM.labelsTh;
  const labels = await form.form.locator('label').evaluateAll((els) => els.map((e) => (e as HTMLElement).innerText.replace(/\s+/g, ' ').trim()));
  for (const key of ['name', 'email', 'phone', 'interest', 'message'] as const) {
    expect.soft(labels, `label "${th[key].label}"`).toContain(th[key].label);
  }
  await expect.soft(form.form.locator('input[name="name"]')).toHaveAttribute('placeholder', th.name.placeholder);
  await expect.soft(form.form.locator('input[name="email"]')).toHaveAttribute('placeholder', th.email.placeholder);
  await expect.soft(form.form.locator('input[name="phone"]')).toHaveAttribute('placeholder', th.phone.placeholder);
  await expect.soft(form.form.locator('button[role="combobox"]')).toHaveText(th.interest.placeholder);
  await expect.soft(form.form.locator('textarea[name="message"]')).toHaveAttribute('placeholder', th.message.placeholder);
  await expect.soft(form.form.locator('button[type="submit"]')).toHaveText(th.submit, { useInnerText: true });
});

test(...tc('HM091'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await expect(form.countryCode).toHaveValue(CONTACT_FORM.defaultCountryCode);
});

test(...tc('HM092'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await expect(form.interest).toHaveText(CONTACT_FORM.placeholders.interest);
  const lb = await form.openInterest();
  await expect(lb.getByRole('option', { selected: true }), 'ไม่มีตัวเลือกถูกเลือก').toHaveCount(0);
});

test(...tc('HM093'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const lb = await form.openInterest();
  await expect(lb.getByRole('option')).toHaveCount(5);
});

test(...tc('HM094'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const res = await form.form.evaluate((f) =>
    Array.from(f.querySelectorAll('label[for]'))
      .filter((l) => !l.closest('[aria-hidden="true"]'))
      .map((l) => ({ label: (l as HTMLElement).innerText.trim(), target: !!document.getElementById(l.getAttribute('for')!) })),
  );
  expect.soft(res.filter((r) => !r.target), 'label ที่ไม่ผูกกับช่อง').toEqual([]);
  for (const [field, labelText] of [
    [form.name, CONTACT_FORM.labels.name],
    [form.email, CONTACT_FORM.labels.email],
    [form.phone, CONTACT_FORM.labels.phone],
    [form.message, CONTACT_FORM.labels.message],
  ] as const) {
    await form.form.locator('label', { hasText: new RegExp(`^${labelText}`) }).first().click();
    await expect.soft(field, `คลิก label "${labelText}" แล้ว focus ที่ช่อง`).toBeFocused();
  }
  for (const [field, n] of [[form.name, 'Name'], [form.email, 'Company Email'], [form.interest, 'Your Interest']] as const) {
    const req = await field.evaluate((e) => e.hasAttribute('required') || e.getAttribute('aria-required') === 'true');
    expect.soft(req, `${n} มี required/aria-required`).toBe(true);
  }
});

test(...tc('HM095'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page);
  await form.submit.click();
  for (const [f, n] of [[form.name, 'Name'], [form.email, 'Company Email'], [form.interest, 'Your Interest']] as const) {
    await expect.poll(() => form.isInvalid(f), `${n} ถูกแจ้งว่าต้องกรอก`).toBe(true);
  }
  expect(mock.requests, 'ไม่มี POST').toEqual([]);
});

test(...tc('HM096'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await mockFormSubmit(page);
  await form.submit.click();
  await expect.poll(() => form.isInvalid(form.name)).toBe(true);
  expect.soft(await form.isInvalid(form.phone), 'Phone ไม่ถูกแจ้ง error').toBe(false);
  expect.soft(await form.isInvalid(form.message), 'Your Message ไม่ถูกแจ้ง error').toBe(false);
});

for (const [id, email] of [
  ['HM097', 'abc'],
  ['HM098', 'a@b'],
] as const) {
  test(...tc(id), async ({ page }, testInfo) => {
    const { form } = await open(page, testInfo);
    const mock = await mockFormSubmit(page);
    await form.fillValid({ email });
    await form.submit.click();
    await expect.poll(() => form.isInvalid(form.email), `Company Email "${email}" ถูกแจ้งว่ารูปแบบผิด`).toBe(true);
    expect(mock.requests, 'ฟอร์มไม่ถูกส่ง').toEqual([]);
  });
}

test(...tc('HM099'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await mockFormSubmit(page);
  await form.submit.click(); // ให้ validation ทำงานก่อน
  await form.email.fill('qa.test@example.com');
  await form.email.blur();
  await expect.poll(() => form.isInvalid(form.email), 'Company Email ถูกต้อง').toBe(false);
});

test(...tc('HM100'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page, { status: 200, hold: true });
  await form.fillValid();
  await form.submit.click();
  await expect.poll(() => mock.requests.length, { message: NO_REQUEST, timeout: 5000 }).toBeGreaterThan(0);
  // Loading: ปุ่มกดไม่ได้หรือ aria-busy ระหว่างรอ
  const loading = await form.submit.evaluate((b) => (b as HTMLButtonElement).disabled || b.getAttribute('aria-disabled') === 'true' || b.getAttribute('aria-busy') === 'true');
  expect.soft(loading, 'สถานะ Loading ระหว่างรอ').toBe(true);
  mock.release();
  await expect(page.getByText(/thank you/i).first(), 'สถานะ Success').toBeVisible();
});

test(...tc('HM101'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page, { status: 500, body: '{"error":"mock"}' });
  await form.fillValid();
  const filled = await form.values();
  await form.submit.click();
  await expect(form.alert, 'สถานะ Error').toBeVisible();
  expect(await form.values(), 'ข้อมูลที่กรอกยังอยู่').toEqual(filled);
  expect(mock.requests.length, `ต้องมี request ไปถึง mock 500 จึงจะถือว่าทดสอบการจัดการ error จริง — ${NO_REQUEST}`).toBeGreaterThan(0);
});

test(...tc('HM103'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const lb = await form.openInterest();
  const box = await boxOf(lb);
  const vp = page.viewportSize()!;
  const fixed = await lb.evaluate((e) => {
    for (let n: HTMLElement | null = e as HTMLElement; n && n !== document.body; n = n.parentElement) if (getComputedStyle(n).position === 'fixed') return true;
    return false;
  });
  // bottom sheet = แผงลอย (position fixed) อยู่ล่างจอ และกว้างเกือบเต็มจอ
  const d = `ล่างสุด ${Math.round(box.y + box.height)} / จอ ${vp.height}, กว้าง ${Math.round(box.width)} / ${vp.width}`;
  expect.soft(fixed, `แสดงเป็นแผงลอย (position: fixed) ${d}`).toBe(true);
  expect.soft(vp.height - (box.y + box.height), `อยู่ล่างจอ ${d}`).toBeLessThanOrEqual(32);
  expect.soft(box.width, `กว้างเกือบเต็มจอ ${d}`).toBeGreaterThanOrEqual(vp.width - 48);
  await expect.soft(lb.getByRole('option'), 'ตัวเลือกครบ').toHaveCount(5);
  await lb.getByRole('option').nth(2).click();
  await expect(form.interest).toHaveText(CONTACT_FORM.interestOptions[2].label);
});

test(...tc('HM104'), async ({ page }, testInfo) => {
  const { home, form } = await open(page, testInfo);
  const text = await boxOf(home.contact.getByRole('heading', { level: 2 }));
  const f = await boxOf(form.form);
  expect(f.x, 'ฟอร์มอยู่ขวาของข้อความ').toBeGreaterThan(text.x + text.width - 1);
});

test(...tc('HM106'), async ({ page }, testInfo) => {
  const { home, form } = await open(page, testInfo);
  const text = await boxOf(home.contact.getByRole('paragraph').first());
  const f = await boxOf(form.form);
  expect.soft(f.y, 'ข้อความอยู่บนฟอร์ม').toBeGreaterThanOrEqual(text.y + text.height - 1);
  const boxes = await boxesOf([form.name, form.email, form.phone, form.interest, form.message]);
  expect.soft(topToBottom(boxes), 'ฟิลด์ซ้อนบนลงล่าง').toBe(true);
  expect.soft(sameColumn([boxes[0], boxes[1], boxes[3], boxes[4]]), '1 คอลัมน์').toBe(true);
});

test(...tc('HM107'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  await tabUntilFocused(page, form.name, 150);
  const expected = ['name', 'email', 'countryCode', 'phone', 'interest', 'message', 'submit'];
  const got: string[] = [];
  const noIndicator: string[] = [];
  for (let i = 0; i < expected.length; i++) {
    if (i > 0) await page.keyboard.press('Tab');
    const key = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement;
      return el.getAttribute('name') || (el.getAttribute('role') === 'combobox' ? 'interest' : '') || (el.getAttribute('type') === 'submit' ? 'submit' : el.tagName);
    });
    got.push(key);
    if (!(await activeElementFocusIndicator(page)).visible) noIndicator.push(key);
  }
  expect.soft(got, 'ลำดับ Tab').toEqual(expected);
  expect.soft(noIndicator, 'ช่องที่ไม่มี focus indicator').toEqual([]);
});
