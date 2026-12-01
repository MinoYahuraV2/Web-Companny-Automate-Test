import type { Locator, Page, TestInfo } from '@playwright/test';

/**
 * WebKit (Safari) ไม่ Tab ไปที่ลิงก์โดยค่าเริ่มต้น เคสที่ตรวจลำดับ Tab ผ่านลิงก์ให้ SKIP บน WebKit
 * (ตรวจบน UAT 2026-12-01: กด Tab บน webkit ข้ามลิงก์ทั้งหมด ไปเฉพาะปุ่มและช่องกรอก)
 */
export function skipTabOrderOnWebKit(testInfo: TestInfo): void {
  testInfo.skip(
    testInfo.project.use.browserName === 'webkit',
    'WebKit ไม่ Tab ไปที่ลิงก์โดยค่าเริ่มต้น (พฤติกรรมของ Safari) ตรวจลำดับ Tab บน Chromium',
  );
}

export interface FocusedInfo {
  name: string;
  tag: string;
  insideSelector: boolean;
}

/** ชื่อที่อ่านได้ของ element ที่ focus อยู่ (aria-label > ข้อความ > tag) */
export async function focusedInfo(page: Page, insideSelector?: string): Promise<FocusedInfo> {
  return page.evaluate((sel) => {
    const el = document.activeElement as HTMLElement | null;
    if (!el || el === document.body) return { name: '', tag: 'BODY', insideSelector: false };
    const name = (el.getAttribute('aria-label') || el.innerText || el.getAttribute('title') || '').replace(/\s+/g, ' ').trim();
    return { name, tag: el.tagName, insideSelector: sel ? !!el.closest(sel) : false };
  }, insideSelector);
}

/** กด Tab n ครั้ง แล้วคืนชื่อ element ที่ได้ focus ตามลำดับ */
export async function tabSequence(page: Page, n: number, insideSelector?: string): Promise<FocusedInfo[]> {
  const out: FocusedInfo[] = [];
  for (let i = 0; i < n; i++) {
    await page.keyboard.press('Tab');
    out.push(await focusedInfo(page, insideSelector));
  }
  return out;
}

/** กด Tab ไปเรื่อย ๆ จนกว่า locator จะได้ focus (คืนจำนวนครั้ง หรือ throw) */
export async function tabUntilFocused(page: Page, target: Locator, max = 40): Promise<number> {
  for (let i = 1; i <= max; i++) {
    await page.keyboard.press('Tab');
    if (await target.evaluate((el) => el === document.activeElement).catch(() => false)) return i;
  }
  throw new Error(`กด Tab ${max} ครั้งแล้วยังไม่ถึง ${target}`);
}

export async function isFocused(locator: Locator): Promise<boolean> {
  return locator.evaluate((el) => el === document.activeElement);
}
