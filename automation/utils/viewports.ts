/**
 * ขนาดจอตาม Figma (figma/menu.png กล่อง "Dev Notes · Solution for Event menu"):
 *   Desktop (1512) · Mega menu
 *   Tablet (834)   · Dropdown panel (Hamburger)
 *   Mobile (390)   · Full-screen menu (Hamburger)
 * Figma ระบุแค่ความกว้าง ความสูงเลือกจากอุปกรณ์ที่กว้างเท่านั้น (ดู NOTES.md)
 */
export const VIEWPORTS = {
  desktop: { width: 1512, height: 982 }, // MacBook Pro 14"
  tablet: { width: 834, height: 1194 }, // iPad Pro 11"
  mobile: { width: 390, height: 844 }, // iPhone 14
} as const;

export type ViewportName = keyof typeof VIEWPORTS;

/**
 * ชื่อ project ใน playwright.config.ts เป็น "<ขนาดจอ>" หรือ "<ขนาดจอ>-<browser>"
 * เช่น desktop, tablet-chromium, mobile-webkit
 */
export function viewportNameOf(projectName: string): ViewportName {
  const name = projectName.split('-')[0];
  if (!(name in VIEWPORTS)) {
    throw new Error(`ชื่อ project "${projectName}" ไม่ขึ้นต้นด้วย ${Object.keys(VIEWPORTS).join(' / ')}`);
  }
  return name as ViewportName;
}
