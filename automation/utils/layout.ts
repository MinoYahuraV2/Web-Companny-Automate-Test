import type { Locator, Page } from '@playwright/test';

/**
 * helper ตรวจตำแหน่งและ layout จาก boundingBox
 * ค่า tolerance เป็น px
 */
export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

export async function boxOf(locator: Locator): Promise<Box> {
  await locator.waitFor({ state: 'visible' });
  const box = await locator.boundingBox();
  if (!box) throw new Error(`ไม่มี boundingBox (element ไม่แสดงผล): ${locator}`);
  return box;
}

export async function boxesOf(locators: Locator[]): Promise<Box[]> {
  const out: Box[] = [];
  for (const l of locators) out.push(await boxOf(l));
  return out;
}

/** ทุกกล่องอยู่แถวเดียวกัน (y ต่างกันไม่เกิน tol) */
export function sameRow(boxes: Box[], tol = 2): boolean {
  return boxes.every((b) => Math.abs(b.y - boxes[0].y) <= tol);
}

/** ทุกกล่องอยู่คอลัมน์เดียวกัน (x ต่างกันไม่เกิน tol) */
export function sameColumn(boxes: Box[], tol = 2): boolean {
  return boxes.every((b) => Math.abs(b.x - boxes[0].x) <= tol);
}

/** เรียงซ้ายไปขวา (x เพิ่มขึ้นตามลำดับ) */
export function leftToRight(boxes: Box[]): boolean {
  return boxes.every((b, i) => i === 0 || b.x > boxes[i - 1].x);
}

/** เรียงบนลงล่าง (y เพิ่มขึ้นตามลำดับ) */
export function topToBottom(boxes: Box[]): boolean {
  return boxes.every((b, i) => i === 0 || b.y > boxes[i - 1].y);
}

/** ลำดับการอ่าน: ถัดไปอยู่แถวล่าง หรือแถวเดียวกันแต่อยู่ขวา */
export function readingOrder(boxes: Box[], tol = 2): boolean {
  return boxes.every((b, i) => {
    if (i === 0) return true;
    const p = boxes[i - 1];
    return b.y > p.y + tol || (Math.abs(b.y - p.y) <= tol && b.x > p.x);
  });
}

/** จำนวนคอลัมน์ของกริด (นับค่า x ที่ต่างกัน) */
export function columnCount(boxes: Box[], tol = 2): number {
  const xs: number[] = [];
  for (const b of boxes) if (!xs.some((x) => Math.abs(x - b.x) <= tol)) xs.push(b.x);
  return xs.length;
}

/** a อยู่ภายใน b ทั้งหมด */
export function inside(a: Box, b: Box, tol = 1): boolean {
  return a.x >= b.x - tol && a.y >= b.y - tol && a.x + a.width <= b.x + b.width + tol && a.y + a.height <= b.y + b.height + tol;
}

/** หน้าไม่มี horizontal scroll */
export async function horizontalOverflow(page: Page): Promise<{ scrollWidth: number; clientWidth: number }> {
  return page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
}

/** element ที่จุดกึ่งกลางของ locator คือตัวมันเองหรือลูกของมัน (ไม่มีอะไรทับ) */
export async function isNotCovered(locator: Locator): Promise<boolean> {
  return locator.evaluate((el) => {
    const r = el.getBoundingClientRect();
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return !!hit && (hit === el || el.contains(hit));
  });
}

/** ขนาด viewport ปัจจุบัน */
export async function viewportSize(page: Page): Promise<{ width: number; height: number }> {
  return page.evaluate(() => ({ width: window.innerWidth, height: window.innerHeight }));
}
