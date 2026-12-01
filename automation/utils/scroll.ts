import type { Page } from '@playwright/test';

/** รอให้หน้าหยุดเลื่อน (scrollY ไม่เปลี่ยน 3 รอบติดกัน) ใช้หลังคลิกลิงก์ anchor ที่ smooth scroll */
export async function waitForScrollEnd(page: Page, timeoutMs = 5000): Promise<number> {
  const start = Date.now();
  let last = -1;
  let stable = 0;
  while (Date.now() - start < timeoutMs) {
    const y = await page.evaluate(() => window.scrollY);
    stable = y === last ? stable + 1 : 0;
    if (stable >= 3) return y;
    last = y;
    await page.waitForTimeout(100);
  }
  return last;
}

export async function scrollY(page: Page): Promise<number> {
  return page.evaluate(() => window.scrollY);
}

export async function scrollToY(page: Page, y: number): Promise<number> {
  await page.evaluate((v) => window.scrollTo({ top: v, behavior: 'instant' as ScrollBehavior }), y);
  return waitForScrollEnd(page, 2000);
}

/** ระยะจากขอบบน viewport ถึงขอบบนของ element id (ไม่มี element = null) */
export async function anchorTop(page: Page, id: string): Promise<number | null> {
  return page.evaluate((i) => {
    const el = document.getElementById(i);
    return el ? el.getBoundingClientRect().top : null;
  }, id);
}

/**
 * สถานะ body scroll lock
 * ตรวจจาก computed style แทนการลอง scroll เพราะ mobile WebKit ใช้ mouse.wheel ไม่ได้
 * และการ scroll ด้วย script ยังเลื่อนหน้าได้แม้มี overflow:hidden
 */
export async function scrollLockState(page: Page): Promise<{ locked: boolean; html: string; body: string; bodyPosition: string }> {
  return page.evaluate(() => {
    const h = getComputedStyle(document.documentElement);
    const b = getComputedStyle(document.body);
    const hidden = (v: string) => v === 'hidden' || v === 'clip';
    const html = `${h.overflow}/${h.overflowY}`;
    const body = `${b.overflow}/${b.overflowY}`;
    const locked = hidden(h.overflowY) || hidden(b.overflowY) || b.position === 'fixed';
    return { locked, html, body, bodyPosition: b.position };
  });
}

/** ใส่ตัวแปรใน window เพื่อตรวจว่าไม่มีการโหลดหน้าใหม่ (ถ้าโหลดใหม่ ค่าจะหาย) */
export async function markDocument(page: Page): Promise<void> {
  await page.evaluate(() => {
    (window as unknown as { __qaMarker: number }).__qaMarker = 1;
  });
}

export async function documentMarked(page: Page): Promise<boolean> {
  return page.evaluate(() => (window as unknown as { __qaMarker?: number }).__qaMarker === 1);
}
