import { test, expect } from '../../fixtures/base';
import { caseMeta } from '../../fixtures/case-test';
import { ContactForm } from '../../pages/components/ContactForm';
import { Header } from '../../pages/components/Header';
import { CONTACT_FORM } from '../../testdata/contact-form';
import { EVP_FORMS, EVP_LIST, EVP_SECTION, EVP_SINGLE, type EvpForm } from '../../testdata/evp-form';
import { NAV_LABELS } from '../../testdata/menu';
import { localePath } from '../../testdata/routes';
import { mockFormSubmit, NO_REQUEST_MESSAGE, type FormMock } from '../../utils/form-mock';
import { boxOf, boxesOf, sameColumn, sameRow, topToBottom } from '../../utils/layout';
import { gotoRoute } from '../../utils/navigation';
import { escapeRe, norm } from '../../utils/text';
import { viewportNameOf } from '../../utils/viewports';
import type { Locator, Page, TestInfo } from '@playwright/test';

/**
 * ปุ่ม Get in Touch บน Navbar ของหน้า EVP (GT035, GT036) และฟอร์ม Get in Touch ท้ายหน้า EVP (GT085–GT100)
 * Q-090 (หัวหน้า 2026-12-09): หน้า EVP ทั้ง 4 ซ่อนปุ่มบน Navbar และใช้ฟอร์มท้ายหน้าแทน
 * การส่งฟอร์มใช้ mock (page.route) เท่านั้น
 */
const tc = caseMeta('get-in-touch');

const FAILED_TITLE = "We couldn't send your message";
const TEST_USER = { name: 'Nattaya Srisuk', firstName: 'Nattaya', email: 'qa.test@example.com', phone: '812345678', message: '[QA TEST] mock submission' };
const GIT_BUTTON = new RegExp(`^(${escapeRe(NAV_LABELS.getInTouch)}|ปรึกษาเรา)$`, 'i');

const where = (evp: EvpForm) => localePath(evp.route);

async function openEvp(page: Page, testInfo: TestInfo, evp: EvpForm) {
  await gotoRoute(page, testInfo, evp.route);
  const root = page.locator('section#contact').or(page.locator('main section:has(form)').last()).first();
  await root.scrollIntoViewIfNeeded();
  return { root, form: new ContactForm(page, root) };
}

/** กล่องของ picker (dropdown / bottom sheet) = บรรพบุรุษแรกของ listbox ที่มีปุ่ม ✕ */
function pickerOf(lb: Locator): Locator {
  return lb.locator('xpath=ancestor::*[.//button[@aria-label]][1]');
}

async function optionTexts(lb: Locator): Promise<{ label: string; desc?: string }[]> {
  return (await lb.getByRole('option').allInnerTexts()).map((t) => {
    const [label, ...rest] = t.split('\n').map((s) => s.trim()).filter(Boolean);
    return rest.length ? { label, desc: rest.join(' ') } : { label };
  });
}

/** มีเส้นคั่นก่อนตัวเลือก index นี้ไหม (element separator/hr, รายการที่ไม่ใช่ option, เส้นขอบ หรือ pseudo element) */
async function separatorBefore(lb: Locator, index: number): Promise<string | null> {
  return lb.evaluate((ul, idx) => {
    const container = ul.parentElement ?? ul;
    if (container.querySelector('[role="separator"], hr')) return 'separator element';
    const children = Array.from(ul.children) as HTMLElement[];
    const opts = children.filter((c) => c.getAttribute('role') === 'option');
    const a = opts[idx - 1];
    const b = opts[idx];
    if (!a || !b) return null;
    const between = children.slice(children.indexOf(a) + 1, children.indexOf(b));
    if (between.some((e) => e.getBoundingClientRect().height > 0)) return 'element between options';
    const line = (s: CSSStyleDeclaration, side: 'Top' | 'Bottom') =>
      parseFloat(s.getPropertyValue(`border-${side.toLowerCase()}-width`)) > 0 && s.getPropertyValue(`border-${side.toLowerCase()}-style`) !== 'none';
    if (line(getComputedStyle(b), 'Top') || line(getComputedStyle(a), 'Bottom')) return 'border';
    for (const [el, pe] of [[b, '::before'], [a, '::after']] as const) {
      const s = getComputedStyle(el, pe);
      if (s.content !== 'none' && (parseFloat(s.height) > 0 || parseFloat(s.borderTopWidth) > 0)) return `pseudo ${pe}`;
    }
    return null;
  }, index);
}

