# NOTES – สิ่งที่ค้าง / คำถามถึงทีม (อัปเดต 2026-12-09)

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

- NF008 (ตัวพิมพ์ใหญ่ใน URL): เปิด `/en/CONTACT` ได้ HTTP 404 หน้า "Page not found" (case-sensitive ไม่ redirect) เคสยอมรับได้ทั้ง 2 แบบจนกว่าจะได้คำตอบ Q-005

## ผลรันบน UAT 2026-12-01 (Home)
บั๊กที่น่าจะเป็น (ไม่ได้แก้ Expected ให้ผ่าน) screenshot อยู่ที่ `reports/test-results/home-*/test-failed-1.png`

| เคส | project | ที่เห็นจริง | ที่ควรเป็น |
|---|---|---|---|
| HM001, HM004–HM006 | ทุก project | รูป hero เป็น `<div role="img">` ว่าง ไม่มีรูปจริง (ไม่มี `<img>` / currentSrc) | รูป hero โหลดสำเร็จ และใช้ไฟล์แยกตามขนาดจอ |
| HM033–HM035, HM050, HM054 | ตาม viewport | banner ของ Our Solution for Event เป็นภาพ placeholder อย่างเดียว ไม่มีข้อความ/chips ใน DOM (TH: ปุ่มเป็น "ดูเพิ่มเติม แพลตฟอร์ม") | ข้อความ banner, chips 4 อัน, ปุ่ม EXPLORE (ไม่แปล) |
| HM048 | tablet ×2 | pagination dots อยู่ใต้ banner | อยู่ใต้ tabs และเหนือ banner |
| HM057 | ทุก project | tab เริ่มต้นของ Our Trust Customer คือ "Government and NPO" | "Brands" [assumption Q-021] |
| HM058, HM063 | ตาม viewport | alt ของโลโก้เป็น "Government and NPO logo 1" ฯลฯ ไม่ใช่ชื่อแบรนด์ | alt เป็นชื่อแบรนด์ตามลำดับใน Figma |
| HM064 | tablet ×2 | กริดโลโก้ 6 คอลัมน์ | 9 × 4 เหมือน Desktop |
| HM066 | mobile ×2 | กริดโลโก้ 3 คอลัมน์ | 6 คอลัมน์ [assumption Q-029] |
| HM078, HM079, HM085 | ตาม viewport | alt โลโก้พันธมิตรเป็น "Partner 1"–"Partner 8" | ชื่อพันธมิตร (ตราหน่วยงาน, DITP, Grab Food ...) |
| HM080–HM082 | desktop | ปุ่ม "<" ">" ของ Our Trust Partner disabled (8 โลโก้แสดงครบ) | กดเลื่อนชุดโลโก้ได้ [assumption Q-083] |
| HM025 | desktop | TH: คำอธิบายการ์ดแต่ละใบต่างกัน | ทั้ง 4 ใบ "ผู้เชี่ยวชาญด้านเทคโนโลยีและบริการอีเว้นท์ครบวงจร" [assumption Q-080] |
| HM088 | ทุก project | ปุ่มฟอร์มแสดง "Send Message" | "SEND MESSAGE" |
| HM089 | ทุก project | placeholder: Company Email "name@company.com", Phone "Phone number", Message "How can we help?" | "Your company email", "Your phone", "Your message..." |
| HM100, HM101 | ทุก project | กดส่งฟอร์มที่กรอกถูกต้องแล้วไม่มี request ออกไปเลย ขึ้นกรอบแดง "We couldn't send your message" ทันที (น่าจะยังไม่ต่อ endpoint Q-010) จึงทดสอบ Loading/Success และการจัดการ 500 ไม่ได้ | ส่ง request แล้วแสดง Loading → Success (mock 200) / Error (mock 500) |
| HM109 | ทุก project | โลโก้ใน footer ไม่ใช่ลิงก์ | กดแล้วไป `/en/` |
| HM111 | desktop | TH: footer ยังเป็น "Eventthai Co., Ltd." และที่อยู่ภาษาอังกฤษ | "บริษัท อีเว้นท์ไทย จำกัด" และที่อยู่ไทย [assumption Q-015] |
| HM114 | tablet ×2, mobile ×2 | ลำดับลิงก์ Service เหมือน Desktop (Platform, Service, Media, Tech) | Platform, Media, Service, Tech ตามดีไซน์ Tablet/Mobile [assumption Q-014] |
| HM121 | ทุก project | กด "Eventpass Group" ใน footer ไป `/en/about-us/` แล้วหน้าเลื่อนลงเท่าความสูง navbar (77px / 65px) | อยู่บนสุด scrollY = 0 |
| HM135 | tablet ×2 | footer Tablet ชิดซ้าย (โลโก้/ชื่อบริษัท/© ไม่กึ่งกลาง) | จัดกึ่งกลาง |
| HM136 | mobile ×2 | คอลัมน์ About และ Company ไม่อยู่ข้างกัน | 2 คอลัมน์ข้างกัน |

