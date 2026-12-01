import { ROUTES, routeOf } from './routes';

/**
 * หน้าที่ยังไม่ได้พัฒนาบน UAT (ตอบ 404)
 * ที่มา: Lark 2026-12-01 — Tech อยู่ระหว่างทำ, Platform และ Media ยังไม่เริ่ม
 * เคสที่ต้องไปหน้าเหล่านี้จะ SKIP เอง เมื่อหน้าเสร็จให้ลบออกจากรายการ แล้วเคสจะกลับมารัน
 */
export const UNBUILT_ROUTES: ReadonlyArray<{ route: string; reason: string }> = [
  { route: ROUTES.solutionPlatform, reason: 'หน้ายังไม่พัฒนา (Lark 2026-12-01)' },
  { route: ROUTES.solutionMedia, reason: 'หน้ายังไม่พัฒนา (Lark 2026-12-01)' },
  { route: ROUTES.solutionTech, reason: 'หน้ายังไม่พัฒนา (Lark 2026-12-01)' },
];

/** คืนเหตุผลถ้า path (มีหรือไม่มี /en/, hash ก็ได้) เป็นหน้าที่ยังไม่พัฒนา */
export function unbuiltReason(pathOrUrl: string): string | undefined {
  const route = routeOf(pathOrUrl);
  const hit = UNBUILT_ROUTES.find((u) => u.route === route);
  return hit ? `${hit.reason}: ${hit.route}` : undefined;
}

export function isUnbuilt(pathOrUrl: string): boolean {
  return unbuiltReason(pathOrUrl) !== undefined;
}
