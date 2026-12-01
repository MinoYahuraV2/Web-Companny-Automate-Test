/**
 * Smoke: ยืนยันว่าโครงโปรเจกต์รันได้
 * - กลุ่มแรกไม่เปิดเว็บ (ไม่ใช้ page) รันได้แม้ยังไม่มี BASE_URL
 * - เคสสุดท้ายเปิดหน้าแรก จะ SKIP จนกว่าจะตั้ง BASE_URL
 */
import { test, expect } from '../../fixtures/base';
import { Tag } from '../../utils/tags';
import { VIEWPORTS, viewportNameOf } from '../../utils/viewports';
import { SOLUTION_MENU } from '../../testdata/menu';

test.describe('Smoke: โครงโปรเจกต์', { tag: Tag.smoke }, () => {
  test('ขนาดจอของ project ตรงกับ Figma', async ({}, testInfo) => {
    const name = viewportNameOf(testInfo.project.name);
    expect(testInfo.project.use.viewport).toEqual(VIEWPORTS[name]);
  });

  test('เปิด browser ได้ด้วยขนาดจอของ project (ไม่ต้องมี BASE_URL)', async ({ browser }, testInfo) => {
    const { viewport, isMobile, hasTouch } = testInfo.project.use;
    const context = await browser.newContext({ viewport, isMobile, hasTouch });
    try {
      const blank = await context.newPage();
      // isMobile=true: ต้องมี meta viewport ไม่อย่างนั้น browser จัดหน้าที่กว้าง 980px แบบเว็บไม่รองรับมือถือ
      await blank.setContent('<meta name="viewport" content="width=device-width, initial-scale=1"><p>ok</p>');
      const size = await blank.evaluate(() => ({ width: window.innerWidth, height: window.innerHeight }));
      expect(size).toEqual(VIEWPORTS[viewportNameOf(testInfo.project.name)]);
    } finally {
      await context.close();
    }
  });

  test('ค่าคาดหวังเมนู Solution มี 4 หมวด และลิงก์อยู่ใต้ /solutions/', async () => {
    expect(SOLUTION_MENU.map((g) => g.heading)).toEqual([
      'Platform for Event',
      'Service for Event',
      'Media for Event',
      'Tech for Event',
    ]);
    for (const group of SOLUTION_MENU) {
      for (const link of [group.explore, ...group.items]) {
        expect(link.href, link.label).toMatch(/^\/solutions\/(platform|service|media|tech)(#[a-z-]+)?$/);
      }
    }
  });

  test('เปิดหน้าแรกได้ (ต้องมี BASE_URL)', async ({ page }) => {
    const response = await page.goto('/');
    expect(response?.ok(), `HTTP ${response?.status()}`).toBeTruthy();
  });
});
