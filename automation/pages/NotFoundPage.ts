import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * หน้า 404 (Page not found)
 * locator: role + ชื่อที่เห็นบนจอ แล้วมีตัวสำรองเป็นข้อความ / CSS ที่ไม่ผูกกับ class
 */
export class NotFoundPage extends BasePage {
  constructor(page: Page, readonly path = '/en/this-page-does-not-exist') {
    super(page);
  }

  get main(): Locator {
    return this.page.getByRole('main').or(this.page.locator('main')).first();
  }

  get heading(): Locator {
    return this.main.getByRole('heading', { level: 1 }).or(this.main.locator('h1')).first();
  }

  get code(): Locator {
    return this.main.getByText('404', { exact: true }).first();
  }

  get description(): Locator {
    return this.main.getByText(/the page you're looking for/i).first();
  }

  get chipsIntro(): Locator {
    return this.main.getByText('Or explore our solutions', { exact: true }).first();
  }

  get backToHome(): Locator {
    return this.main.getByRole('link', { name: /^back to home$/i }).or(this.main.locator('a', { hasText: /^back to home$/i })).first();
  }

  get contactUs(): Locator {
    return this.main.getByRole('link', { name: /^contact us$/i }).or(this.main.locator('a', { hasText: /^contact us$/i })).first();
  }

  chip(label: string): Locator {
    return this.main.getByRole('link', { name: label, exact: true }).or(this.main.locator('a', { hasText: label })).first();
  }
}
