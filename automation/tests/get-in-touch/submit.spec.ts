import { test, expect } from '../../fixtures/base';
import { caseMeta } from '../../fixtures/case-test';
import { GetInTouchDialog } from '../../pages/components/GetInTouchDialog';
import { CONTACT_FORM } from '../../testdata/contact-form';
import { ROUTES } from '../../testdata/routes';
import { mockFormSubmit, NO_REQUEST_MESSAGE, type FormMock } from '../../utils/form-mock';
import { gotoRoute } from '../../utils/navigation';
import type { Page, TestInfo } from '@playwright/test';

/** popup Get in Touch: ส่งฟอร์ม (mock) Loading / Success / Send Failed (GT057–GT072) */
const tc = caseMeta('get-in-touch');

const FAILED = {
  title: "We couldn't send your message",
  body: 'Something went wrong on our side or your connection dropped. Your information is still here — please try again.',
};

async function open(page: Page, testInfo: TestInfo, route: string = ROUTES.home) {
  await gotoRoute(page, testInfo, route);
  const dlg = new GetInTouchDialog(page);
  await dlg.openFromNavbar();
  return { dlg, form: dlg.form };
}

/** request ต้องไปถึง mock ก่อน จึงจะทดสอบผลของ mock ได้ */
async function expectReachedMock(mock: FormMock) {
  await expect.poll(() => mock.requests.length, { message: NO_REQUEST_MESSAGE, timeout: 5000 }).toBeGreaterThan(0);
}

const success = (dlg: GetInTouchDialog) => dlg.root.getByText(/thank you/i).first();

test(...tc('GT057'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page, { hold: true });
  await form.fillValid();
  await form.submit.click();
  await expectReachedMock(mock);
  await expect.soft(form.submit).toHaveText(/sending/i, { useInnerText: true });
  const disabled = await form.form.evaluate((f) =>
    Array.from(f.querySelectorAll('input:not([name="website"]), textarea, select, button')).every((e) => (e as HTMLButtonElement).disabled || e.getAttribute('aria-disabled') === 'true'),
  );
  expect.soft(disabled, 'ปุ่มและทุกช่อง disabled').toBe(true);
  mock.release();
});

test(...tc('GT058'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page, { hold: true });
  await form.fillValid();
  await form.submit.click();
  await expectReachedMock(mock);
  for (let i = 0; i < 3; i++) await form.submit.click({ force: true }).catch(() => {});
  mock.release();
  await page.waitForTimeout(500);
  expect(mock.requests.length, 'request เพียง 1 ครั้ง').toBe(1);
});

test(...tc('GT059'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page);
  await form.fillValid();
  await form.submit.click();
  await expectReachedMock(mock);
  const body = mock.requests[0].body ?? '';
  for (const v of [CONTACT_FORM.valid.name, CONTACT_FORM.valid.email, CONTACT_FORM.defaultCountryCode, CONTACT_FORM.valid.phone, CONTACT_FORM.interestOptions[0].label, CONTACT_FORM.valid.message]) {
    expect.soft(body, `payload มี "${v}"`).toContain(v);
  }
});

test(...tc('GT060'), async ({ page }, testInfo) => {
  const { dlg, form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page);
  await form.fillValid({ name: 'Nattaya Srisuk', email: 'nattaya@brightexpo.co.th' });
  await form.submit.click();
  await expectReachedMock(mock);
  await expect(dlg.root.getByText('Thank you, Nattaya!', { exact: true })).toBeVisible();
  await expect.soft(dlg.root.getByText("We've received your message. Our team will contact you at nattaya@brightexpo.co.th within 1 business day.")).toBeVisible();
  await expect.soft(form.form, 'ฟอร์มถูกซ่อน').toBeHidden();
  await expect.soft(dlg.root.getByRole('button', { name: /back to home/i }).or(dlg.root.getByRole('link', { name: /back to home/i })).first()).toBeVisible();
  await expect.soft(dlg.close).toBeVisible();
});

test(...tc('GT061'), async ({ page }, testInfo) => {
  const { dlg, form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page);
  await form.fillValid({ name: 'Somchai Test', email: 'qa@example.com' });
  await form.submit.click();
  await expectReachedMock(mock);
  await expect(dlg.root.getByText('Thank you, Somchai!', { exact: true })).toBeVisible();
  await expect(dlg.root.getByText(/qa@example\.com/)).toBeVisible();
});

for (const [id, how] of [
  ['GT063', 'back'],
  ['GT064', 'close'],
] as const) {
  test(...tc(id), async ({ page }, testInfo) => {
    const { dlg, form } = await open(page, testInfo, ROUTES.aboutUs);
    const before = page.url();
    const mock = await mockFormSubmit(page);
    await form.fillValid();
    await form.submit.click();
    await expectReachedMock(mock);
    await expect(success(dlg)).toBeVisible();
    if (how === 'back') await dlg.root.getByRole('button', { name: /back to home/i }).or(dlg.root.getByRole('link', { name: /back to home/i })).first().click();
    else await dlg.close.click();
    await expect(dlg.root).toBeHidden();
    await expect(page, 'อยู่หน้าเดิม').toHaveURL(before);
  });
}

