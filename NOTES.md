# NOTES – สิ่งที่ค้าง / คำถามถึงทีม (อัปเดต 2026-12-01)

## เว็บที่ทดสอบ (UAT)
- `BASE_URL=https://eventpass-group-uat.eventpass.biz` ตั้งใน `automation/.env` (ไม่ขึ้น git) หน้าแรก `/en/`
- ภาษาแยกด้วย prefix `/en/` และ `/th/` ทุก path ลงท้ายด้วย `/` เทสเทียบ URL แบบไม่สนใจ `/` ท้าย (`utils/navigation.ts` → `urlPattern`, `normalizePath`)
- UAT ใช้ร่วมกับทีม: `workers` ค่าเริ่มต้น 2 ปรับได้ด้วย `WORKERS`
- หน้าที่ยังไม่พัฒนา (ตอบ 404): `/en/solutions/platform/`, `/en/solutions/media/`, `/en/solutions/tech/` อยู่ใน `automation/testdata/unbuilt-routes.ts` เคสที่ไปหน้าเหล่านี้ SKIP ด้วยเหตุผล "หน้ายังไม่พัฒนา (Lark 2026-12-01)" เมื่อหน้าเสร็จให้ลบออกจากรายการ แล้วเคสจะกลับมารันเอง
- console error ที่ยอมรับได้: Next.js prefetch ลิงก์เมนูไปหน้าที่ยังไม่พัฒนา (404) อยู่ใน `testdata/console-allowlist.ts`

## Locator และ data-testid
- เว็บไม่มี `data-testid` เลย locator ใช้ลำดับ role + ชื่อที่เห็นบนจอ → label/placeholder → text → CSS ที่ไม่ผูก class ของ Tailwind ทุก locator มีตัวสำรองด้วย `.or()` (ดู `pages/components/Header.ts`)
- **แนะนำให้ dev เพิ่ม `data-testid`** อย่างน้อยที่ Navbar, mega menu panel, เมนู Hamburger, ฟอร์มติดต่อ (ทั้ง 2 ตัวที่ฟิลด์เหมือนกัน), cookie banner เพราะข้อความเปลี่ยนตามภาษา และหน้า Home มีฟอร์มที่ฟิลด์ซ้ำกัน 2 ตัว
- สถานะ active ของเมนูตรวจจาก `aria-current` หรือข้อความแบบ gradient (`background-clip: text` จาก computed style) เพราะปุ่ม "Solution for Event" ไม่มี `aria-current`

## วิธีที่เทสทำงาน (automation/)
- ชื่อเทสและ tag มาจาก `testcases/testcases_<page>.csv` ตอนรัน (`utils/cases.ts`): `@รหัสเคส`, `@automate`/`@manual`/`@visual`, `@desktop`/`@tablet`/`@mobile` (ไม่มี = ทุกขนาด), `@assumption` เมื่อ Expected มี `[assumption` ถ้า QA เปลี่ยนประเภทเคสใน CSV เทสจะเปลี่ยนตามเอง
- เทสอ่าน CSV จากโฟลเดอร์ `testcases/` ในเครื่อง ถ้า CSV ใน git ยังไม่อัปเดต ชื่อ/tag อาจไม่ตรงกับไฟล์ล่าสุดของ QA
- `fixtures/base.ts` ทำงานเองทุกเทส: network guard (บล็อก POST/PUT/PATCH/DELETE ที่ไม่ได้ mock และให้เทส FAIL), บล็อก analytics, ตั้ง consent "Reject all" ก่อนเปิดหน้า (เทส banner ใช้ `test.use({ cookieConsent: 'none' })`), เก็บ console error
- WebKit ไม่ Tab ไปที่ลิงก์โดยค่าเริ่มต้น (พฤติกรรม Safari) เคสลำดับ Tab / focus visible ที่ผ่านลิงก์จึง SKIP บน webkit และตรวจบน Chromium
- MN082–MN084 ใช้หน้า Tech / Platform ตาม CSV จึง SKIP จนกว่าหน้าจะเสร็จ

