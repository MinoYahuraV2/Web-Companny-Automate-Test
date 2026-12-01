# Test Plan – EVP Group Corporate Website

> ผู้รับผิดชอบเนื้อหา: QA + BA (AWS Quick) · ส่วน automation: Kiro
> อัปเดตล่าสุด: 2026-12-01 (QA+BA เติมขอบเขต กลยุทธ์ ตารางรายหน้า และสิ่งที่ blocking)

## 1. ขอบเขต (Scope)
- หน้าที่ทดสอบ (อ้างอิงภาพใน `figma/`): Home, Menu (navbar/mega menu/mobile menu), About Us, Get in Touch (modal/bottom sheet), Solution ×4 (Platform/Service/Media/Tech), Contact Us, Chat AI (widget), Cookies Policy + cookie banner/settings, Privacy Policy, Terms and Conditions, 404
- อยู่ในขอบเขต:
  - Functional: navigation, เมนู, tab/carousel/accordion, TOC/anchor, ฟอร์ม (validation ฝั่ง client, states loading/success/error ผ่าน mock), cookie consent, Chat AI UI/states
  - ลิงก์และ anchor ทุกตัวตาม Link map ใน `figma/menu.png` และ footer
  - Responsive 3 ขนาด × Chromium/WebKit
  - Visual เทียบ Figma (manual ก่อน)
  - Accessibility พื้นฐาน
  - การสลับภาษา EN/TH (เมื่อได้คำตอบ Q-006)
- ไม่อยู่ในขอบเขต (Out of scope):
  - Performance/load test, security/penetration test
  - ความถูกต้องของคำตอบ AI (เนื้อหา) และ backend/CRM ที่รับข้อมูลฟอร์ม
  - เนื้อหาใน iframe ภายนอก (Google Maps) และเว็บภายนอก (โซเชียล, BU3 TECH, ร้านแอป) — ตรวจแค่ `href`/การเปิด
  - Browser อื่นนอกจาก Chromium/WebKit (Firefox, Edge จริง) และอุปกรณ์จริง
  - หน้า Careers (TBD)
  - CMS/admin

## 2. อ้างอิง
- Figma: `figma/*.png`
- Requirement รายหน้า: `docs/requirements/`
- คำถามค้าง: `docs/questions.md`
- Test Case รายหน้า: `testcases/*.csv`

## 3. สภาพแวดล้อม (Environment)
- URL ที่ใช้ทดสอบ: UAT `https://eventpass-group-uat.eventpass.biz` (หน้าแรก `/en/`, ตรวจแล้ว 2026-12-01 — Q-001) ตั้งผ่าน `BASE_URL`
- UAT เป็น environment ที่ใช้ร่วมกับทีมอื่น: ห้ามส่งฟอร์มจริง (ส่งจริงได้เฉพาะเคส `@submit` เมื่อตั้ง `ALLOW_SUBMIT=yes`) และจำกัดจำนวน parallel workers (เช่น `--workers=2`) เพื่อไม่ให้ UAT รับโหลดเกิน
- Browser: Chromium และ WebKit (Playwright) WebKit ใช้แทน Safari บน iPad / iPhone
- ขนาดจอ: Desktop 1512 / Tablet 834 / Mobile 390 (ตาม Figma — รอยืนยัน breakpoint Q-007) project: desktop, tablet-chromium, tablet-webkit, mobile-chromium, mobile-webkit

## 4. แนวทางการทดสอบ
- Automate / Manual (เกณฑ์การเลือก): automate สิ่งที่ตรวจได้ด้วย DOM/URL/state และทำซ้ำได้; manual สำหรับสิ่งที่ต้องใช้ดุลยพินิจ เนื้อหายังเป็น placeholder หรือพึ่งระบบภายนอก; visual สำหรับเทียบเลย์เอาต์/สีกับ Figma
- Tag: `@automate`, `@manual`, `@assumption`, `@needs-data`, `@submit`
- ฟอร์ม (Contact Us / Get in Touch): ไม่กดส่งจริง ยกเว้นตั้ง `ALLOW_SUBMIT=yes`