/** ปิด picker ถ้ายังเปิด (ปุ่ม Done / ✕ ที่มองเห็น หรือ Esc) */
async function closePicker(form: ContactForm) {
  if ((await form.interest.getAttribute('aria-expanded')) !== 'true') return;
  const picker = pickerOf(await form.listbox());
  const btn = picker.getByRole('button', { name: /^done/i }).or(picker.getByRole('button', { name: /^(close|ปิด)$/i })).filter({ visible: true }).first();
  if (await btn.isVisible().catch(() => false)) await btn.click();
  else await form.interest.page().keyboard.press('Escape');
  // WebKit บางรุ่น Esc ไม่ปิด list (GT029) ใช้การกดช่องซ้ำแทน
  if (!(await expect(form.interest).toHaveAttribute('aria-expanded', 'false', { timeout: 1000 }).then(() => true, () => false))) {
    await form.interest.click();
  }
  await expect(form.interest).toHaveAttribute('aria-expanded', 'false');
}

/** กรอกทุกช่อง เลือก interest แล้วปิด picker */
async function fillEvp(form: ContactForm, interests: string[]) {
  await form.name.fill(TEST_USER.name);
  await form.email.fill(TEST_USER.email);
  await form.phone.fill(TEST_USER.phone);
  await form.message.fill(TEST_USER.message);
  for (const i of interests) await form.chooseInterest(i);
  await closePicker(form);
}

/** รอ request ถึง mock (soft) คืน true ถ้าถึง */
async function reachedMock(mock: FormMock, before: number, label: string): Promise<boolean> {
  const ok = await expect
    .poll(() => mock.requests.length, { timeout: 5000 })
    .toBeGreaterThan(before)
    .then(() => true, () => false);
  expect.soft(ok, `${label}: ${NO_REQUEST_MESSAGE}`).toBe(true);
  return ok;
}

function field(json: unknown, key: RegExp): [string, unknown] | undefined {
  if (!json || typeof json !== 'object') return undefined;
  return Object.entries(json as Record<string, unknown>).find(([k]) => key.test(k));
}

async function labelText(form: ContactForm, f: Locator): Promise<string> {
  const id = await f.getAttribute('id');
  return norm(await form.form.locator(`label[for="${id}"]`).innerText());
}

// ---------- Navbar ของหน้า EVP ----------

test(...tc('GT035'), async ({ page }, testInfo) => {
  test.slow();
  const h = new Header(page);
  for (const evp of EVP_LIST) {
    const { form } = await openEvp(page, testInfo, evp);
    await page.evaluate(() => window.scrollTo(0, 0));
    // Tablet: เว็บย้ายปุ่มของ Navbar ไปไว้ในแผงเมนู ≡ (breakpoint 1280px) จึงตรวจในแผงเมนูด้วย
    const scope = (await h.isCollapsed()) ? (await h.openMenu()).or(h.banner) : h.banner;
    await expect.soft(scope.getByRole('button', { name: GIT_BUTTON }).filter({ visible: true }), `${where(evp)}: ไม่มีปุ่ม Get in Touch บน Navbar`).toHaveCount(0, { timeout: 3000 });
    await expect.soft(form.form, `${where(evp)}: มีฟอร์ม Get in Touch ท้ายหน้า`).toBeVisible();
  }
});

