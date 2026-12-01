/**
 * ค่าที่ใช้กับ network guard และ cookie banner
 */

/** โดเมน analytics / tracking ที่บล็อกทุกเทสเป็นค่าเริ่มต้น (ตอบ 204 แทน) */
export const ANALYTICS_HOSTS: RegExp[] = [
  /(^|\.)google-analytics\.com$/,
  /(^|\.)analytics\.google\.com$/,
  /(^|\.)googletagmanager\.com$/,
  /(^|\.)doubleclick\.net$/,
  /(^|\.)googleadservices\.com$/,
  /(^|\.)facebook\.(net|com)$/,
  /(^|\.)hotjar\.(com|io)$/,
  /(^|\.)clarity\.ms$/,
  /(^|\.)tiktok\.com$/,
  /(^|\.)analytics\.tiktok\.com$/,
  /(^|\.)linkedin\.com$/,
  /(^|\.)licdn\.com$/,
];

/** method ที่เปลี่ยนข้อมูลฝั่ง server: ถ้าไม่ได้ mock จะถูกบล็อก */
export const UNSAFE_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

/**
 * โดเมนภายนอกที่ส่ง POST ได้โดยไม่ถือว่าเป็นการส่งฟอร์ม (ปล่อยผ่าน guard)
 * ต้องมีเหตุผลทุกรายการ
 */
export const ALLOWED_UNSAFE_HOSTS: { host: RegExp; reason: string }[] = [
  // แผนที่ Google Maps (iframe หน้า Contact Us) ใช้ POST อ่านข้อมูลแผนที่ ไม่เกี่ยวกับฟอร์มของเว็บ
  { host: /(^|\.)maps\.googleapis\.com$/, reason: 'Google Maps RPC ของ iframe แผนที่' },
  { host: /(^|\.)google\.com$/, reason: 'Google Maps embed (iframe แผนที่)' },
  { host: /(^|\.)gstatic\.com$/, reason: 'Google Maps static (iframe แผนที่)' },
];

/**
 * consent ที่ตั้งไว้ก่อนเปิดหน้า เพื่อไม่ให้ cookie banner บังเนื้อหา
 * key และรูปแบบอ่านจาก UAT 2026-12-01 (localStorage หลังกด "Reject all")
 * ถ้า dev เปลี่ยนรูปแบบ fallback คือ dismissCookieBanner() กด "Reject all"
 */
export const COOKIE_CONSENT_KEY = 'cookie_consent';
export function rejectAllConsent(): string {
  return JSON.stringify({
    v: 1,
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
    updatedAt: new Date().toISOString(),
  });
}