### 4.1 กลยุทธ์
- **Functional**: เขียนตาม bullet "สิ่งที่ทดสอบได้" ใน spec แต่ละหน้า; ใช้ locator แบบ role/text; เคสที่อิงสมมติฐานติด `@assumption` และอ้างรหัสคำถาม
- **Locator**: เว็บบน UAT ไม่มี `data-testid` เลย → locator ใช้ role/label/text (`getByRole`, `getByLabel`, `getByText`) ซึ่งผูกกับข้อความและภาษา; แนะนำให้ทีม dev เพิ่ม `data-testid` เพื่อให้ locator เสถียรและไม่ขึ้นกับภาษา (EN/TH)
- **Link / anchor**: สร้างตาราง link map จาก `figma/menu.png` (เช่น `/solutions/service#registration-ticketing`) เป็นข้อมูลชุดเดียว ใช้ data-driven test: คลิกแล้วตรวจ URL + element ของ anchor อยู่ใน viewport; ตรวจลิงก์ footer ทุกหน้า; link checker ยิง request ลิงก์ภายในทุกตัวต้องไม่ 404 (exclude Careers/TBD)
- **Responsive**: รันทุกเทสบน 5 projects: `desktop`, `tablet-chromium`, `tablet-webkit`, `mobile-chromium`, `mobile-webkit`; เคสเฉพาะขนาดใช้ `test.skip` ตาม project (เช่น hamburger เฉพาะ tablet/mobile)
- **Visual**: ขั้นแรกเทียบกับ Figma ด้วยตา (manual) และบันทึกผลใน testcases; ทำ screenshot baseline (`toHaveScreenshot`) เฉพาะเมื่อดีไซน์นิ่งและ placeholder (Lorem ipsum, ภาพว่าง) ถูกแทนด้วยของจริงแล้ว; mask ส่วนที่เปลี่ยนได้ (carousel, stats, ปี copyright, chat)
- **ความปลอดภัยของฟอร์ม**: ค่าเริ่มต้นตรวจแค่ validation และใช้ `page.route` mock response เพื่อทดสอบ loading/success/error/timeout; การส่งจริงติด `@submit` รันเฉพาะ `ALLOW_SUBMIT=yes` และใช้ข้อมูลทดสอบที่ระบุชัด (เช่น ชื่อขึ้นต้น `[QA TEST]`) ไปยัง test inbox/sandbox ที่ dev ยืนยัน (Q-010)
- **Chat AI**: คำตอบ AI ไม่ deterministic — ทดสอบ UI และ states (เปิด/ปิด, welcome, ส่งข้อความ, typing/loading, offline, error, จำกัดความยาว) ไม่ assert ข้อความคำตอบตรงตัว; ตรวจเพียงว่ามีคำตอบไม่ว่างภายในเวลาที่กำหนด หรือใช้ mock endpoint (Q-066)
- **Accessibility พื้นฐาน**: มี H1 เดียวต่อหน้า, รูปมี `alt`, ปุ่ม/ลิงก์มี accessible name, ใช้คีย์บอร์ด (Tab/Enter/Esc) กับเมนู/modal/accordion ได้, focus ถูกกักใน modal และคืนเมื่อปิด, label ผูกกับ input, `lang` ของ `<html>` ตรงภาษา; (ทางเลือก) สแกนด้วย axe แบบ report-only

### 4.2 Cross-cutting checks (ทุกหน้า × ทุก project)
- [ ] มี `<meta name="viewport">` (Kiro พบว่าถ้าไม่มี mobile จะแสดงเป็น desktop ย่อ — Q-008)
- [ ] ไม่มี horizontal scroll บน mobile/tablet (`scrollWidth <= clientWidth`)
- [ ] Navbar และ footer เหมือนกันทุกหน้า (ลิงก์ ข้อความ ลำดับ — Q-013, Q-014)
- [ ] ลิงก์ภายในทั้งหมดไม่ 404
- [ ] `<title>` ของแต่ละหน้าไม่ว่างและไม่ซ้ำกัน (รอค่า expected)
- [ ] Cookie banner แสดง/ซ่อนถูกต้องตาม consent (Q-011)
- [ ] Chat launcher แสดงตำแหน่งถูก (Q-022)
- [ ] ไม่มี console error ร้ายแรง

## 5. รหัสเคสรายหน้า

รหัสยืนยันแล้ว (2026-12-01) ไม่ใช้ `TC` เพราะชนกับโปรเจกต์ Jobs