test(...tc('GT036'), async ({ page }, testInfo) => {
  test.slow();
  const h = new Header(page);
  for (const evp of EVP_LIST) {
    await gotoRoute(page, testInfo, evp.route);
    const menu = await h.openMenu();
    await expect.soft(menu.getByRole('button', { name: GIT_BUTTON }).filter({ visible: true }), `${where(evp)}: เมนู ≡ ไม่มีปุ่ม Get in Touch`).toHaveCount(0, { timeout: 3000 });
  }
});

// ---------- ฟอร์มท้ายหน้า: ฟิลด์และ layout ----------

test(...tc('GT085'), async ({ page }, testInfo) => {
  test.slow();
  for (const evp of EVP_LIST) {
    const { root, form } = await openEvp(page, testInfo, evp);
    const w = where(evp);
    await expect.soft(root.getByRole('heading', { name: EVP_SECTION.heading, exact: true }), `${w}: หัวข้อ`).toBeVisible();
    const p = CONTACT_FORM.placeholders;
    const rows: [Locator, string, string | null][] = [
      [form.name, 'Name *', p.name],
      [form.email, 'Company Email *', p.email],
      [form.phone, 'Phone', p.phone],
      [form.interest, 'Your Interest *', null],
      [form.message, 'Your Message', p.message],
    ];
    for (const [f, label, ph] of rows) {
      expect.soft(await labelText(form, f), `${w}: label`).toBe(label);
      if (ph) await expect.soft(f, `${w}: placeholder ของ ${label}`).toHaveAttribute('placeholder', ph);
    }
    await expect.soft(form.countryCode, `${w}: country code`).toHaveValue(CONTACT_FORM.defaultCountryCode);
    await expect.soft(form.interest, `${w}: Your Interest`).toHaveText(p.interest);
    await expect.soft(form.submit, `${w}: ปุ่ม`).toHaveText(CONTACT_FORM.submit, { useInnerText: true });
  }
});

test(...tc('GT086'), async ({ page }, testInfo) => {
  test.slow();
  for (const evp of EVP_LIST) {
    const { form } = await openEvp(page, testInfo, evp);
    const w = where(evp);
    const [n, e, cc, it, msg, btn] = await boxesOf([form.name, form.email, form.countryCode, form.interest, form.message, form.submit]);
    const fb = await boxOf(form.form);
    expect.soft(sameRow([n, e]) && e.x > n.x, `${w}: Name | Company Email`).toBe(true);
    expect.soft(sameRow([cc, it], 4) && it.x > cc.x, `${w}: Phone | Your Interest`).toBe(true);
    expect.soft(msg.width, `${w}: Your Message เต็มแถว`).toBeGreaterThanOrEqual(fb.width - 4);
    expect.soft(btn.width, `${w}: ปุ่มเต็มความกว้าง`).toBeGreaterThanOrEqual(fb.width - 4);
  }
});

test(...tc('GT087'), async ({ page }, testInfo) => {
  test.slow();
  for (const evp of EVP_LIST) {
    const { form } = await openEvp(page, testInfo, evp);
    const boxes = await boxesOf([form.name, form.email, form.countryCode, form.interest, form.message, form.submit]);
    expect.soft(sameColumn(boxes), `${where(evp)}: คอลัมน์เดียว`).toBe(true);
    expect.soft(topToBottom(boxes), `${where(evp)}: Name → Email → Phone → Interest → Message → SEND MESSAGE`).toBe(true);
  }
});

// ---------- ตัวเลือก Your Interest ----------

