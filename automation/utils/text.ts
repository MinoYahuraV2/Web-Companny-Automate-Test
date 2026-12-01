import type { Locator } from '@playwright/test';

/** ยุบช่องว่าง / ขึ้นบรรทัดใหม่ให้เหลือช่องว่างเดียว */
export function norm(s: string | null | undefined): string {
  return (s ?? '').replace(/\s+/g, ' ').trim();
}

/** ข้อความที่แสดงจริง (innerText) แบบยุบช่องว่าง */
export async function shownText(locator: Locator): Promise<string> {
  return norm(await locator.innerText());
}

export async function shownTexts(locator: Locator): Promise<string[]> {
  return (await locator.allInnerTexts()).map(norm);
}

/** ชื่อที่เข้าถึงได้แบบง่าย: aria-label > alt > ข้อความ */
export async function simpleName(locator: Locator): Promise<string> {
  return locator.evaluate((el) =>
    (el.getAttribute('aria-label') || el.getAttribute('alt') || (el as HTMLElement).innerText || '').replace(/\s+/g, ' ').trim(),
  );
}

export function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
}
