import type { Page, Response } from '@playwright/test';

/**
 * Page Object ฐาน: locator ของแต่ละหน้าเขียนไว้ในคลาสของหน้านั้น (pages/<Page>.ts)
 * ไม่แยกโฟลเดอร์ locators เพราะ Playwright locator ผูกกับ page และอ่านง่ายกว่าเมื่ออยู่ที่เดียวกัน
 * ลำดับการเลือก locator: getByRole / getByLabel / getByText ก่อน แล้วค่อย data-testid หรือ CSS
 */
export abstract class BasePage {
  /** path ของหน้า เช่น '/', '/about-us' (รอ dev ยืนยัน route) */
  abstract readonly path: string;

  constructor(protected readonly page: Page) {}

  async open(): Promise<Response | null> {
    return this.page.goto(this.path);
  }
}