| หน้า | รหัส | โฟลเดอร์เทส (`automation/tests/`) | Figma | ไฟล์ Test Case | สถานะ |
|---|---|---|---|---|---|
| Home | HM | `home/` | home.png | | |
| Menu | MN | `menu/` | menu.png | | |
| About Us | AB | `about-us/` | about-us.png | | |
| Get in Touch | GT | `get-in-touch/` | get-in-touch.png | | |
| Solution: EVP Platform | SP | `solutions/` | solution-platform.png | | |
| Solution: EVP Service | SS | `solutions/` | solution-service.png | | |
| Solution: EVP Media | SM | `solutions/` | solution-media.png | | |
| Solution: EVP Tech | ST | `solutions/` | solution-tech.png | | |
| Contact Us | CT | `contact-us/` | contact-us.png | | |
| Chat AI | CA | `chat-ai/` | chat-ai.png | | |
| Legal: Cookies Policy | CK | `legal/` | cookies-policy.png | | |
| Legal: Privacy Policy | PV | `legal/` | privacy-policy.png | | |
| Legal: Terms and Conditions | TM | `legal/` | terms-and-conditions.png | | |
| 404 | NF | `not-found/` | 404.png | | |

`solutions/` และ `legal/` รวมหลายหน้าในโฟลเดอร์เดียว แยกไฟล์ตามหน้า เช่น `solutions/platform.spec.ts`, `legal/cookies-policy.spec.ts`

### 5.1 จำนวนสิ่งที่ทดสอบได้และลำดับความสำคัญ

นับจำนวนบรรทัดที่มีแท็ก `[automate]` / `[manual]` / `[visual]` ใน `docs/requirements/<page>.md` (2026-12-01)

| รหัส | หน้า | automate | manual | visual | รวม | ลำดับความสำคัญ | สถานะ |
|---|---|---|---|---|---|---|---|
| MN | Menu | 29 | 2 | 4 | 35 | P1 | spec พร้อม · รอ BASE_URL |
| HM | Home | 35 | 5 | 4 | 44 | P1 | spec พร้อม (อ่าน Figma ละเอียดแล้ว 2026-12-01; มี 1 บรรทัดที่ติด 2 แท็ก) · รอ BASE_URL |
| GT | Get in Touch | 26 | 3 | 2 | 31 | P1 | spec พร้อม · รอ Q-009/Q-010 |
| CT | Contact Us | 28 | 3 | 2 | 33 | P1 | spec พร้อม (อ่าน Figma ละเอียดแล้ว 2026-12-01) |
| NF | 404 | 18 | 2 | 2 | 22 | P1 | spec พร้อม · รอ Q-073 |
| SP | EVP Platform | 26 | 3 | 5 | 34 | P2 | spec พร้อม |
| SS | EVP Service | 28 | 4 | 4 | 36 | P2 | spec พร้อม |
| SM | EVP Media | 27 | 4 | 6 | 37 | P2 | spec พร้อม |
| ST | EVP Tech | 33 | 3 | 10 | 46 | P2 | spec พร้อม (อ่าน Figma ละเอียดแล้ว 2026-12-01 รอบ 2 รวม section platform บน T/M; ช่องว่างที่เหลือ: ส่วนบนของ Visitor Platform บน Tablet และ bullets ของ Data Intelligence บน Tablet ยังเห็นไม่ครบใน crop) |
| AB | About Us | 27 | 4 | 3 | 34 | P2 | spec พร้อม (อ่าน Figma ละเอียดแล้ว 2026-12-01; เฟรมขวาเป็น EN ซ้ำกลุ่มซ้าย) |
| CA | Chat AI | 27 | 3 | 5 | 35 | P2 | spec พร้อม · รอ Q-066 |
| CK | Cookies Policy | 27 | 4 | 3 | 34 | P3 → ยกเป็น P2 สำหรับ cookie banner/consent (แสดงทุกหน้า + PDPA) | spec พร้อม (อ่าน Figma ละเอียดแล้ว 2026-12-01) |
| PV | Privacy Policy | 24 | 3 | 3 | 30 | P3 | spec พร้อม (อ่าน Figma ละเอียดแล้ว 2026-12-01) |
| TM | Terms and Conditions | 20 | 3 | 2 | 25 | P3 | spec พร้อม |
| | **รวม** | **375** | **46** | **55** | **476** | | |

ยอดตามลำดับความสำคัญ: P1 = 165 (MN, HM, GT, CT, NF) · P2 = 222 (SP, SS, SM, ST, AB, CA) · P3 = 89 (CK, PV, TM; CK ส่วน banner ยกเป็น P2)

