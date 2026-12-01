import type { Page, Response, TestInfo } from '@playwright/test';
import { localePath, type Lang } from '../testdata/routes';
import { unbuiltReason } from '../testdata/unbuilt-routes';

/** ข้อความของ cookie banner (UAT 2026-12-01) */
export const COOKIE_BANNER = {
  region: { en: 'We value your privacy' },
  rejectAll: { en: 'Reject all' },
  acceptAll: { en: 'Accept all' },
  settings: { en: 'Cookie Settings' },
} as const;

/**
 * ปิด cookie banner ถ้ายังขึ้นอยู่ (fallback ถ้า consent ที่ตั้งล่วงหน้าใช้ไม่ได้)
 * ไม่ทำอะไรถ้าไม่มี banner
 */
export async function dismissCookieBanner(page: Page): Promise<void> {
  const reject = page
    .getByRole('region', { name: COOKIE_BANNER.region.en })
    .getByRole('button', { name: COOKIE_BANNER.rejectAll.en })
    .or(page.getByRole('button', { name: COOKIE_BANNER.rejectAll.en, exact: true }));
  if (await reject.first().isVisible().catch(() => false)) {
    await reject.first().click();
  }
}

/** SKIP เคสถ้า path เป็นหน้าที่ยังไม่พัฒนา (testdata/unbuilt-routes.ts) */
export function skipIfUnbuilt(testInfo: TestInfo, ...paths: string[]): void {
  for (const p of paths) {
    const reason = unbuiltReason(p);
    testInfo.skip(reason !== undefined, reason);
  }
}

/**
 * เปิดหน้าตาม route ที่ไม่มีภาษา เช่น gotoRoute(page, '/about-us')
 * - SKIP ถ้าเป็นหน้าที่ยังไม่พัฒนา
 * - รอโหลดเสร็จ และปิด cookie banner ถ้ายังขึ้น
 */
export async function gotoRoute(
  page: Page,
  testInfo: TestInfo,
  route: string,
  opts: { lang?: Lang; keepBanner?: boolean } = {},
): Promise<Response | null> {
  skipIfUnbuilt(testInfo, route);
  const response = await page.goto(localePath(route, opts.lang ?? 'en'), { waitUntil: 'load' });
  if (!opts.keepBanner) await dismissCookieBanner(page);
  return response;
}

/** ตัด / ท้าย path ก่อน hash ออก เพื่อ assert แบบไม่สนใจ slash ท้าย */
export function normalizePath(pathOrUrl: string): string {
  const u = new URL(pathOrUrl, 'http://x');
  const p = u.pathname.replace(/\/+$/, '') || '/';
  return p + u.search + u.hash;
}

/** RegExp สำหรับ expect(page).toHaveURL(): path ตรงกัน โดย / ท้ายมีหรือไม่มีก็ได้ */
export function urlPattern(expectedPath: string): RegExp {
  const u = new URL(expectedPath, 'http://x');
  const p = (u.pathname.replace(/\/+$/, '') || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const hash = u.hash.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`^[a-z]+://[^/]+${p}/?${u.search.replace(/\?/g, '\\?')}${hash}$`);
}