for (const [id, evp] of [
  ['GT088', EVP_FORMS.platform],
  ['GT089', EVP_FORMS.service],
  ['GT090', EVP_FORMS.media],
  ['GT091', EVP_FORMS.tech],
] as const) {
  test(...tc(id), async ({ page }, testInfo) => {
    const { form } = await openEvp(page, testInfo, evp);
    const lb = await form.openInterest();
    const picker = pickerOf(lb);
    const opts = await optionTexts(lb);
    testInfo.annotations.push({ type: 'observed', description: `${where(evp)}: ${opts.map((o) => o.label).join(' | ')}` });
    expect(opts.map((o) => o.label), 'ชื่อตัวเลือกตามลำดับ').toEqual(evp.options.map((o) => o.label));
    expect.soft(opts.map((o) => o.desc ?? ''), 'คำอธิบาย').toEqual(evp.options.map((o) => o.desc ?? ''));
    const heading = picker.getByText(new RegExp(`^${escapeRe(evp.groupHeading)}$`, 'i')).first();
    await expect.soft(heading, `หัวกลุ่ม "${evp.groupHeading}"`).toBeVisible();
    if (await heading.isVisible().catch(() => false)) expect.soft(norm(await heading.innerText()), 'หัวกลุ่มแสดงตัวพิมพ์ใหญ่ตามดีไซน์').toBe(evp.groupHeading);
    if (evp.groupHint) await expect.soft(picker.getByText(evp.groupHint, { exact: true }), `"${evp.groupHint}"`).toBeVisible();
    if (evp.separatorBefore !== undefined) {
      const sep = await separatorBefore(lb, evp.separatorBefore);
      expect.soft(sep, `เส้นคั่นก่อน "${evp.options[evp.separatorBefore].label}"`).not.toBeNull();
    }
    if (evp.multi) await expect.soft(lb, 'checkbox เลือกได้หลายข้อ (aria-multiselectable)').toHaveAttribute('aria-multiselectable', 'true');
  });
}

// ---------- การเลือก ----------

test(...tc('GT092'), async ({ page }, testInfo) => {
  test.slow();
  for (const evp of EVP_SINGLE) {
    const { form } = await openEvp(page, testInfo, evp);
    const w = where(evp);
    const [a, b] = evp.options;
    const lb = await form.openInterest();
    expect.soft(await lb.getAttribute('aria-multiselectable'), `${w}: ไม่เป็น multi-select`).not.toBe('true');
    await lb.getByRole('option', { name: new RegExp(`^${escapeRe(a.label)}`) }).click();
    await expect.soft(form.interest, `${w}: เลือกแล้วรายการปิด`).toHaveAttribute('aria-expanded', 'false');
    await expect.soft(form.interest, `${w}: แสดงค่าที่เลือก`).toHaveText(a.label);
    await form.chooseInterest(b.label);
    await expect.soft(form.interest, `${w}: เลือกใหม่แทนที่ค่าเดิม`).toHaveText(b.label);
    await closePicker(form);
  }
});

test(...tc('GT093'), async ({ page }, testInfo) => {
  const evp = EVP_FORMS.tech;
  const { form } = await openEvp(page, testInfo, evp);
  const [a, b] = evp.options.map((o) => o.label);
  const lb = await form.openInterest();
  await expect.soft(lb, 'aria-multiselectable="true"').toHaveAttribute('aria-multiselectable', 'true');
  await form.chooseInterest(a);
  await form.chooseInterest(b);
  await expect(lb.locator('[role="option"][aria-selected="true"]'), 'ติ๊ก 2 ข้อ').toHaveCount(2);
  const vp = viewportNameOf(testInfo.project.name);
  if (vp === 'mobile') await closePicker(form);
  const shown = norm(await form.interest.innerText());
  testInfo.annotations.push({ type: 'observed', description: `${vp}: ช่องแสดง "${shown}"` });
  if (vp === 'desktop') expect.soft(shown, 'Desktop แสดงค่าคั่นด้วย ","').toBe(`${a}, ${b}`);
  else if (vp === 'tablet') expect.soft(shown, 'Tablet แสดง "<ข้อแรก> +1"').toBe(`${a} +1`);
  else expect.soft(shown, 'ช่องแสดงค่าที่เลือก').toContain(a);
  await form.chooseInterest(a); // เอาติ๊กออก
  await closePicker(form);
  await expect.soft(form.interest, 'เอาติ๊กออกแล้วค่าหายจากช่อง').not.toContainText(a);
  await expect.soft(form.interest).toContainText(b);
});

