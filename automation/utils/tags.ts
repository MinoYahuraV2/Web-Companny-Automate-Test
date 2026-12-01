/**
 * Tag ที่ใช้ในโปรเจกต์ (แนวเดียวกับ C:\Jobs)
 * ปกติไม่ต้องใส่เอง: utils/cases.ts สร้าง tag จาก CSV ให้ (รหัสเคส, ประเภท, ขนาดจอ, @assumption)
 */
export const Tag = {
  automate: '@automate',
  /** เคส manual: มีไว้ให้ครบตาม CSV แต่จะ SKIP เสมอ */
  manual: '@manual',
  /** เคส visual: เทียบกับ Figma ด้วยตา จะ SKIP เสมอ */
  visual: '@visual',
  /** ใช้ค่าคาดหวังที่ยังรอทีมยืนยัน (เช่น Figma ต่างจากเว็บ) */
  assumption: '@assumption',
  /** ต้องมีข้อมูลเฉพาะบนเว็บ ถ้าไม่มีให้ SKIP เอง */
  needsData: '@needs-data',
  /** เคสที่กดส่งฟอร์มจริง จะรันเมื่อ ALLOW_SUBMIT=yes */
  submit: '@submit',
  smoke: '@smoke',
  /** ขนาดจอที่เคสนี้ใช้ ไม่มี tag ขนาดจอ = ทุกขนาด */
  desktop: '@desktop',
  tablet: '@tablet',
  mobile: '@mobile',
} as const;

/** รูปแบบรหัสเคส เช่น HM001, MN012 */
export const CASE_ID_PATTERN = /^@[A-Z]{2,3}\d{3}$/;
