import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { ContactForm } from './components/ContactForm';

/**
 * หน้า Home: แต่ละส่วนหาด้วย region + ชื่อหัวข้อ (EN) แล้วสำรองด้วย id ของ section
 * (id เป็นค่าที่เว็บตั้งเอง ไม่ใช่ class ของ Tailwind ใช้ได้ทั้ง EN และ TH)
 */
export class HomePage extends BasePage {
  readonly path = '/en/';

  constructor(page: Page) {
    super(page);
  }

  private section(id: string, enName?: string): Locator {
    const byId = this.page.locator(`section[id="${id}"]`);
    return enName ? this.page.getByRole('region', { name: enName, exact: true }).or(byId).first() : byId.first();
  }

  get hero(): Locator {
    return this.page.locator('main > section').first();
  }

  /** รูป hero (img จริง หรือ element role=img) */
  get heroImage(): Locator {
    return this.hero.getByRole('img').first();
  }

  get stats(): Locator {
    return this.section('stats');
  }

  get statLabels(): Locator {
    return this.stats.getByRole('term').or(this.stats.locator('dt'));
  }

  get statValues(): Locator {
    return this.stats.getByRole('definition').or(this.stats.locator('dd'));
  }

  get about(): Locator {
    return this.section('about', 'At EVENTPASS GROUP');
  }

  get businessUnits(): Locator {
    return this.section('business-units');
  }

  get buCards(): Locator {
    return this.businessUnits.getByRole('listitem');
  }

  get solutions(): Locator {
    return this.section('solutions', 'Our Solution for Event');
  }

  get customers(): Locator {
    return this.section('customers', 'Our Trust Customer');
  }

  get support(): Locator {
    return this.section('support', 'Eventpass Support');
  }

  get partners(): Locator {
    return this.section('partners', 'Our Trust Partner');
  }

  get contact(): Locator {
    return this.section('contact', 'A complete solution for your events');
  }

  get contactForm(): ContactForm {
    return new ContactForm(this.page, this.contact);
  }

  /** dialog Get in Touch (popup) */
  get getInTouchDialog(): Locator {
    return this.page.getByRole('dialog').filter({ has: this.page.getByRole('heading', { name: /get in touch|ปรึกษา|ติดต่อ/i }) }).first();
  }
}
