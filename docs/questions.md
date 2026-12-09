# คำถามถึง dev / ทีม

รูปแบบ: หนึ่งหัวข้อต่อหนึ่งคำถาม ระบุหน้า, ที่มา (ไฟล์ Figma / รหัสเคส / spec), สถานะ (รอตอบ / ตอบแล้ว) และคำตอบ
Q-004 เป็นต้นไปรวบรวมจาก `docs/requirements/*.md` หัวข้อ "คำถาม/จุดไม่ชัดเจน" (QA+BA, 2026-12-01) คำถามที่หลายหน้าถามซ้ำถูกรวมเป็นข้อเดียวและระบุหน้าที่มา

## ทั่วไป
### Q-001 URL ของเว็บที่ใช้ทดสอบ
- ถามใคร: dev
- **สถานะ:** ตอบแล้ว (ตรวจบน UAT 2026-12-01)
- คำตอบ: BASE_URL = https://eventpass-group-uat.eventpass.biz (หน้าแรก `/en/`) ไม่ต้อง login (เปิดอ่านได้โดยตรง)
- คำถาม: URL ของ environment ที่ใช้ทดสอบ (dev / staging) และต้อง login หรือไม่
- ผลกระทบ: ยังรันเทสที่เปิดเว็บไม่ได้

### Q-002 Route ของแต่ละหน้า
- ถามใคร: dev
- **สถานะ:** ตอบแล้ว (ตรวจบน UAT 2026-12-01)
- คำตอบ: route บน UAT: About Us `/en/about-us/` (ไม่มี trailing slash ก็ 200), Contact Us `/en/contact/`, Cookies `/en/cookies-policy/`, Privacy `/en/privacy-policy/`, Terms `/en/terms-and-conditions/`, Solutions `/en/solutions/{platform|service|media|tech}/` (TH ใช้ `/th/` prefix); Get in Touch และ Chat AI เป็น popup/ปุ่มใน navbar ("Get in Touch", "Open chat") ไม่มี route ของตัวเอง (deep link ยังรอ Q-009)
- คำถาม: path ของหน้า About Us, Get in Touch, Contact Us, Chat AI, Cookies / Privacy / Terms (Figma ระบุแค่ /solutions/platform|service|media|tech)
- หมายเหตุ (QA+BA): ส่วนที่เกี่ยวข้องรวมไว้ที่ Q-005 (ปลายทางลิงก์ทั้งหมด) และ Q-009 (Get in Touch มี URL หรือไม่)

## Menu
### Q-003 ดอกจันใน "Register and Ticketing Solution *"
- ถามใคร: ทีมออกแบบ
- สถานะ: รอตอบ
- ที่มา: `figma/menu.png` ตาราง Link map
- คำถาม: ดอกจันแสดงบนเว็บจริงหรือเป็นหมายเหตุใน Figma
- เพิ่มเติม (menu.md ข้อ 1): label ในเมนูคือ "Register" ขณะ anchor คือ `#registration-ticketing` — ยืนยันข้อความ label ที่ถูกต้อง

---

## ทั่วไป / ทั้งเว็บ

