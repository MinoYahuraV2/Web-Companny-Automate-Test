import { test } from './base';
import { getCase, loadCases, type TestCase } from '../utils/cases';

type Details = { tag: string[]; annotation: { type: string; description: string }[] };

/**
 * สร้างชื่อเทสและ tag จากรหัสเคสใน CSV
 *   const tc = caseMeta('menu');
 *   test(...tc('MN001'), async ({ page }) => { ... });
 * ชื่อเทสและ tag (@MN001, @automate/@manual/@visual, ขนาดจอ, @assumption) มาจาก CSV
 * ถ้า CSV เปลี่ยนเคสเป็น manual/visual เทสจะ SKIP เอง
 */
export function caseMeta(page: string): (id: string) => [string, Details] {
  return (id: string) => {
    const c = getCase(page, id);
    return [c.title, { tag: c.tags, annotation: annotations(c) }];
  };
}

/** เคส manual / visual ของหน้านั้น (อยู่ใน CSV แต่ไม่มีโค้ดเทส) ประกาศไว้ให้ครบรหัส แล้ว SKIP */
export function declareNonAutomated(page: string): void {
  for (const c of loadCases(page).values()) {
    if (c.type === 'automate') continue;
    test(c.title, { tag: c.tags, annotation: annotations(c) }, async () => {});
  }
}

function annotations(c: TestCase) {
  return [{ type: 'expected', description: c.expected }];
}