## 6. เกณฑ์เริ่ม / เกณฑ์จบ (Entry / Exit criteria)
- เริ่ม: มี BASE_URL ที่เข้าถึงได้, route ยืนยันแล้ว, คำถาม P1 ที่ blocking ได้คำตอบ
- จบ: เคส P1 ผ่าน 100% บนทั้ง 5 projects, P2 ≥ 95%, ไม่มี defect ระดับ critical/high ค้าง, manual/visual check บันทึกผลครบ

## 7. ความเสี่ยงและข้อจำกัด
- ดีไซน์ยังมี placeholder (Lorem ipsum, ภาพว่าง, TBD) → visual baseline ยังทำไม่ได้
- ไม่มีดีไซน์ TH ของหลายหน้า และไม่มีข้อความ error/success → เคสติด `@assumption`
- WebKit ของ Playwright ไม่เท่ากับ Safari บนอุปกรณ์จริง 100%
- ฟอร์มอาจมี captcha ทำให้ automate การส่งไม่ได้

### 7.1 สิ่งที่ blocking
> อัปเดต 2026-12-01 (ตรวจบน UAT): `BASE_URL` ไม่ blocking แล้ว (รู้ URL UAT — Q-001); route/ปลายทางลิงก์ (Q-002, Q-005), meta viewport (Q-008), กลไกภาษา `/en/` `/th/` (Q-006) และ HTTP 404 จริง (Q-073) ได้คำตอบแล้ว

1. EVP Platform / Media / Tech ยังไม่ได้สร้าง — `/en/solutions/platform/`, `/en/solutions/media/`, `/en/solutions/tech/` ตอบ 404 บน UAT (Q-088) → เคส SP/SM/ST ยังรันไม่ได้, link checker ต้อง exclude ชั่วคราว
2. Chat AI ยังอยู่ระหว่างต่อ endpoint (Lark: In Progress) และยังไม่มี mock/test hook (Q-066)
3. Endpoint ของฟอร์ม และ test inbox ที่ปลอดภัยสำหรับการส่งจริง (Q-010; ฟอร์มส่งด้วย JS ไม่มี `action`), จุดเปิด Get in Touch/endpoint ของฟอร์ม 2 instance บน Home (Q-009)
4. คำถามที่ยังเปิดอยู่: breakpoint จริง (Q-007), โดเมน production (Q-004), carousel autoplay (Q-085), honeypot `website` (Q-086) และข้ออื่นที่สถานะ "รอตอบ"
- คำถามทั้งหมด: `docs/questions.md` (Q-001 – Q-088)

### 7.2 สถานะการพัฒนา (จาก Lark 2026-12-01)

| หน้า | สถานะ Dev | ใช้งานได้บน UAT |
|---|---|---|
| Home | Dev Done | ได้ (`/en/`) |
| About Us | Dev Done | ได้ (`/en/about-us/`) |
| Contact Us | Dev Done | ได้ (`/en/contact/`) |
| Get in Touch | Dev Done | ได้ (popup) |
| EVP Service | Dev Done | ได้ (`/en/solutions/service/`) |
| Cookies Policy (+ Cookie Consent Popup) | Dev Done | ได้ (`/en/cookies-policy/`) |
| Privacy Policy | Dev Done | ได้ (`/en/privacy-policy/`) |
| Terms and Conditions | Dev Done | ได้ (`/en/terms-and-conditions/`) |
| Chat AI | In Progress (ต่อ end point) | ปุ่ม "Open chat" มี แต่ endpoint ยังไม่เสร็จ |
| EVP Tech | In Progress (จัดวางโครงสร้างของหน้า) | ไม่ได้ (404) |
| EVP Platform | ยังไม่เริ่ม | ไม่ได้ (404) |
| EVP Media | ยังไม่เริ่ม | ไม่ได้ (404) |
| Menu, 404 | ไม่มี sub-task แยก | ได้ (navbar มีทุกหน้า; path ที่ไม่มีอยู่ตอบ 404 จริง) |

ยังไม่มีงานในสถานะ Waiting Test / QA

## 8. ตารางเวลา
- (รอกำหนดหลังได้ BASE_URL) ลำดับ: P1 → P2 → P3

## 9. การรายงานผล
- HTML report: `reports/html/`
- บันทึกและสิ่งค้าง: `NOTES.md`
