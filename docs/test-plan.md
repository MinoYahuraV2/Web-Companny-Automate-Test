# Test Plan – EVP Group Corporate Website

> ผู้รับผิดชอบเนื้อหา: QA + BA (AWS Quick) · ส่วน automation: Kiro

## 1. ขอบเขต (Scope)
- หน้าที่ทดสอบ (อ้างอิงภาพใน `figma/`)
- สิ่งที่ไม่ทดสอบ (Out of scope)

## 2. อ้างอิง
- Figma: `figma/*.png`
- Requirement รายหน้า: `docs/requirements/`
- Test Case รายหน้า: `testcases/*.csv`

## 3. สภาพแวดล้อม (Environment)
- URL ที่ใช้ทดสอบ: (รอ dev)
- Browser: Chromium และ WebKit (Playwright) WebKit ใช้แทน Safari บน iPad / iPhone
- ขนาดจอ: Desktop 1512 / Tablet 834 / Mobile 390 (ตาม Figma) project: desktop, tablet-chromium, tablet-webkit, mobile-chromium, mobile-webkit

## 4. แนวทางการทดสอบ
- Automate / Manual (เกณฑ์การเลือก)
- Tag: `@automate`, `@manual`, `@assumption`, `@needs-data`, `@submit`
- ฟอร์ม (Contact Us / Get in Touch): ไม่กดส่งจริง ยกเว้นตั้ง `ALLOW_SUBMIT=yes`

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

## 6. เกณฑ์เริ่ม / เกณฑ์จบ (Entry / Exit criteria)

## 7. ความเสี่ยงและข้อจำกัด

## 8. ตารางเวลา

## 9. การรายงานผล
- HTML report: `reports/html/`
- บั๊กและสิ่งค้าง: `NOTES.md`
