import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { ContactForm } from './components/ContactForm';

/** หน้า Contact Us (/en/contact/) */
export class ContactPage extends BasePage {
  readonly path = '/en/contact/';

  constructor(page: Page) {
    super(page);
  }

  get hero(): Locator {
    return this.page.locator('main > section').first();
  }

  get heroImage(): Locator {
    return this.hero.getByRole('img').first();
  }

  get intro(): Locator {
    return this.page.locator('section[id="contact-intro"]').or(this.page.getByRole('region', { name: 'Contact Us', exact: true })).first();
  }

  get main(): Locator {
    return this.page.getByRole('region', { name: 'EVENTPASS GROUP', exact: true }).or(this.page.locator('section[id="contact-main"]')).first();
  }

  get companyHeading(): Locator {
    return this.main.getByRole('heading', { level: 2 }).first();
  }

  get address(): Locator {
    return this.main.locator('address').or(this.main.getByRole('group')).first();
  }

  get map(): Locator {
    return this.main.locator('iframe').first();
  }

  get openInMaps(): Locator {
    return this.main.getByRole('link', { name: /open in maps|เปิดใน maps/i }).first();
  }

  get formHeading(): Locator {
    return this.main.getByRole('heading', { name: 'Get in Touch', exact: true });
  }

  /** card ที่มีหัวข้อ Get in Touch และฟอร์ม */
  get formCard(): Locator {
    return this.main.locator('div', { has: this.page.locator('form') }).filter({ has: this.formHeading }).last();
  }

  get form(): ContactForm {
    return new ContactForm(this.page, this.main);
  }
}