ข้อสังเกตที่ไม่ใช่บั๊กของเทส
- ฟอร์มในหน้ามีข้อความ "[PLACEHOLDER] By sending this form, you agree to our Privacy Policy"
- Careers ใน footer เป็นข้อความธรรมดา (ไม่ใช่ลิงก์) HM128 จึงผ่าน
- network guard ปล่อย POST ของ Google Maps (iframe หน้า Contact Us) ผ่าน (`testdata/network.ts` → `ALLOWED_UNSAFE_HOSTS`)
- focus-visible heuristic ตรวจ element และ ancestor 2 ชั้น เพราะช่องเบอร์โทรแสดงกรอบ focus ที่ wrapper
### ยืนยันเรื่องฟอร์มไม่ส่ง request (HM100/HM101) 2026-12-01
- รันสคริปต์แยกโดยไม่ใช้ network guard ของโปรเจกต์ (ดัก request ที่ไม่ใช่ GET/HEAD ด้วย `route.abort` ก่อนถึง server ไม่มีการส่งจริง) กรอกฟอร์มถูกต้องแล้วกดส่ง: ไม่มี POST/PUT/fetch/sendBeacon ออกไปเลย ขึ้นกรอบแดง "We couldn't send your message" ทันที → เป็นที่เว็บ (endpoint ยังไม่ต่อ Q-010) ไม่ใช่ guard
- นับเป็นบั๊กเดียว ครอบคลุมเคส mock Loading/Success/Error/payload ของ Home (HM100, HM101), Contact Us (CT058, CT060–CT064) และ Get in Touch
- HM088 / CT026 / CT050: ปุ่มไม่มี `text-transform` (computed = none) บนจอแสดง "Send Message" จริง จึงยังนับว่าไม่ตรง "SEND MESSAGE"
- HM025: QA แจ้งว่า CSV ผิดเอง (Q-080 ถามแค่ว่าคำอธิบายซ้ำเป็น placeholder ไหม) ไม่นับเป็นบั๊ก รอ QA แก้ CSV

## ผลรันบน UAT 2026-12-01 (Contact Us)
screenshot เก็บถาวรที่ `reports/archive/contact-us-2026-12-01/`

| เคส | project | ที่เห็นจริง | ที่ควรเป็น |
|---|---|---|---|
| CT058, CT060–CT064 | ทุก project | ฟอร์มไม่ส่ง request (บั๊กเดียวกับ HM100/HM101) | ส่งแล้ว Loading → Success / Error |
| CT005 | ทุก project | ภาพ hero เป็น `<div role="img">` ว่าง | รูปโหลดสำเร็จ มี alt |
| CT019 | ทุก project | "Open in Maps" ชี้ `https://maps.app.goo.gl/...` (ลิงก์ย่อของ Google) | โดเมน google.com/maps [assumption Q-058] |
| CT026, CT050 | ทุก project | ปุ่ม "Send Message" | "SEND MESSAGE" (เหมือน HM088) |
| CT027 | ทุก project | placeholder "name@company.com", "Phone number", "How can we help?" | "Your company email", "Your phone", "Your message..." (เหมือน HM089) |
| CT039 | tablet-webkit, mobile-webkit | กด Esc แล้วรายการ Your Interest ไม่ปิด (WebKit ไม่ย้าย focus ไปที่ปุ่มเมื่อคลิก ปุ่ม Esc จึงไม่ถึง combobox) Chromium ปิดได้ | Esc ปิดรายการทุก browser |

ข้อสังเกต: ข้อความ Intro เป็น "[PLACEHOLDER] Contact Us introduction copy — awaiting final wording from marketing." (CT003 ผ่านเพราะตรวจแค่ไม่ว่าง)

