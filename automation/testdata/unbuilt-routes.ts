import { routeOf } from './routes';

/**
 * หน้าที่ยังไม่ได้พัฒนาบน UAT (ตอบ 404)
 * ประวัติ: 2026-12-01 Platform, Media, Tech ยังตอบ 404 (Lark) → 2026-12-08 ทุกหน้าตอบ 200 แล้ว เอาออกจากรายการ
 * เคสที่ต้องไปหน้าในรายการนี้จะ SKIP เอง เมื่อหน้าเสร็จให้ลบออก แล้วเคสจะกลับมารัน
 */
export const UNBUILT_ROUTES: ReadonlyArray<{ route: string; reason: string }> = [];

/** คืนเหตุผลถ้า path (มีหรือไม่มี /en/, hash ก็ได้) เป็นหน้าที่ยังไม่พัฒนา */
export function unbuiltReason(pathOrUrl: string): string | undefined {
  const route = routeOf(pathOrUrl);
  const hit = UNBUILT_ROUTES.find((u) => u.route === route);
  return hit ? `${hit.reason}: ${hit.route}` : undefined;
}

export function isUnbuilt(pathOrUrl: string): boolean {
  return unbuiltReason(pathOrUrl) !== undefined;
}
