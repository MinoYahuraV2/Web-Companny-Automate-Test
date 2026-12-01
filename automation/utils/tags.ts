/**
 * Tag ที่ใช้ในโปรเจกต์ (แนวเดียวกับ C:\Jobs)
 * ใส่ในเทสแบบ: test('...', { tag: [Tag.automate, '@HM001'] }, async ...)
 * รหัสเคสใช้เป็น tag ตรง ๆ เช่น '@HM001' ให้ตรงกับคอลัมน์ Check list ID ใน testcases/*.csv
 */
export const Tag = {
  automate: '@automate',
  /** เคส manual: มีไว้ให้ครบตาม CSV แต่จะ SKIP เสมอ */
  manual: '@manual',
  /** ใช้ค่าคาดหวังที่ยังรอทีมยืนยัน (เช่น Figma ต่างจากเว็บ) */
  assumption: '@assumption',
  /** ต้องมีข้อมูลเฉพาะบนเว็บ ถ้าไม่มีให้ SKIP เอง */
  needsData: '@needs-data',
  /** เคสที่กดส่งฟอร์มจริง จะรันเมื่อ ALLOW_SUBMIT=yes */
  submit: '@submit',
  smoke: '@smoke',
} as const;

/** รูปแบบรหัสเคส เช่น HM001, MN012 */
export const CASE_ID_PATTERN = /^@[A-Z]{2,3}\d{3}$/;