## ผลรันบน UAT 2026-12-01 (Menu + 404)
บั๊กที่น่าจะเป็น (ยังไม่ได้แจ้ง dev, ไม่ได้แก้ Expected ให้ผ่าน) screenshot อยู่ที่ `reports/test-results/<ชื่อเทส>/test-failed-1.png`

| เคส | project | ที่เห็นจริง | ที่ควรเป็น |
|---|---|---|---|
| MN021 | desktop | คลิก "Solution for Event" ซ้ำขณะ panel เปิด panel ไม่ปิด (`aria-expanded` ยัง true) เพราะเมาส์ยังค้างบนปุ่มทำให้ hover เปิดซ้ำ กด Enter ซ้ำด้วยคีย์บอร์ดปิดได้ | คลิกซ้ำแล้ว panel ปิด [assumption Q-032] |
| MN035 | desktop | หมวด Tech เรียงแบบแถว: ซ้าย Visitor, Venue, Exhibitor, Data intelligence / ขวา Organizer, Government, Commerce | ซ้าย Visitor, Organizer, Venue, Government / ขวา Exhibitor, Commerce, Data intelligence (เรียงลงตามคอลัมน์) |
| MN085 | desktop | กดรายการจากเมนูไป `/en/solutions/service/#event-tools` แล้ว section อยู่ที่ top ≈ 0px ถูก Navbar (77px) บัง | top ≈ 96px ใต้ Navbar (Dev Notes: scroll-margin-top 96px) เปิด URL ตรงได้ 96px ถูกต้อง พังเฉพาะตอนกดจากเมนู |
| MN086 | tablet ×2, mobile ×2 | เหมือน MN085: top ≈ 0px | top ≈ 80px |
| MN039 | tablet ×2 | เปิด Hamburger แล้วไม่มี overlay มืด ใต้แผงเมนูเป็นเนื้อหาหน้า | มี overlay มืด 50% |
| MN044 | tablet ×2 | แตะพื้นที่ใต้แผงเมนูแล้วเมนูไม่ปิด | แตะ overlay แล้วเมนูปิด |
| MN040, NF031 | tablet ×2 | ที่ 834px แถบหัวมีแค่โลโก้ + Hamburger ส่วน EN/TH และ Get in Touch อยู่ในแผงเมนู (เว็บใช้ breakpoint 1280px) | แถบหัว Tablet แสดง โลโก้, EN/TH, Get in Touch, ปุ่ม ≡/X ตาม Figma |
| MN048 | tablet ×2, mobile ×2 | กาง accordion แล้วปิดเมนู เปิดใหม่ accordion ยังกางอยู่ | เปิดเมนูใหม่ accordion หุบทุกครั้ง [assumption Q-035] |
| MN091 | tablet ×2, mobile ×2 | accordion "Solution for Event" ชี้ `aria-controls` ไปที่ div ที่ไม่มี `role="region"` (Desktop panel มี) | panel มี `role="region"` |
| MN096 | mobile-chromium | เปิดเมนูเต็มจอแล้วกด Tab focus หลุดไปเนื้อหาหน้าด้านหลัง (EXPLORE PLATFORM, ฟอร์ม ฯลฯ) | focus วนอยู่ในเมนู [assumption Q-033] |
| NF023 | ทุก project | chip "EVP Service" บนหน้า 404 ไปที่ `/en/#business-units` | ไป `/en/solutions/service/` (chip อื่นก็ชี้ `/en/#business-units` เช่นกัน แต่เคส SKIP เพราะหน้าปลายทางยังไม่พัฒนา) |
| NF033 | desktop | กด TH บนหน้า 404 ได้ URL `/th/this-page-does-not-exist/` แต่ข้อความยังเป็นอังกฤษ และ `<html lang="en">` (เปิด URL TH ตรงก็เป็นอังกฤษ) | หน้า 404 ภาษาไทย และ `lang="th"` [assumption Q-006] |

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
