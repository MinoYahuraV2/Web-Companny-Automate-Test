import { expect, type Locator, type Page } from '@playwright/test';
import { ContactForm } from './ContactForm';
import { Header } from './Header';

/**
 * popup Get in Touch (native <dialog> ที่เปิดแบบ modal)
 * Desktop เปิดจากปุ่มบน Navbar, Tablet/Mobile (ต่ำกว่า 1280px) เปิดจากปุ่มในเมนู ≡
 */
export class GetInTouchDialog {
  readonly header: Header;

  constructor(private readonly page: Page) {
    this.header = new Header(page);
  }

  get root(): Locator {
    return this.page.getByRole('dialog', { name: /get in touch|ปรึกษาเรา/i }).or(this.page.locator('dialog[open]')).first();
  }

  get heading(): Locator {
    return this.root.getByRole('heading').first();
  }

  get close(): Locator {
    return this.root.getByRole('button', { name: /^(close|ปิด)$/i }).or(this.root.locator('button[aria-label]').first()).first();
  }

  get intro(): Locator {
    return this.root.locator('aside').or(this.root.getByRole('complementary')).first();
  }

  get form(): ContactForm {
    return new ContactForm(this.page, this.root);
  }

  /** ปุ่มเปิด popup ที่มองเห็นอยู่ใน Navbar หรือในเมนู ≡ */
  get opener(): Locator {
    return this.page.getByRole('button', { name: /^(get in touch|ปรึกษาเรา)$/i }).filter({ visible: true }).first();
  }

  /** เปิด popup จาก Navbar (Desktop) หรือเมนู ≡ (Tablet/Mobile) คืนปุ่มที่ใช้เปิด */
  async openFromNavbar(): Promise<Locator> {
    if (await this.header.isCollapsed()) await this.header.openMenu();
    const opener = this.opener;
    await opener.click();
    await expect(this.root).toBeVisible();
    return opener;
  }

  /** dialog เปิดแบบ modal หรือไม่ (aria-modal หรือ native :modal) */
  async isModal(): Promise<boolean> {
    return this.root.evaluate((d) => d.getAttribute('aria-modal') === 'true' || d.matches(':modal'));
  }
}