test(...tc('GT094'), async ({ page }, testInfo) => {
  test.slow();
  const vh = page.viewportSize()!.height;
  for (const evp of EVP_SINGLE) {
    const { form } = await openEvp(page, testInfo, evp);
    const w = where(evp);
    const lb = await form.openInterest();
    const picker = pickerOf(lb);
    const box = await boxOf(picker);
    expect.soft(Math.abs(box.y + box.height - vh), `${w}: bottom sheet ชิดขอบล่างจอ (ล่าง ${Math.round(box.y + box.height)} / ${vh})`).toBeLessThanOrEqual(2);
    await expect.soft(picker.getByText(EVP_SECTION.sheetTitle, { exact: true }), `${w}: หัว "Your Interest"`).toBeVisible();
    await expect.soft(picker.getByText(new RegExp(`^${escapeRe(evp.groupHeading)}$`, 'i')).first(), `${w}: หัวกลุ่ม ${evp.groupHeading}`).toBeVisible();
    await expect.soft(picker.getByRole('button', { name: /^(close|ปิด)$/i }), `${w}: ปุ่ม ✕`).toBeVisible();
    await expect.soft(picker.getByRole('button', { name: /^done/i }), `${w}: ไม่มีปุ่ม Done`).toHaveCount(0);
    await lb.getByRole('option', { name: new RegExp(`^${escapeRe(evp.options[0].label)}`) }).click();
    await expect.soft(lb, `${w}: เลือกแล้ว sheet ปิด`).toBeHidden();
    await expect.soft(form.interest, `${w}: ค่าที่เลือก`).toHaveText(evp.options[0].label);
  }
});

test(...tc('GT095'), async ({ page }, testInfo) => {
  const evp = EVP_FORMS.tech;
  const { form } = await openEvp(page, testInfo, evp);
  const [a, b] = evp.options.map((o) => o.label);
  let lb = await form.openInterest();
  let picker = pickerOf(lb);
  const s = EVP_SECTION.techSheet;
  await expect.soft(picker.getByText(s.title, { exact: true }), `หัว "${s.title}"`).toBeVisible();
  for (const t of s.subtitle) await expect.soft(picker.getByText(new RegExp(`^${escapeRe(t)}$`, 'i')).first(), `"${t}"`).toBeVisible();
  const close = picker.getByRole('button', { name: /^(close|ปิด)$/i });
  await expect.soft(close, 'ปุ่ม ✕').toBeVisible();
  await form.chooseInterest(a);
  await form.chooseInterest(b);
  const done = picker.getByRole('button', { name: /^done/i });
  await expect(done, 'มีปุ่ม "Done (n selected)"').toBeVisible();
  await expect.soft(done).toHaveText('Done (2 selected)', { useInnerText: true });
  await done.click();
  await expect(lb, 'กด Done แล้ว sheet ปิด').toBeHidden();
  await expect.soft(form.interest, 'ค่าแสดงในช่อง').toContainText(a);
  lb = await form.openInterest();
  picker = pickerOf(lb);
  await picker.getByRole('button', { name: /^(close|ปิด)$/i }).click();
  await expect(lb, 'กด ✕ แล้วปิด').toBeHidden();
});

// ---------- ส่งฟอร์ม (mock) ----------

test(...tc('GT096'), async ({ page }, testInfo) => {
  test.slow();
  const mock = await mockFormSubmit(page);
  for (const evp of EVP_LIST) {
    const { form } = await openEvp(page, testInfo, evp);
    const w = where(evp);
    await form.submit.click();
    for (const [n, f] of [['Name', form.name], ['Company Email', form.email], ['Your Interest', form.interest]] as const) {
      await expect.poll(() => form.isInvalid(f), { message: `${w}: ${n} invalid`, timeout: 3000 }).toBe(true).catch(() => expect.soft(false, `${w}: ${n} ขึ้น error`).toBe(true));
      expect.soft(await form.errorText(f), `${w}: ข้อความ error ของ ${n}`).not.toBe('');
    }
    for (const [n, f] of [['Phone', form.phone], ['Your Message', form.message]] as const) {
      expect.soft(await form.isInvalid(f), `${w}: ${n} ไม่ขึ้น error`).toBe(false);
    }
  }
  await page.waitForTimeout(500);
  expect(mock.requests, 'ไม่มี request ส่งออก').toEqual([]);
});

