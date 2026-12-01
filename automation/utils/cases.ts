import path from 'node:path';
import { readCsvObjects, TESTCASES_DIR } from './csv';
import { Tag } from './tags';

/**
 * อ่าน Test Case จาก testcases/testcases_<page>.csv (QA+BA เป็นเจ้าของไฟล์)
 * ชื่อเทส, tag ประเภท, tag ขนาดจอ และ @assumption มาจาก CSV ทั้งหมด
 * เมื่อ QA แก้ CSV เทสจะได้ค่าใหม่เองโดยไม่ต้องแก้โค้ด
 */
export type CaseType = 'automate' | 'manual' | 'visual';
export type ViewportTag = typeof Tag.desktop | typeof Tag.tablet | typeof Tag.mobile;

export interface TestCase {
  id: string;
  description: string;
  expected: string;
  type: CaseType;
  /** ว่าง = ทุกขนาดจอ */
  viewports: ViewportTag[];
  assumption: boolean;
  /** Expected มีป้าย "[หน้ายังไม่พัฒนา ...]" */
  unbuiltLabel: boolean;
  tags: string[];
  title: string;
}

const VIEWPORT_TAG: Record<string, ViewportTag> = {
  desktop: Tag.desktop,
  tablet: Tag.tablet,
  mobile: Tag.mobile,
};

const cache = new Map<string, Map<string, TestCase>>();

export function loadCases(page: string): Map<string, TestCase> {
  const hit = cache.get(page);
  if (hit) return hit;
  const file = path.join(TESTCASES_DIR, `testcases_${page}.csv`);
  const map = new Map<string, TestCase>();
  for (const row of readCsvObjects(file)) {
    const id = row['Check list ID'];
    if (!id) continue;
    const type = row['Type Test'].toLowerCase() as CaseType;
    if (!['automate', 'manual', 'visual'].includes(type)) {
      throw new Error(`${file}: ${id} มี Type Test ที่ไม่รู้จัก "${row['Type Test']}"`);
    }
    const vpRaw = row['Viewport'].split(',').map((v) => v.trim().toLowerCase()).filter(Boolean);
    const viewports = vpRaw.includes('all') ? [] : vpRaw.map((v) => {
      const t = VIEWPORT_TAG[v];
      if (!t) throw new Error(`${file}: ${id} มี Viewport ที่ไม่รู้จัก "${v}"`);
      return t;
    });
    const expected = row['Expected Result'];
    const assumption = /\[assumption/i.test(expected) || /\[assumption/i.test(row['Case Desciption']);
    const tags = [`@${id}`, `@${type}`, ...viewports];
    if (assumption) tags.push(Tag.assumption);
    map.set(id, {
      id,
      description: row['Case Desciption'],
      expected,
      type,
      viewports,
      assumption,
      unbuiltLabel: /\[หน้ายังไม่พัฒนา/.test(expected),
      tags,
      title: `${id} ${row['Case Desciption']}`,
    });
  }
  cache.set(page, map);
  return map;
}

export function getCase(page: string, id: string): TestCase {
  const c = loadCases(page).get(id);
  if (!c) throw new Error(`ไม่พบ ${id} ใน testcases_${page}.csv`);
  return c;
}