## กลุ่ม "รอภาพจริง" (ไม่นับเป็นบั๊ก ตามกติกาผู้ใช้ 2026-12-01)
กล่องภาพว่าง `<div role="img">` / alt แบบ placeholder (logo 1…36, Partner 1–8, [PLACEHOLDER] Describe…) เคสยังคงอยู่และ fail ตามเดิม แต่ติดป้าย "รอภาพ"
- Home: HM001, HM004–HM006, HM058, HM063, HM078, HM079, HM085 ส่วนภาพของ banner Our Solution (HM033–HM035, HM050, HM054 ยังนับเป็นบั๊กเพราะข้อความ/ชิปไม่มีใน DOM)
- Contact Us: CT005
- Get in Touch: GT008 (ไม่มีภาพประกอบในคอลัมน์ขวา)

## API ของ shared code ที่เปลี่ยน (แจ้ง Codex)
- 2026-12-08 `testdata/unbuilt-routes.ts`: `UNBUILT_ROUTES` เป็นรายการว่าง (Platform/Media/Tech ตอบ 200 แล้ว) ฟังก์ชัน `isUnbuilt` / `unbuiltReason` / `skipIfUnbuilt` ยังใช้ได้เหมือนเดิม
- 2026-12-08 `utils/form-mock.ts`: เพิ่ม export `NO_REQUEST_MESSAGE` (เพิ่มอย่างเดียว ไม่เปลี่ยน signature เดิม) และ `mockFormSubmit` ไม่ดัก POST ของโดเมนใน `ALLOWED_UNSAFE_HOSTS`
- 2026-12-08 เพิ่ม `pages/components/GetInTouchDialog.ts` (popup Get in Touch, `openFromNavbar()`, `isModal()`)
- 2026-12-09 เพิ่ม `testdata/evp-form.ts` (`EVP_FORMS`, `EVP_LIST`, `EVP_SINGLE`, `EVP_SECTION`: ตัวเลือก Your Interest / หัวกลุ่ม / เส้นคั่น / source ของฟอร์มท้ายหน้า EVP ทั้ง 4) และ `tests/get-in-touch/evp-form.spec.ts` (GT035, GT036, GT085–GT100) · GT035/GT036 เดิมใน `fields.spec.ts` (เปิด popup จาก Navbar หน้า EVP) ลบออกตาม Q-090

## ผลรันบน UAT 2026-12-08 (Get in Touch, workers=2)
| เคส | project | ที่เห็นจริง | ที่ควรเป็น |
|---|---|---|---|
| GT057–GT061, GT063–GT069, GT071, GT072 | ทุก project | ฟอร์มไม่ส่ง request (บั๊กเดียวกับ HM100/HM101 endpoint ยังไม่ต่อ) | Loading → Success / Send Failed |
| GT021, GT022, GT025 | ทุก project | placeholder "name@company.com", "Phone number", "How can we help?" | "Your company email", "Your phone", "Your message..." |
| GT026 | ทุก project | ปุ่ม "Send Message" | "SEND MESSAGE" |
| GT038, GT042 | ทุก project | blur ช่อง Name / Company Email ที่ว่าง ไม่แสดง error (ขึ้นเมื่อกดส่งเท่านั้น) | แสดง error on blur |
| GT004 | ทุก project | ไม่มีปุ่ม Get in Touch ท้ายหน้า (section สุดท้าย/footer) | มีปุ่มเปิด popup ท้ายหน้า |
| GT006 | tablet ×2 | ฟิลด์ 1 คอลัมน์ | grid 2 คอลัมน์ (Name / Email, Phone / Interest) |
| GT018 | tablet ×2, mobile ×2 | ปิด popup แล้ว focus ไม่กลับไปที่ปุ่ม Get in Touch ในเมนู ≡ (เมนูปิดไปแล้ว) | focus กลับที่ปุ่มที่ใช้เปิด |
| GT035 (เคสเดิม ยกเลิก 2026-12-09 ตาม Q-090) | ทุก project | เปิดจากหน้า Platform / Media: ตัวเลือกเป็นชุดเดียวกับ Home ไม่มีค่าเริ่มต้น (Service มีชุดของตัวเอง แต่ไม่มีค่าเริ่มต้น) | ตัวเลือกของ solution และเลือกค่าเริ่มต้นตามหน้า |
| GT036 (เคสเดิม ยกเลิก 2026-12-09 ตาม Q-090) | ทุก project | หน้า Tech: Your Interest ไม่เป็น multi-select (`aria-multiselectable` ไม่มี) | เลือกได้หลายข้อ |
| GT029 | tablet-webkit | กด Esc แล้ว list ไม่ปิด (WebKit เหมือน CT039) | Esc ปิด list |
## ผลรันบน UAT 2026-12-09 (Get in Touch GT001–GT100, workers=2)
| project | pass | fail | skip |
|---|---|---|---|
| desktop | 51 | 26 | 23 |
| tablet-chromium | 50 | 28 | 22 |
| tablet-webkit | 49 | 29 | 22 |
| mobile-chromium | 53 | 28 | 19 |
| mobile-webkit | 53 | 28 | 19 |
| รวม | 256 | 139 | 105 |