test(...tc('GT097'), async ({ page }, testInfo) => {
  test.slow();
  const mock = await mockFormSubmit(page);
  for (const evp of EVP_SINGLE) {
    const { form } = await openEvp(page, testInfo, evp);
    const w = where(evp);
    const choice = evp.options[1].label;
    await fillEvp(form, [choice]);
    const before = mock.requests.length;
    await form.submit.click();
    if (!(await reachedMock(mock, before, w))) continue;
    const req = mock.requests[mock.requests.length - 1];
    for (const v of [TEST_USER.name, TEST_USER.email, TEST_USER.phone, TEST_USER.message]) expect.soft(req.body ?? '', `${w}: payload มี "${v}"`).toContain(v);
    const interest = field(req.json, /interest/i);
    expect.soft(typeof interest?.[1], `${w}: interest เป็น string`).toBe('string');
    expect.soft(interest?.[1], `${w}: interest = ตัวเลือกที่เลือก`).toBe(choice);
    expect.soft(String(field(req.json, /source/i)?.[1] ?? ''), `${w}: source = หน้านี้`).toMatch(evp.source);
  }
});

test(...tc('GT098'), async ({ page }, testInfo) => {
  const evp = EVP_FORMS.tech;
  const mock = await mockFormSubmit(page);
  const { form } = await openEvp(page, testInfo, evp);
  const picked = [evp.options[0].label, evp.options[2].label];
  await fillEvp(form, picked);
  await form.submit.click();
  expect(await reachedMock(mock, 0, where(evp)), NO_REQUEST_MESSAGE).toBe(true);
  const req = mock.requests[0];
  const interests = field(req.json, /interest/i)?.[1];
  expect.soft(Array.isArray(interests), 'interests เป็น array').toBe(true);
  expect.soft([...((interests as string[]) ?? [])].sort(), 'มีทุกข้อที่เลือก').toEqual([...picked].sort());
  expect.soft(String(field(req.json, /source/i)?.[1] ?? ''), 'source = หน้า Tech').toMatch(evp.source);
});

test(...tc('GT099'), async ({ page }, testInfo) => {
  test.slow();
  const mock = await mockFormSubmit(page, { status: 200 });
  for (const evp of EVP_LIST) {
    const { root, form } = await openEvp(page, testInfo, evp);
    const w = where(evp);
    await fillEvp(form, [evp.options[0].label]);
    const before = mock.requests.length;
    await form.submit.click();
    if (!(await reachedMock(mock, before, w))) continue;
    await expect.soft(root.getByText(`Thank you, ${TEST_USER.firstName}!`, { exact: true }), `${w}: สถานะ Success`).toBeVisible();
  }
});

test(...tc('GT100'), async ({ page }, testInfo) => {
  test.slow();
  const mock = await mockFormSubmit(page, { status: 500 });
  for (const evp of EVP_LIST) {
    const { form } = await openEvp(page, testInfo, evp);
    const w = where(evp);
    await fillEvp(form, [evp.options[0].label]);
    const filled = await form.values();
    const before = mock.requests.length;
    await form.submit.click();
    await expect.soft(form.alert, `${w}: กรอบแจ้งเตือน role="alert"`).toBeVisible();
    await expect.soft(form.alert, `${w}: ข้อความ Send Failed`).toContainText(FAILED_TITLE);
    expect.soft(await form.values(), `${w}: ข้อมูลที่กรอกยังอยู่`).toEqual(filled);
    await reachedMock(mock, before, w);
  }
});