| รหัส | หน้า | คำถาม | ทำไมต้องรู้ (ผลต่อการทดสอบ) | สถานะ |
|---|---|---|---|---|
| Q-004 | Cookies Policy, Terms, Privacy, (การ์ด cookie ใน Figma) | โดเมนจริงคืออะไร? การ์ด cookie / mobile URL bar ใน Figma แสดง `eventthai.com` แต่เนื้อหาใช้ `eventpass.co`; อีเมล `info@eventpass.co` vs `dpo@eventthai.com` — ใช้โดเมน/อีเมลใด → ข้อมูลจาก UAT: อีเมลบนเว็บคือ `info@eventpass.co`; UAT host คือ `eventpass.biz` (https://eventpass-group-uat.eventpass.biz); โดเมน production ยังไม่ทราบ | กำหนด BASE_URL, ตรวจลิงก์ภายใน/ภายนอก, ค่า expected ของอีเมลใน legal pages | รอตอบ |
| Q-005 | Menu, Home, 404, Terms, Privacy | ปลายทาง (URL) ของ Home, โลโก้, About Us, Contact Us, CONTACT US (404), chip EVP 4 อัน, ลิงก์ footer และ policy pages (เช่น /privacy-policy, /terms-and-conditions) → คำตอบ: ยืนยันจาก UAT แล้ว: Home/โลโก้ `/en/`, About Us `/en/about-us/`, Contact Us `/en/contact/`, TH `/th/`, chip EVP `/en/solutions/platform/` `/en/solutions/service/` `/en/solutions/media/` `/en/solutions/tech/` (Platform/Media/Tech ยังตอบ 404 เพราะยังไม่ได้สร้าง — ดู Q-088), `/en/privacy-policy/`, `/en/cookies-policy/`, `/en/terms-and-conditions/`, `/en/about-us/#leadership`, `/en/about-us/#milestones`, `mailto:info@eventpass.co`; ยังเปิดอยู่: ปลายทาง Careers (Q-017) และ CONTACT US บนหน้า 404 | assert `href` และ navigation ทุกลิงก์; เช็ก "ลิงก์ภายในไม่ 404" ทำไม่ได้ถ้าไม่รู้ route | ตอบแล้ว (ตรวจบน UAT 2026-12-01) |
| Q-006 | Menu, Privacy, Cookies, Get in Touch, 404, Solutions ×4, Contact Us | การสลับภาษา EN/TH ทำงานอย่างไร (URL prefix เช่น `/th/`, cookie, หรือ state)? ทุกหน้ามีเวอร์ชัน TH หรือไม่ (ดีไซน์ไม่มี TH ของ 404, legal, Get in Touch, Solutions) และข้อความ TH จริงคืออะไร → คำตอบ: ภาษาใช้ URL prefix `/en/...` และ `/th/...`; navbar มีลิงก์ "TH" ไป `/th/`; `<html lang="en">` บนหน้า EN (ข้อความ TH จริงของแต่ละหน้ายังต้องตรวจแยก) | ต้องรู้เพื่อเขียนเคสสลับภาษา, ค่า expected ข้อความ TH และจำนวนชุดเคส (×2 ภาษา) | ตอบแล้ว (ตรวจบน UAT 2026-12-01) |
| Q-007 | Menu, 404, Cookies, Privacy, Chat AI, Terms | Figma frame 1512 / 834 / 390 คือ breakpoint จริงหรือไม่ (ค่าวัดจาก export ที่ 1x; Chat AI วัดได้ ≈1516/836/396)? ช่วง px ของ Desktop/Tablet/Mobile คืออะไร (หรือ 1440/768/375?) | กำหนด viewport ของ Playwright projects และเคสขอบ breakpoint | รอตอบ |
| Q-008 | ทั้งเว็บ (Kiro พบระหว่างทำ automation) | ทุกหน้าต้องมี `<meta name="viewport" content="width=device-width, initial-scale=1">` ใช่หรือไม่? หากไม่มี mobile จะแสดงเป็น desktop ย่อขนาด → คำตอบ: มี `<meta name="viewport" content="width=device-width, initial-scale=1">` บน UAT | เป็น cross-cutting check ทุกหน้า; ถ้าไม่มี ผลทดสอบ mobile/tablet ยังใช้ได้ และจะแสดง layout ที่พังออกมาเป็นบั๊กของเว็บ (ต้องรู้ว่า dev ตั้งใจให้มีทุกหน้า เพื่อบันทึกเป็นบั๊กได้ ไม่ใช่ assumption) | ตอบแล้ว (ตรวจบน UAT 2026-12-01) |
| Q-009 | Get in Touch, Home, Contact Us, Solutions ×4, Chat AI | Get in Touch เป็น popup modal (Desktop/Tablet) / bottom sheet (Mobile) ไม่ใช่หน้า — ยืนยันจุดเปิด (nav, ปุ่มในหน้า, 404, Chat AI "Demo Form", CTA ต่าง ๆ) และมี URL/hash ของตัวเองหรือไม่ (deep link ได้ไหม)? ฟอร์ม inline บน Home/Contact/Solutions เป็น component + endpoint เดียวกับ modal หรือไม่ (preset ค่าตาม source?) → ข้อมูลจาก UAT: Home มีฟอร์มติดต่อ 2 instance แยกกัน (popup Get in Touch และฟอร์ม "A complete solution" ในหน้า) ฟิลด์เหมือนกัน; ยังต้องยืนยันจุดเปิด/URL และใช้ endpoint เดียวกันหรือไม่ | กำหนดวิธีเปิดฟอร์มในเทส, ลดเคสซ้ำถ้าเป็น component เดียวกัน | รอตอบ |
| Q-010 | Contact Us, Get in Touch, Chat AI | ทดสอบการส่งฟอร์มจริงอย่างปลอดภัยได้อย่างไร: มี test inbox / sandbox / test mode / header ข้ามการส่งจริง หรือ mock endpoint หรือไม่? endpoint + payload + field name? มี anti-spam (reCAPTCHA/honeypot) หรือไม่ → ข้อมูลจาก UAT: ฟอร์มไม่มี attribute `action` (ส่งด้วย JS); endpoint ยังไม่ทราบ และยังต้องการ test inbox ที่ปลอดภัย | ปัจจุบันส่งจริงเฉพาะ `ALLOW_SUBMIT=yes`; captcha จะทำให้ automate การส่งไม่ได้ | รอตอบ |
| Q-011 | Home, Cookies Policy | Cookie consent: banner แสดงทุกหน้าหรือเฉพาะ Home? กด ✕/คลิก overlay = reject หรือไม่บันทึก? banner TH มีแค่ `ยอมรับ` (ไม่มี Reject all / Cookie Settings) ยึดแบบไหนตาม PDPA? ค่าเริ่มต้น toggle (Functional = ON ในดีไซน์) ควร OFF ทั้งหมดหรือไม่? (Cookies: อ่าน Figma ละเอียด 2026-12-01 พบว่า banner ไม่มีปุ่ม ✕ ทุก viewport — ยืนยันว่าผู้ใช้ต้องเลือก Accept/Reject/Settings เท่านั้นใช่หรือไม่) | เคส consent ทุกหน้า, ต้องจัดการ banner ก่อนเทสอื่น (storageState) | รอตอบ |
| Q-012 | Cookies Policy | ต้องเพิ่มลิงก์ "Cookie Settings" ใน footer หรือไม่ (เนื้อหาอ้างถึง แต่ footer ไม่มี) | เคสเปิด Cookie Settings ภายหลัง | รอตอบ |
| Q-013 | 404, Terms, Privacy, Cookies, Solutions ×4 | ชื่อลิงก์ footer "Term and Conditions" (ไม่มี s) ไม่ตรงกับ H1 "Terms and Conditions" — แก้หรือคงไว้? | ค่า expected ข้อความลิงก์ footer ทุกหน้า | รอตอบ |
| Q-014 | Home, 404, Privacy, Terms, Media, (Solutions), Contact Us | ลำดับลิงก์ Service ใน footer: Desktop (Platform, Service, Media, Tech) vs Tablet/Mobile (Platform, Media, Service, Tech) — ตั้งใจหรือผิดพลาด? (ยืนยันแล้วที่ความละเอียดเต็มว่าต่างกันจริงบน Contact Us Tablet/Mobile, Home Tablet, Privacy Tablet/Mobile — อ่าน Figma ละเอียด 2026-12-01; ต้องการการตัดสินใจด้านดีไซน์) → **คำตอบ (ผู้ใช้ 2026-12-08): ยึดตาม Desktop ทุกจอ — Platform, Service, Media, Tech** | เคส footer consistent ทุกหน้า/ทุก viewport | ตอบแล้ว |
| Q-015 | Privacy, Terms | ที่อยู่ไม่ตรงกัน: การ์ด Contact "47/313 Kaitak Building, 5th Floor, ..." vs footer "47/313 Popular Road, Ban Mai Subdistrict, ..." — ใช้แบบใด? | ค่า expected ที่อยู่ | รอตอบ |
| Q-016 | Terms, Privacy, Cookies, Chat AI | เบอร์โทร/อีเมลเป็นลิงก์ `tel:` / `mailto:` หรือไม่ | assert `href` | รอตอบ |
| Q-017 | Home, Contact Us, About Us, Solutions ×3 | Careers = TBD: ซ่อน, disabled หรือลิงก์ `#`? | เคสลิงก์ Careers / link checker ต้อง exclude หรือไม่ | รอตอบ |
| Q-018 | 404 | ปี copyright 2026 คงที่หรือดึงปีปัจจุบัน | ค่า expected footer | รอตอบ |
| Q-019 | 404, Menu | ไม่มี hover/focus/active state ของปุ่ม/รายการเมนูในดีไซน์ — มี spec หรือไม่ | visual/a11y check focus visible | รอตอบ |
| Q-020 | About Us, Privacy, Cookies Policy, EVP Tech | Mobile Navbar ไม่แสดง EN/TH และ Get in Touch — ย้ายไปอยู่ในเมนู ≡ ใช่หรือไม่ (ยืนยันแล้วบน About Us, Cookies Policy, EVP Tech ว่า Navbar Mobile มีเฉพาะโลโก้ + ≡ — อ่าน Figma ละเอียด 2026-12-01; ยังเหลือคำถามว่าย้ายเข้าเมนู ≡ หรือไม่) | เคส navbar mobile | รอตอบ |
| Q-021 | Home, About, Solutions ×4 | Partner/Customer logo บน Mobile/Tablet: กริด 4×2 ไม่มีลูกศร หรือ carousel swipe (note ขัดกับดีไซน์)? tab เริ่มต้น Our Trust Customer คือ Brands หรือ tab แรก? (EVP Tech: ยืนยันแล้วว่า T/M เป็นกริดไม่มีลูกศร 8 โลโก้ — Tablet 8×1, Mobile 4×2 — อ่าน Figma ละเอียด 2026-12-01; สำหรับ Tech เหลือคำถามเดียว: ถ้ามีโลโก้เกิน 8 จะเป็นอย่างไร (Dev note บอก swipe)) → **คำตอบบางส่วน (ผู้ใช้ 2026-12-08): tab เริ่มต้นใช้ tab แรก "Government and NPO" ได้** · ที่ยังรอ: เรื่องกริด/swipe ของ Partner logo | เคส interaction ของ section ที่ใช้ซ้ำหลายหน้า | ตอบบางส่วน |
| Q-022 | Contact Us, Chat AI, EVP Tech | ตำแหน่ง Chat launcher: fixed bottom-right (Dev Note) ทุกหน้าหรือตามดีไซน์ Desktop ใต้ hero? (EVP Tech: Floating Chat Button [15] ไม่ปรากฏในเฟรม Tablet/Mobile — ต้องแสดงบน T/M หรือไม่ และอยู่ตำแหน่งใด) | เคส launcher ทุกหน้า | รอตอบ |
| Q-023 | Home, Solutions ×4, Get in Touch, Contact Us | ข้อความ validation / error / loading / success ของฟอร์มไม่มีในดีไซน์ (บางหน้า) — ข้อความจริงคืออะไร และ Success เป็น inline/toast/modal, reset ฟอร์มหรือไม่ | ค่า expected ของเคส negative/positive ฟอร์มทั้งหมด | รอตอบ |
| Q-024 | Home, Get in Touch, Chat AI, Solutions ×4 | ตัวเลือก "Your Interest" แต่ละหน้า (Home 5 ตัวเลือก?), ค่า value/key ใน payload, single vs multi-select (Service = single, Tech = multi), label "Your Interest" vs "I'm interested in", "Other" vs "Other Eventpass Solutions" | เคส dropdown และ payload | รอตอบ |
| Q-025 | Home, Contact Us, Get in Touch | Phone: รายการ country code (นอกจาก +66), กติกา 9–10 หลักใช้ทุกประเทศหรือเฉพาะ +66, รับ 0 นำหน้า/ช่องว่างไหม | เคส validation phone | รอตอบ |
| Q-087 | Home, Contact Us, Get in Touch | ช่อง country code และ Your Interest เป็น native `<select>` หรือ custom component? → คำตอบ: country code = native `<select>` (`countryCode`), Your Interest = custom component (ปุ่ม ไม่ใช่ native select) | เลือกวิธี automate (การเปิดรายการ OS picker ของ native select → manual; ค่า default/ค่าที่เลือก automate ได้) | ตอบแล้ว (ตรวจบน UAT 2026-12-01) |

## Home
| รหัส | หน้า | คำถาม | ทำไมต้องรู้ | สถานะ |
|---|---|---|---|---|
| Q-026 | Home | Mega menu, Mobile Menu, Modal Get in touch, Cookie Settings popup, กล่องแชท ไม่มีในไฟล์ Home — ยึดไฟล์ของแต่ละ component ใช่หรือไม่ | ขอบเขตเคส Home | รอตอบ |
| Q-027 | Home | Stats: label "ดึงจาก CMS" ถูกขีดฆ่า — hardcode หรือ CMS? | assert ค่าตายตัวหรือแค่รูปแบบ | รอตอบ |
| Q-028 | Home, Platform | Chips (Eventpass Application/Ticket/Passport/Travel) และ badge App Store / Google Play คลิกได้หรือไม่ เป็นภาพหรือ HTML | เคสลิงก์ใน banner | รอตอบ |
| Q-029 | Home | โลโก้ลูกค้าบน Mobile ซ้ำ — placeholder หรือจริง? จำนวนโลโก้ต่อ tab → **คำตอบ (ผู้ใช้ 2026-12-08): จำนวนโลโก้ต่อแถวใช้แบบที่เว็บเป็นอยู่ — Tablet 6, Mobile 3** · ที่ยังรอ: โลโก้จริง (รอ dev ใส่ภาพ) | ค่า expected จำนวน | ตอบบางส่วน |
| Q-030 | Home | Mobile Solution banner ไม่มี chips และคำบรรยายต่างจาก Desktop — ตั้งใจหรือไม่ | เคส responsive | รอตอบ |
| Q-080 | Home | BU cards เวอร์ชัน TH ใช้คำอธิบายเดียวกันทุกการ์ด — เป็น placeholder หรือไม่ ขอข้อความจริง | ค่า expected ข้อความ TH | รอตอบ |
| Q-081 | Home | ปุ่ม Solution banner ใน TH ยังเป็น "EXPLORE" ขณะที่ BU cards ใช้ `ดูเพิ่มเติม` — ตั้งใจหรือควรแปล | ค่า expected label ปุ่ม TH | รอตอบ |
| Q-082 | Home | ไม่มีดีไซน์ Tablet TH / Mobile TH — ข้อความไทยยาว (เช่น "ภาครัฐและองค์กรไม่แสวงหากำไร") ต้องตัดบรรทัด/เลื่อน (scroll) อย่างไร | เคส responsive TH / overflow | รอตอบ |
| Q-083 | Home | Our Trust Partner แสดงโลโก้ต่อหน้าไม่เท่ากัน (Desktop 8, Tablet 6) — จำนวนต่อหน้าแต่ละ breakpoint (รวม Mobile) คือเท่าไร → **ผู้ใช้ 2026-12-08: dev ยังไม่มีข้อมูลพาร์ตเนอร์ ปล่อยว่างไว้ก่อน ไม่นับเป็นบั๊ก** เช็กลูกศร/จำนวนอีกรอบเมื่อได้ข้อมูล | ค่า expected จำนวนโลโก้/หน้า | รอข้อมูล |
| Q-085 | Home | carousel Our Solution / Our Trust Customer / Our Trust Partner เล่นอัตโนมัติ (autoplay) หรือไม่ ถ้ามี interval เท่าไร หยุดเมื่อ hover/focus ไหม | กระทบ HM032, HM036–HM046, HM080–HM081 (expected และการ mask/รอใน visual) | รอตอบ |

## Menu
| รหัส | หน้า | คำถาม | ทำไมต้องรู้ | สถานะ |
|---|---|---|---|---|
| Q-031 | Menu | "Solution for Event เป็น Active ทุกหน้า EVP" — ครอบคลุม URL ใด (เฉพาะ /solutions/* หรือทั้งเว็บ) | เคส active state | รอตอบ |
| Q-032 | Menu | Desktop: hover กับ click ใช้ร่วมกันอย่างไร (click ซ้ำปิดได้ไหม, touch ขนาด desktop) | เคสเปิด/ปิด mega menu | รอตอบ |
| Q-033 | Menu | Tablet มี body scroll lock เหมือน Mobile ไหม? Esc ปิดได้บน Tablet/Mobile ไหม? → **ผู้ใช้ 2026-12-08: เรื่องกด Tab แล้วหลุดออกจากเมนูเต็มจอบน Mobile (BUG-09 / MN096) ตัดออก ไม่นับเป็นบั๊ก** · ที่ยังรอ: scroll lock บน Tablet, Esc | เคส keyboard/scroll | ตอบบางส่วน |
| Q-034 | Menu | ปุ่ม Hamburger สถานะปิดไม่มีในภาพ (มีแค่ X) | locator/visual ของปุ่ม | รอตอบ |
| Q-035 | Menu | Accordion Tablet/Mobile เริ่มต้นหุบเสมอ และกางได้ครั้งละหนึ่งเท่านั้นหรือไม่ | เคส accordion | รอตอบ |

## About Us
| รหัส | หน้า | คำถาม | ทำไมต้องรู้ | สถานะ |
|---|---|---|---|---|
| Q-036 | About Us | MileStones: CMS หรือ hard-code? ข้อความการ์ดยัง Lorem ipsum; "Recent" vs 2025 (ไม่มี tab 2025 แต่การ์ดเขียน "Recent 2025") | ค่า expected tab/การ์ด | รอตอบ |
| Q-037 | About Us | MileStones carousel วน loop ไหม ลูกศร ‹ แสดงเมื่อใด | เคส carousel | รอตอบ |
| Q-038 | About Us | Our Leaders: ข้อความรองยัง Lorem ipsum, มีกลุ่มอื่นนอกจาก "C Level"? ไอคอน Values ยัง placeholder | ค่า expected | รอตอบ |
| Q-039 | About Us | เฟรมกลุ่มขวา (อย่างละ 2 ต่อ viewport) ต่างกันอย่างไร (TH? state?) — ไม่มีป้าย อ่านจากภาพย่อ; ข้อความในไทม์ไลน์ตัวเล็กมาก อาจอ่านผิด (เช่น "Roo-young") → คำตอบ: เฟรมกลุ่มขวาทั้ง 6 เฟรมเป็น EN ซ้ำกับกลุ่มซ้าย (ไม่ใช่ TH/state อื่น); "Roo-young" สะกดถูก (โลโก้ "รู้ยัง") (อ่าน Figma ละเอียด 2026-12-01). คำถามที่เหลือ: เฟรมกลุ่มขวาเป็นสำเนาสำรอง หรือ placeholder สำหรับเวอร์ชัน TH? ถ้ามีแผนทำ TH ขอดีไซน์/ข้อความ TH | ค่า expected เวอร์ชัน TH (Q-006) | รอตอบ |
| Q-075 | About Us | ไทม์ไลน์มีปี 2019 และ 2019-2020 แยกกัน แต่ tab Milestones มีแค่ 2019-2020 — รายการของปี 2019 แสดงใน tab ใด | ค่า expected tab/การ์ด Milestones | รอตอบ |
| Q-076 | About Us | โลโก้วงกลม 5 อัน (2024) และตราวงกลม 2 อัน (2022) ในไทม์ไลน์เป็นแบรนด์อะไร (อ่านชื่อไม่ออก) | ค่า expected `alt` ของรูป | รอตอบ |

## Get in Touch
| รหัส | หน้า | คำถาม | ทำไมต้องรู้ | สถานะ |
|---|---|---|---|---|
| Q-040 | Get in Touch | ไม่มี consent checkbox / ลิงก์ Privacy Policy (PDPA) — ตั้งใจหรือขาด? | ความเสี่ยงด้านกฎหมาย; เคส consent | รอตอบ |
| Q-041 | Get in Touch | ภาพคอลัมน์ขวาเป็น placeholder; Tablet/Mobile ไม่แสดงภาพใช่หรือไม่ | visual/responsive | รอตอบ |
| Q-042 | Get in Touch | เตือนอีเมล gmail/hotmail จะทำไหม ข้อความอะไร | เคส email | รอตอบ |
| Q-043 | Get in Touch | Your Message มี counter ไหม เกิน 1,000 ตัดหรือ error; Name เกิน 100 / 1 ตัว ใช้ข้อความ "Please enter your name" เดียวกันไหม (Contact Us ถามความยาวสูงสุดด้วย) | boundary tests | รอตอบ |
| Q-044 | Get in Touch | Loading "auto → Success 1.5s" vs timeout 15 วินาที — 1.5s เป็นแค่ prototype? | timeout ของเทส | รอตอบ |
| Q-045 | Get in Touch | Success "Back to Home / ✕ → Homepage" vs "เปิดจากหน้าอื่นให้อยู่หน้าเดิม" — ยึดข้อไหน | expected navigation หลังส่ง | รอตอบ |
| Q-046 | Get in Touch | อีเมล/เบอร์สำรองเมื่อ fail ซ้ำ และ "ซ้ำ" = กี่ครั้ง | เคส error ซ้ำ (mock) | รอตอบ |
| Q-086 | Get in Touch, Contact Us, Home | ฟิลด์ hidden `website` ในฟอร์มเป็น honeypot กัน spam ใช่หรือไม่ — ต้องซ่อนและว่างเสมอ (ถ้ามีค่า ฟอร์มจะถูก reject/ทิ้งเงียบ ๆ?) | เคส honeypot และกันไม่ให้ automation กรอกฟิลด์นี้โดยไม่ตั้งใจ | รอตอบ |

## Solutions
| รหัส | หน้า | คำถาม | ทำไมต้องรู้ | สถานะ |
|---|---|---|---|---|
| Q-047 | Platform | ลิงก์การ์ด Eventpass/eventmate ขีดฆ่า — ตัดแน่นอน? EventConnex ลิงก์ไป URL ใด | เคสลิงก์การ์ด | รอตอบ |
| Q-048 | Platform, Service, Media | Stats (เช่น 320 / 1K+ / 200K / 200+) จริงหรือ placeholder? Tablet แถวเดียวหรือ 2 แถว | ค่า expected/layout | รอตอบ |
| Q-049 | Platform | การ์ดสินค้าเป็นภาพทั้งใบ — ข้อความควรเป็น HTML text (SEO/แปล/a11y) หรือไม่; "Eventpass Pass" vs "Eventpass Passport"; Eventpass Travel ไม่อยู่ใน option; หัวข้อ "for all your Event Need" (ไม่มี s) | a11y, ค่า expected | รอตอบ |
| Q-050 | Platform, Service, Media, Tech | Our Experiences: เนื้อหา placeholder (Lorem/"Loerem ipsum"/"NAMENAME"), การ์ดคลิกไปไหน (TBD), CMS หรือไม่, จำนวนการ์ด | เคส section ร่วม 4 หน้า | รอตอบ |
| Q-051 | Service | ลำดับการ์ด Our Service (ดีไซน์ vs Dev note 06 vs dropdown) ใช้ลำดับไหน | ค่า expected ลำดับ | รอตอบ |
| Q-052 | Service | MatchX banner: URL (TBD), "EXPLORE MatchX" ภาพหรือปุ่มจริง, Mobile มีภาพเฉพาะไหม | เคสลิงก์ | รอตอบ |
| Q-053 | Media | URL โซเชียล 10 ช่อง Our Media ("รอ URL"); ยอดผู้ติดตาม CMS/API หรือ hardcode | link check + ค่า expected | รอตอบ |
| Q-054 | Media | Dev note 08 "ภาพเต็มความกว้าง 1:1" หมายถึงอะไร; การ์ดบริการ 3 ใบ/highlight banner ต้องมี CTA ไหม; ชื่อ "Our Trust Partner" vs "Our Trusted Customers" | visual/ลิงก์ | รอตอบ |
| Q-055 | Tech | ภาพ Data Intelligence Platform placeholder; AI section note 6 การ์ดแต่ดีไซน์มี 5 — การ์ดที่ 6? Certificate note 4 แต่มี aws PARTNER เพิ่ม | ค่า expected จำนวน | รอตอบ |
| Q-056 | Tech | ปลายทาง EXPLORE "{{ Web แยก BU3 TECH }}" URL จริง เปิด tab ใหม่ไหม; www.palmmind.com เป็นลิงก์หรือแค่ภาพ | เคสลิงก์ภายนอก | รอตอบ |
| Q-057 | Tech, Platform, Service | คำผิดในดีไซน์ "Project Delevered", "...atfrom" และหัวข้อย่อยทุก platform เหมือนกัน (placeholder?) — แก้หรือคงไว้ (Tech: พบเพิ่มว่า bullet " Exhibitor Portal" มีช่องว่างนำหน้า — อ่าน Figma ละเอียด 2026-12-01) | ค่า expected ข้อความ | รอตอบ |
| Q-077 | Tech | AI cards บน Tablet เป็น 3+2 เหลือช่องว่างในแถวล่าง — ตั้งใจชิดซ้าย หรือควรจัดกึ่งกลาง / รอการ์ดที่ 6 (ดู Q-055) | visual/layout tablet | รอตอบ |
| Q-084 | Tech | สีคำอธิบาย/หัวข้อย่อยของ platform บน Tablet/Mobile สลับเทา/เข้ม — ตั้งใจหรือไม่ | visual T/M | รอตอบ |
| Q-088 | Platform, Media, Tech | `/en/solutions/platform/`, `/en/solutions/media/`, `/en/solutions/tech/` ตอบ 404 บน UAT — ยืนยันกำหนดส่ง (Lark: Tech = In Progress, Platform/Media = ยังไม่เริ่ม) | วางแผนรอบทดสอบ SP/SM/ST และ link checker ต้อง exclude ชั่วคราว | รอตอบ |
| Q-089 | About Us | ชื่อการ์ดค่านิยม (Customer Centric, Seamlessness, Passion, Success) ในหน้าภาษาไทยให้คงเป็นภาษาอังกฤษใช่ไหม → **ผู้ใช้ 2026-12-09: คงเป็นภาษาอังกฤษได้ ไม่นับเป็นบั๊ก** (ถามไว้ให้ dev/marketing ยืนยันเท่านั้น) | เคส TH ของ Values | ตอบแล้ว |
| Q-090 | Home, Platform, Service, Media, Tech | ปุ่ม Get in Touch มุมขวาบนของแถบเมนูต้องแสดงทุกหน้า และป๊อปอัปต้องใช้ตัวเลือกตามหน้าที่เปิดไหม? → **คำตอบ (หัวหน้า ผ่านผู้ใช้ 2026-12-09): หน้า Home แสดงปุ่ม Get in Touch มุมขวาบน · หน้า EVP ทั้ง 4 หน้า (Platform / Service / Media / Tech) ต้องซ่อนปุ่มนี้ และใช้ฟอร์ม Get in Touch ท้ายหน้าของแต่ละ EVP แทน** · ที่ยังไม่ชัด: หน้าอื่น (About Us, Contact Us, Legal, 404) แสดงปุ่มไหม และบนมือถือ/Tablet ปุ่มในเมนู ≡ ต้องซ่อนด้วยไหม | เคส Navbar ทุกหน้า, GT035/GT036, BUG-06 | ตอบบางส่วน |

## Contact Us
| รหัส | หน้า | คำถาม | ทำไมต้องรู้ | สถานะ |
|---|---|---|---|---|
| Q-058 | Contact Us | ปุ่มแผนที่ "Open in Maps" (Dev Note) แต่ UI `เปิดใน Maps` — ภาษาตาม Google embed หรือกำหนดเอง | ค่า expected (embed ใน iframe ควร test แบบ manual) | รอตอบ |
| Q-059 | Contact Us | Intro ยัง Lorem ipsum — รอข้อความจริง EN/TH; ฟอร์ม/footer Mobile และส่วนล่าง Tablet อ่านจาก overview ความละเอียดต่ำ → คำตอบ: อ่านซ้ำที่ความละเอียดเต็มแล้ว ฟิลด์ 5 ตัว label/placeholder/required/ปุ่ม `SEND MESSAGE` ตรงกันทั้ง 3 breakpoint, footer ลำดับ Service ต่างกัน (ดู Q-014) (อ่าน Figma ละเอียด 2026-12-01). ส่วนที่ยังรอ: ข้อความ Intro จริง EN/TH | spec อาจไม่ครบ | รอตอบ |
| Q-078 | Contact Us | ฟอร์มบน Tablet เป็น 2 คอลัมน์ (Name\|Company Email, Phone\|Your Interest) — ลำดับ Tab/DOM ต้องเป็น Name→Email→Phone→Interest ใช่หรือไม่ | เคส keyboard/a11y ลำดับ focus | รอตอบ |

## Chat AI
| รหัส | หน้า | คำถาม | ทำไมต้องรู้ | สถานะ |
|---|---|---|---|---|
| Q-060 | Chat AI | Tablet: modal เต็มจอจากด้านล่าง (Dev Notes) หรือ panel ลอย (ภาพ) | expected layout tablet | รอตอบ |
| Q-061 | Chat AI | Welcome state: quick reply chips + ข้อความแจ้ง AI + ลิงก์ Privacy Policy (PDPA) ไม่มีในภาพ — ข้อความ/chips จริง; เครื่องหมายคำพูดครอบข้อความต้อนรับตั้งใจไหม; "See pricing" ทำอะไร | เคส welcome | รอตอบ |
| Q-062 | Chat AI | Offline: ส่งอัตโนมัติเมื่อกลับ online หรือ Tap to retry, คิวกี่ข้อความ; state "Contact our team" (error ≥2) นับต่อข้อความหรือ session หน้าตาอย่างไร | เคส offline/error (`context.setOffline`, route mock) | รอตอบ |
| Q-063 | Chat AI | ค่าแน่นอนของ ~1,000 ตัวอักษร / ~20 วินาที; เกินแล้วตัดหรือแจ้งเตือน | boundary + timeout | รอตอบ |
| Q-064 | Chat AI | Launcher ขณะเปิดแสดง × กดแล้วปิดไหม; Mobile ซ่อน launcher ขณะเปิดไหม | เคสเปิด/ปิด | รอตอบ |
| Q-065 | Chat AI | บทสนทนาเก็บ sessionStorage หรือ server, หมดอายุเมื่อไร, รองรับไทย/สลับภาษาไหม | เคส persistence | รอตอบ |
| Q-066 | Chat AI | มี test hook / mock endpoint ของ AI API ไหม (คำตอบ AI ไม่ deterministic) | จำเป็นต่อ automation ที่เสถียร | รอตอบ |

## Legal (Cookies / Privacy / Terms)
| รหัส | หน้า | คำถาม | ทำไมต้องรู้ | สถานะ |
|---|---|---|---|---|
| Q-067 | Cookies Policy | คอลัมน์ Consent เขียน "Required" ให้ Functional/Analytics/Marketing — หมายถึงต้องขอความยินยอม? ควรเป็น "Consent required"/"Opt-in" | ความถูกต้องเนื้อหา PDPA | รอตอบ |
| Q-068 | Cookies Policy | "Show cookies (n)" ขยายแล้วแสดงอะไร (ไม่มีดีไซน์) (อ่าน Figma ละเอียด 2026-12-01: ยืนยันว่าไม่มี state ขยายในทุก viewport) | เคส expand | รอตอบ |
| Q-079 | Cookies Policy | Cookie settings bottom sheet บน Mobile: ปุ่ม sticky ด้านล่างบังคำอธิบายหมวด Marketing — ตั้งใจให้ scroll พ้นได้หรือต้องแก้ layout | visual/เคส scroll bottom sheet | รอตอบ |
| Q-069 | Privacy, Terms, Cookies | TOC: active ตาม scroll? sticky? accordion Tablet/Mobile ยุบหลังเลือกไหม (ไม่มีสถานะขยายในดีไซน์) | เคส TOC/anchor | รอตอบ |
| Q-070 | Privacy | ปุ่ม "Contact DPO" ไปไหน (mailto:dpo@eventthai.com / Get in Touch / Contact Us) | เคสลิงก์ | รอตอบ |
| Q-071 | Privacy, Terms | "Last updated" ค่าคงที่หรือ CMS | assert ค่า | รอตอบ |
| Q-072 | Terms | คำว่า Privacy Policy / Cookies Policy / Get in Touch form ในเนื้อหาควรเป็นลิงก์ไหม | link check | รอตอบ |

## 404
| รหัส | หน้า | คำถาม | ทำไมต้องรู้ | สถานะ |
|---|---|---|---|---|
| Q-073 | 404 | ต้องส่ง HTTP status 404 จริงหรือไม่ (SPA อาจตอบ 200) → คำตอบ: ส่ง HTTP 404 จริง (`/en/this-page-does-not-exist-qa/` ตอบ 404) | assert `response.status()` | ตอบแล้ว (ตรวจบน UAT 2026-12-01) |
| Q-074 | 404 | เนื้อหา dropdown "Solution for Event" และเมนู hamburger ไม่มีในดีไซน์ 404 — ใช้ component Menu เดียวกันใช่ไหม | reuse เคส MN | รอตอบ |
