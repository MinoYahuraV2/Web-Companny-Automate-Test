import { expect, type Locator, type Page } from '@playwright/test';
import { CONTACT_FORM } from '../../testdata/contact-form';

/**
 * ฟอร์มติดต่อ (Name, Company Email, Country code + Phone, Your Interest, Your Message)
 * หน้า Home มีฟอร์มนี้ 2 ตัว (popup Get in Touch กับฟอร์มในหน้า) จึงต้องระบุ container เสมอ
 * - Country code เป็น native <select>
 * - Your Interest เป็น custom combobox (button role=combobox + listbox)
 * - input[name=website] ที่ซ่อนอยู่เป็น honeypot กันสแปม ห้ามกรอก
 */
export class ContactForm {
  constructor(private readonly page: Page, readonly root: Locator) {}

  get form(): Locator {
    return this.root.locator('form').first();
  }

  get name(): Locator {
    return this.form.getByRole('textbox', { name: CONTACT_FORM.labels.name, exact: true }).or(this.form.locator('input[name="name"]')).first();
  }

  get email(): Locator {
    return this.form.getByRole('textbox', { name: CONTACT_FORM.labels.email, exact: true }).or(this.form.locator('input[name="email"]')).first();
  }

  get countryCode(): Locator {
    return this.form.getByRole('combobox', { name: 'Country code' }).or(this.form.locator('select[name="countryCode"]')).first();
  }

  get phone(): Locator {
    return this.form.getByRole('textbox', { name: CONTACT_FORM.labels.phone, exact: true }).or(this.form.locator('input[name="phone"]')).first();
  }

  get interest(): Locator {
    return this.form
      .getByRole('combobox', { name: CONTACT_FORM.labels.interest })
      .or(this.form.locator('button[role="combobox"]'))
      .first();
  }

  get message(): Locator {
    return this.form.getByRole('textbox', { name: CONTACT_FORM.labels.message, exact: true }).or(this.form.locator('textarea[name="message"]')).first();
  }

  get submit(): Locator {
    return this.form.getByRole('button', { name: /send message/i }).or(this.form.locator('button[type="submit"]')).first();
  }

  get alert(): Locator {
    return this.root.getByRole('alert').filter({ hasText: /\S/ }).first();
  }

  /** honeypot (ห้ามกรอก) */
  get honeypot(): Locator {
    return this.form.locator('input[name="website"]');
  }

  /** ช่องตามลำดับที่แสดง */
  fields(): Locator[] {
    return [this.name, this.email, this.phone, this.interest, this.message];
  }

  async listbox(): Promise<Locator> {
    const id = await this.interest.getAttribute('aria-controls');
    return id ? this.page.locator(`[id="${id}"]`) : this.page.getByRole('listbox').first();
  }

  async openInterest(): Promise<Locator> {
    if ((await this.interest.getAttribute('aria-expanded')) !== 'true') await this.interest.click();
    // คลิกครั้งแรกอาจโดนจังหวะที่ช่องก่อนหน้า blur แล้ว layout ขยับ (ข้อความ error ขึ้น) ลองซ้ำ 1 ครั้ง
    if (!(await expect(this.interest).toHaveAttribute('aria-expanded', 'true', { timeout: 1500 }).then(() => true, () => false))) {
      await this.interest.click();
    }
    await expect(this.interest).toHaveAttribute('aria-expanded', 'true');
    const lb = await this.listbox();
    await expect(lb).toBeVisible();
    return lb;
  }

  async chooseInterest(label: string): Promise<void> {
    const lb = await this.openInterest();
    await lb.getByRole('option', { name: new RegExp(`^${label.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}`) }).click();
  }

  /** กรอกข้อมูลถูกต้องครบ (ไม่แตะ honeypot) */
  async fillValid(overrides: Partial<{ name: string; email: string; phone: string; message: string; interest: string }> = {}): Promise<void> {
    const v = { ...CONTACT_FORM.valid, interest: CONTACT_FORM.interestOptions[0].label, ...overrides };
    await this.name.fill(v.name);
    await this.email.fill(v.email);
    if (v.phone) await this.phone.fill(v.phone);
    await this.chooseInterest(v.interest);
    if (v.message) await this.message.fill(v.message);
  }

  /** ช่องนี้ถูกแจ้งว่าไม่ถูกต้อง (aria-invalid=true หรือ :invalid) */
  async isInvalid(field: Locator): Promise<boolean> {
    return field.evaluate((el) => el.getAttribute('aria-invalid') === 'true' || (el as HTMLInputElement).matches?.(':invalid'));
  }

  /** ข้อความ error ที่ผูกกับช่องด้วย aria-describedby */
  async errorText(field: Locator): Promise<string> {
    return field.evaluate((el) =>
      (el.getAttribute('aria-describedby') ?? '')
        .split(/\s+/)
        .map((id) => document.getElementById(id)?.innerText ?? '')
        .join(' ')
        .trim(),
    );
  }

  /** ค่าทุกช่อง (ใช้ตรวจว่าข้อมูลยังอยู่) */
  async values(): Promise<Record<string, string>> {
    return {
      name: await this.name.inputValue(),
      email: await this.email.inputValue(),
      phone: await this.phone.inputValue(),
      interest: (await this.interest.innerText()).trim(),
      message: await this.message.inputValue(),
    };
  }
}
