# NOTES – สิ่งที่ค้าง / คำถามถึงทีม (อัปเดต 2026-12-01)

## ยังไม่มี URL เว็บจาก dev
- สถานะ: รอ dev
- ต้องการ: URL ของ environment ที่ใช้ทดสอบ (เช่น dev / staging) และข้อมูลว่าต้อง login หรือไม่
- ผลกระทบ: ยังรันเทสที่เปิดเว็บไม่ได้ ตอนนี้เคสพวกนี้ SKIP พร้อมเหตุผล "ยังไม่ได้ตั้ง BASE_URL"

## ตั้งโครงโปรเจกต์ (2026-12-01)
- Tech stack: Playwright Test (TypeScript), Chromium + WebKit
- เทสตัวอย่าง `tests/smoke/smoke.spec.ts` (4 เคส × 5 project = 20): ผ่าน 15, ข้าม 5 (เคสเปิดหน้าแรก รอ BASE_URL)

### ขนาดจอและ browser (projects ใน playwright.config.ts)
| project | browser | ขนาด | ที่มาของความกว้าง |
|---|---|---|---|
| desktop | Chromium | 1512 x 982 | Figma `menu.png` Dev Notes: "Desktop (1512) · Mega menu" |
| tablet-chromium / tablet-webkit | Chromium / WebKit | 834 x 1194 | Figma `menu.png` Dev Notes: "Tablet (834) · Dropdown panel" |
| mobile-chromium / mobile-webkit | Chromium / WebKit | 390 x 844 | Figma `menu.png` Dev Notes: "Mobile (390) · Full-screen menu" |

- Figma ระบุแค่ความกว้าง ความสูงเลือกตามอุปกรณ์ที่กว้างเท่ากัน: MacBook Pro 14" (1512x982), iPad Pro 11" (834x1194), iPhone 14 (390x844)
- tablet / mobile เปิด `isMobile` และ `hasTouch` ทั้ง Chromium และ WebKit
- WebKit บน Windows รองรับ `isMobile` ไม่ต้องปรับอะไร ทดสอบแล้วว่า `window.innerWidth/innerHeight` ตรงกับขนาดที่ตั้ง (WebKit 27.2, Playwright 1.65.1) ข้อที่ไม่รองรับ `isMobile` คือ Firefox ซึ่งโปรเจกต์นี้ไม่ได้ใช้
- ข้อควรรู้เมื่อเปิด `isMobile`: หน้าที่ไม่มี `<meta name="viewport" content="width=device-width">` จะจัดหน้ากว้าง 980px เหมือนมือถือจริง ถ้าเว็บ dev ลืมใส่ meta นี้ เทสบน tablet / mobile จะเห็นหน้าแบบ desktop ย่อส่วน (เป็นบั๊กของเว็บ ควรมีเคสตรวจ)
- WebKit ของ Playwright ไม่ใช่ Safari จริง (ไม่มี Safari เฉพาะ iOS เช่นแถบที่อยู่ที่ยุบได้) ยังต้องมีเคส manual บนเครื่องจริงถ้าทีมต้องการ

### ค่าคาดหวังที่ได้จาก Figma แล้ว
- `testdata/menu.ts`: ลิงก์เมนู Solution for Event 4 หมวด ตามตาราง Link map ใน `figma/menu.png` (ยังไม่ได้เทียบกับเว็บจริง)
- Dev Notes ใน `figma/menu.png` มีพฤติกรรมเมนูที่ใช้เขียนเคสได้ เช่น ปิดเมื่อกด Esc, mouse leave ~200ms, body scroll lock บนมือถือ, scroll-margin-top 96px / 80px, `aria-expanded` + `role="region"`

## ไฟล์ Figma
- คัดลอกจาก `C:\Users\Asus\Documents\Web Companny Figma\` มาที่ `figma/` และเปลี่ยนชื่อ ไฟล์ต้นฉบับยังอยู่ครบ
- ขนาดไฟล์ทั้งหมดราว 150 MB (ไฟล์ใหญ่สุด about-us.png 22 MB)
- `figma/` ไม่อยู่ใน git และไม่ใช้ Git LFS ต้นฉบับอยู่ในไฟล์ Figma ของทีม และที่ `C:\Users\Asus\Documents\Web Companny Figma\` (ตารางชื่อไฟล์ใน README.md)
- 2026-12-01: ลบ `docs/figma/` ชุดเดิมแล้ว (เทียบ hash ทั้ง 14 ไฟล์ว่ามีใน `figma/` ครบก่อนลบ) และลบ `docs/testcases/` ที่มีแค่ .gitkeep (ใช้ `testcases/` ที่ root)