- skip: เคสที่ CSV จำกัดขนาดจอ (ไม่ใช่ขนาดจอของ project), manual GT027/GT078/GT083/GT084, visual GT034/GT062/GT079–GT082, GT076 (popup ไม่มี URL/hash ของตัวเอง Q-009)
- fail เดิมของ popup (GT004, GT006, GT008, GT018, GT029, GT038, GT042, GT057–GT072) อาการเหมือนตาราง 2026-12-08 · GT008 อยู่กลุ่ม "รอภาพจริง"

เคสที่ fail เพราะเว็บยังไม่ตรง (ใหม่/เขียนใหม่ตาม Q-090):
| เคส | project | ที่เห็นจริง | ที่ควรเป็น |
|---|---|---|---|
| GT035 | desktop, tablet ×2 | หน้า EVP ทั้ง 4 ยังแสดงปุ่ม Get in Touch บน Navbar (Tablet อยู่ในแผงเมนู ≡) | ซ่อนปุ่มบน Navbar ใช้ฟอร์มท้ายหน้าแทน |
| GT036 | mobile ×2 | เมนู ≡ ของหน้า EVP ทั้ง 4 ยังมีปุ่ม Get in Touch | ไม่มีปุ่ม [assumption Q-090] |
| GT088, GT089, GT090 | ทุก project | ไม่มีเส้นคั่นก่อน "Other Eventpass Solutions" (ระยะห่างเท่ารายการอื่น ยืนยันจากภาพ) | มีเส้นคั่นตามดีไซน์ |
| GT089, GT094 (Service) | ทุก project / mobile ×2 | Service ไม่มีหัวกลุ่ม "SERVICE FOR EVENT" (Platform/Media/Tech มี) | มีหัวกลุ่ม |
| GT093 | tablet ×2 | ช่องแสดง "Registration & Ticketing, Attendee Management" | "Registration & Ticketing +1" |
| GT095 | mobile ×2 | bottom sheet Tech หัวเป็น "Your Interest" และไม่มีปุ่ม "Done (n selected)" (มีแค่ ✕) | หัว "I'm interested in" + ปุ่ม Done นับจำนวน |
| GT097, GT098, GT099, GT100 | ทุก project | ฟอร์มท้ายหน้า EVP ไม่ส่ง request เลย (กดส่งแล้วขึ้น "We couldn't send your message" ทันทีแม้ mock 200) | ส่ง POST (interest string / interests array, source = หน้านั้น) → Success / Send Failed ตาม mock · บั๊กเดียวกับ HM100/HM101 |

ผ่าน: GT001 (ปุ่มบน Navbar หน้า Home), GT085–GT087, GT091, GT092, GT096 (ส่งว่าง error 3 ช่อง ไม่มี request), GT093 desktop/mobile, GT094 Platform/Media
## หลักฐาน task ใน Lark (2026-12-01)
- สคริปต์ `automation/tools/capture-task-check.ts` (รัน `npx.cmd playwright test -c tools/capture.config.ts`) ผลที่ `reports/task-check/2026-12-01/` (ไม่อยู่ใน git)
## ไฟล์ Figma
- คัดลอกจาก `C:\Users\Asus\Documents\Web Companny Figma\` มาที่ `figma/` และเปลี่ยนชื่อ ไฟล์ต้นฉบับยังอยู่ครบ
- ขนาดไฟล์ทั้งหมดราว 150 MB (ไฟล์ใหญ่สุด about-us.png 22 MB)
- `figma/` ไม่อยู่ใน git และไม่ใช้ Git LFS ต้นฉบับอยู่ในไฟล์ Figma ของทีม และที่ `C:\Users\Asus\Documents\Web Companny Figma\` (ตารางชื่อไฟล์ใน README.md)
- 2026-12-01: ลบ `docs/figma/` ชุดเดิมแล้ว (เทียบ hash ทั้ง 14 ไฟล์ว่ามีใน `figma/` ครบก่อนลบ) และลบ `docs/testcases/` ที่มีแค่ .gitkeep (ใช้ `testcases/` ที่ root)
