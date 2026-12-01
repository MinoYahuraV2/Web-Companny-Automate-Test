import { UNBUILT_ROUTES } from './unbuilt-routes';

/**
 * console error ที่ยอมรับได้ (ไม่นับเป็นปัญหา)
 * แต่ละรายการต้องมีเหตุผล ถ้าสาเหตุหายแล้วให้ลบออก
 */
export interface ConsoleAllow {
  /** ข้อความ console หรือ URL ของ resource ที่ทำให้เกิด error */
  pattern: RegExp;
  reason: string;
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const CONSOLE_ALLOWLIST: ConsoleAllow[] = [
  // Next.js prefetch ลิงก์ในเมนูไปหน้าที่ยังไม่พัฒนา ทำให้ขึ้น "Failed to load resource: 404"
  ...UNBUILT_ROUTES.map((u) => ({
    pattern: new RegExp(`/(en|th)${escape(u.route)}/?(\\?|#|$)`),
    reason: `prefetch หน้าที่ยังไม่พัฒนา ${u.route}`,
  })),
];