test(...tc('GT065'), async ({ page }, testInfo) => {
  const { dlg, form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page);
  await form.fillValid();
  await form.submit.click();
  await expectReachedMock(mock);
  await expect(success(dlg)).toBeVisible();
  await dlg.close.click();
  await dlg.openFromNavbar();
  for (const f of [form.name, form.email, form.phone, form.message]) await expect.soft(f).toHaveValue('');
  await expect.soft(form.interest).toHaveText(CONTACT_FORM.placeholders.interest);
  await expect.soft(form.countryCode).toHaveValue(CONTACT_FORM.defaultCountryCode);
});

test(...tc('GT066'), async ({ page, network }, testInfo) => {
  await page.addInitScript(() => {
    const w = window as unknown as { dataLayer: unknown[]; __qaEvents: string[] };
    w.__qaEvents = [];
    w.dataLayer = w.dataLayer || [];
    const push = w.dataLayer.push.bind(w.dataLayer);
    w.dataLayer.push = (...args: unknown[]) => {
      for (const a of args) {
        const ev = (a as { event?: string })?.event ?? (Array.isArray(a) || typeof a === 'object' ? (a as unknown[])[1] : undefined);
        if (typeof ev === 'string') w.__qaEvents.push(ev);
      }
      return push(...args);
    };
  });
  const { form } = await open(page, testInfo);
  const events = () => page.evaluate(() => (window as unknown as { __qaEvents: string[] }).__qaEvents.filter((e) => e === 'generate_lead').length + 0);
  const gaLeads = () => network.analytics.filter((a) => /en=generate_lead/.test(a.url + (a.postData ?? ''))).length;
  const mock = await mockFormSubmit(page);
  await form.submit.click(); // validation fail
  expect.soft((await events()) + gaLeads(), 'validation fail: ไม่มี generate_lead').toBe(0);
  await form.fillValid();
  await form.submit.click();
  await expectReachedMock(mock);
  await expect.poll(async () => (await events()) + gaLeads(), { message: 'mock 200: มี generate_lead 1 ครั้ง' }).toBe(1);
});

for (const [id, opts] of [
  ['GT067', { status: 500 }],
  ['GT068', { abort: true }],
] as const) {
  test(...tc(id), async ({ page }, testInfo) => {
    const { form } = await open(page, testInfo);
    const mock = await mockFormSubmit(page, opts);
    await form.fillValid();
    const filled = await form.values();
    await form.submit.click();
    await expect(form.alert, 'กรอบแจ้งเตือน role="alert"').toBeVisible();
    await expect.soft(form.alert).toContainText(FAILED.title);
    await expect.soft(form.alert).toContainText(FAILED.body);
    expect.soft(await form.values(), 'ข้อมูลไม่หาย').toEqual(filled);
    const alertBox = await form.alert.boundingBox();
    const btn = await form.submit.boundingBox();
    if (alertBox && btn) expect.soft(alertBox.y + alertBox.height, 'อยู่เหนือปุ่ม').toBeLessThanOrEqual(btn.y + 1);
    await expectReachedMock(mock);
  });
}

test(...tc('GT069'), async ({ page }, testInfo) => {
  const { form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page, { hold: true });
  await form.fillValid();
  const filled = await form.values();
  await form.submit.click();
  await expectReachedMock(mock); // ถ้าไม่มี request ไม่ต้องรอ 15 วินาที
  test.slow();
  await expect(form.alert, 'ออกจาก Loading เป็น Send Failed ภายในราว 15 วินาที').toBeVisible({ timeout: 20_000 });
  await expect(form.name, 'แก้ไขได้').toBeEditable();
  expect(await form.values()).toEqual(filled);
  mock.release();
});

test(...tc('GT070'), async ({ page }, testInfo) => {
  // ตรวจพฤติกรรมของกรอบแจ้งเตือน ใช้ได้แม้ฟอร์มขึ้น Send Failed โดยไม่ส่ง request
  const { form } = await open(page, testInfo);
  await mockFormSubmit(page, { status: 500 });
  await form.fillValid();
  await form.submit.click();
  await expect(form.alert).toBeVisible();
  await form.message.fill('แก้ไขข้อความ');
  await expect(form.alert, 'แก้ไขช่องแล้วกรอบแจ้งเตือนหาย').toBeHidden();
});

test(...tc('GT071'), async ({ page }, testInfo) => {
  const { dlg, form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page, { status: 500 });
  await form.fillValid();
  await form.submit.click();
  await expect(form.alert).toBeVisible();
  mock.set({ status: 200 });
  await form.submit.click();
  await expectReachedMock(mock);
  await expect(form.alert).toBeHidden();
  await expect(success(dlg)).toBeVisible();
});

test(...tc('GT072'), async ({ page }, testInfo) => {
  const { dlg, form } = await open(page, testInfo);
  const mock = await mockFormSubmit(page, { status: 503 });
  await form.fillValid();
  for (let i = 0; i < 3; i++) {
    await form.submit.click();
    await expect(form.alert).toBeVisible();
  }
  await expectReachedMock(mock);
  await expect(dlg.root.getByRole('link', { name: /@|\d{2}\s?\d{3}\s?\d{4}/ }).first(), 'แสดงอีเมล/เบอร์โทรเป็นช่องทางสำรอง').toBeVisible();
});
