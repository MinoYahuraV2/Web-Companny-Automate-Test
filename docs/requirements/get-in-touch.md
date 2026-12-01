# Get in Touch

> ที่มา: Figma export `figma/get-in-touch.png` (7866×14080 px) ยังไม่มี URL จริง ข้อความ UI คัดลอกตามดีไซน์ทุกตัวอักษร

## ภาพรวม
- Get in Touch เป็น **popup/modal ฟอร์มติดต่อ** (lead form) ไม่ใช่หน้าแยก เปิดทับหน้าเว็บ (ในดีไซน์พื้นหลังเป็นหน้า Home)
- เฟรมตาม breakpoint: **Desktop · 1512**, **Tablet · 834**, **Mobile · 390** (px)
- สถานะที่ออกแบบไว้ (ครบทั้ง 3 breakpoint):
  1. 01 Default: "Empty form — opened from Home / Navbar CTA"
  2. 02 Interest Dropdown: "\"Your Interest\" dropdown open"
  3. 03 Filled: "All fields valid, ready to send"
  4. 04 Error: "Invalid email / phone format"
  5. 05 Required Missing: "Send Message pressed with required (*) fields empty"
  6. 06 Loading: "Sending… — button locked to prevent double submit (auto → Success 1.5s)"
  7. 07 Success: "Message sent — Back to Home / ✕ → Homepage"
  8. 08 Send Failed: "Network / server error — form data is kept, user can try again"
- มีส่วน "Components — Form & dropdown parts" (ฟอร์มเปล่า, checkbox "Option" สถานะไม่เลือก/เลือก, รายการ dropdown "Option / Description" ปกติ/hover) และแผง "Dev Notes · Get in Touch" 7 ข้อ

## โครงสร้างหน้า
- **หัว modal**: หัวเรื่อง "Get in Touch" (ไล่สีส้ม→ฟ้า) + ปุ่มปิด X มุมขวาบน
- **คอลัมน์ซ้าย (ฟอร์ม)**: Name, Company Email, Phone, Your Interest, Your Message, ปุ่ม "SEND MESSAGE" (gradient ส้ม→ฟ้า→เขียว เต็มความกว้าง)
- **คอลัมน์ขวา (Desktop)**: ข้อความมีเส้นแนวตั้งสีส้มด้านซ้าย: "We bring together creativity, technology, media, and innovation to create meaningful experiences, connect people, and empower businesses through a complete ecosystem of solutions." + ภาพ placeholder (ลายตารางหมากรุก = ยังไม่มีภาพจริง)
- **พื้นหลัง**: หน้าเว็บ (Navbar: Home, About Us, Solution for Event ▾, Contact Us, EN | TH; ตัวเลข 15M+, 11M+, 800+ Happy Clients, 10M+ Total Followers) ถูก overlay มืด

## องค์ประกอบที่โต้ตอบได้

| # | ฟิลด์ (label) | ชนิด | บังคับ | Placeholder | กติกา (Dev Notes) | Error |
|---|---|---|---|---|---|---|
| 1 | Name * | text | ใช่ | Your name | 2–100 ตัวอักษร | Please enter your name |
| 2 | Company Email * | email | ใช่ | Your company email | รูปแบบอีเมล (ไม่บังคับโดเมนบริษัท แต่แนะนำ/เตือนถ้าเป็น gmail/hotmail ได้) | Please enter a valid email address, e.g. name@company.com |
| 3 | Phone | country code dropdown (ค่าเริ่ม "+66") + tel | ไม่ | Your phone | ตัวเลข 9–10 หลัก | Please enter a valid phone number (9–10 digits) |
| 4 | Your Interest * | dropdown (Mobile = bottom sheet picker) | ใช่ | Select an option | ค่าเริ่มต้นตามหน้าที่เปิด (ดู Dev Notes 03) | Please select your interest |
| 5 | Your Message | textarea | ไม่ | Your message... | สูงสุด 1,000 ตัวอักษร | — |

- **ตัวเลือก Your Interest** (หน้า Home / Navbar) — ชื่อ + คำอธิบาย:
  - Platform for Event — Eventpass App, eventmate, EventConnex
  - Service for Event — Business Matching, Registration & Ticketing, Event Tools, Event Promotion
  - Media for Event — Content, Influencer Connect, Marketing Solution
  - Tech for Event — Visitor, Organizer, Venue, Exhibitor Platform & more
  - Other / General Inquiry — Not sure yet? Tell us what you need
- ตัวเลือกในรายการ country code (+66 ▾): ไม่ปรากฏในดีไซน์
- **ปุ่ม SEND MESSAGE**: กดได้เสมอ (ไม่ disable); Loading → spinner + "SENDING..." และล็อกปุ่ม/ทุกช่อง
- **Success** (ซ่อนฟอร์ม): ไอคอนเช็ควงกลมส้ม, "Thank you, Nattaya!" (= "Thank you, {ชื่อ}!"), "We've received your message. Our team will contact you at **nattaya@brightexpo.co.th** within 1 business day.", ปุ่ม "BACK TO HOME", ปุ่ม X
- **Send Failed**: กรอบแดงเหนือปุ่ม: "We couldn't send your message" / "Something went wrong on our side or your connection dropped. Your information is still here — please try again." ข้อมูลในฟอร์มคงอยู่
- **Consent checkbox / PDPA: ไม่พบในดีไซน์** (checkbox ใน Components น่าจะใช้กับ multi-select ของหน้า EVP Tech)
- ข้อมูลตัวอย่างในดีไซน์: Nattaya Srisuk, nattaya@brightexpo.co.th, +66 81 234 5678, Platform for Event, ข้อความ "We are planning a 3-day trade exhibition in Bangkok for around 5,000 visitors and 200 exhibitors. We would like a demo of your registration, ticketing and business matching solutions." ตัวอย่าง error: "nattaya@brightexpo", "81 234"

## ความต่างระหว่าง Desktop / Tablet / Mobile
- **Desktop 1512**: modal กลางจอ + พื้นหลังมืด, 2 คอลัมน์ (ฟอร์มซ้าย / ข้อความ+ภาพขวา), ฟิลด์เรียงแนวตั้ง 1 คอลัมน์
- **Tablet 834**: modal กลางจอ, ข้อความแนะนำอยู่ใต้หัวเรื่อง (ไม่มีภาพ), ฟิลด์ grid 2 คอลัมน์ (Name | Company Email, Phone | Your Interest), Your Message และปุ่มเต็มความกว้าง; dropdown เปิดแบบ list ลอยใต้ช่อง (ลูกศรเป็น ▴ เมื่อเปิด)
- **Mobile 390**: bottom sheet, ฟิลด์ 1 คอลัมน์; Your Interest เปิดเป็น bottom sheet picker มีหัว "Your Interest" + X และ handle ด้านบน; Success แสดงเป็นการ์ดเล็ก
- รายละเอียดเล็กของ Mobile บางจุดตัวเล็กมากในภาพ (อ่านไม่ออก) ถ้าไม่ zoom ต้นฉบับ Figma

## Dev Notes / กติกาที่ระบุในดีไซน์
**01 · เปิด Popup**
- เปิดจาก: ปุ่ม Get in Touch บน Navbar, CTA ใน Hero/section ต่างๆ, ปุ่ม Get in Touch ท้ายหน้า
- Desktop: modal กลางจอ + พื้นหลังมืด · Tablet: modal กลางจอ · Mobile: bottom sheet
- ปิด: ปุ่ม X, กด Esc, คลิกพื้นหลังมืด · ล็อก scroll ของหน้าด้านหลังขณะเปิด
- ถ้ากรอกข้อมูลไปแล้วแล้วปิด: เก็บค่าไว้ เปิดใหม่ใน session เดียวกันยังอยู่

**02 · ฟิลด์ในฟอร์ม** — ตามตารางข้างบน; เครื่องหมาย * = ช่องบังคับ

**03 · Your Interest (ค่าเริ่มต้นตามหน้า)**
- หน้า Home / Navbar: Platform for Event, Service for Event, Media for Event, Tech for Event, Other / General Inquiry
- หน้า EVP Platform / Service / Media: ตัวเลือกย่อยของ solution นั้น (ดู frame Your Interest ของแต่ละหน้า)
- หน้า EVP Tech: เลือกได้หลายข้อ (multi-select) ตามรายการ capability
- เปิดจากหน้า EVP ให้เลือกค่าเริ่มต้นตาม solution ของหน้านั้นไว้ให้
- Mobile ใช้ picker แบบ bottom sheet แทน dropdown

**04 · Validation**
- ตรวจตอนออกจากช่อง (on blur) และตอนกด Send Message
- ปุ่ม Send Message กดได้ตลอด (ไม่ disable) · กดแล้วถ้าไม่ครบ ให้แสดง error ทุกช่องที่ผิด และเลื่อน + focus ไปช่องแรกที่ผิด
- ช่องที่ผิด: ขอบแดง + ข้อความแดงใต้ช่อง · แก้ถูกแล้ว error หายทันที
- ข้อความ error: Please enter your name / Please enter a valid email address, e.g. name@company.com / Please enter a valid phone number (9–10 digits) / Please select your interest

**05 · Loading**
- กด Send Message แล้วปุ่มเปลี่ยนเป็น spinner + "Sending…"
- ล็อกปุ่มกันกดซ้ำ (double submit) และล็อกช่องกรอกทั้งหมด
- Timeout ประมาณ 15 วินาที ถ้าเกินให้ไปสถานะ Send Failed

**06 · Success**
- ซ่อนฟอร์ม แสดงไอคอนเช็ค + "Thank you, {ชื่อ}!"
- ข้อความยืนยันแสดงอีเมลที่ผู้ใช้กรอก: "Our team will contact you at {email} within 1 business day."
- ปุ่ม Back to Home หรือ X = ปิด popup (ถ้าเปิดจากหน้าอื่นให้อยู่หน้าเดิม)
- ล้างค่าในฟอร์มหลังส่งสำเร็จ · ส่ง event analytics: generate_lead

**07 · Send Failed**
- แสดงเมื่อ API ตอบ 5xx, timeout หรือไม่มีการเชื่อมต่อ
- เก็บข้อมูลที่กรอกไว้ครบ ห้ามล้างฟอร์ม
- กรอบแจ้งเตือนแดงเหนือปุ่ม · role="alert" · หายเมื่อกดส่งใหม่หรือแก้ข้อมูล
- ถ้า error ซ้ำ: แสดงอีเมล/เบอร์โทรของบริษัทเป็นช่องทางสำรอง

## สิ่งที่ทดสอบได้
> **การส่งจริงต้องปิดไว้เป็นค่าเริ่มต้น**: ใช้ `page.route()` mock API (200 / 5xx / delay / abort) เปิดส่งจริงเฉพาะเมื่อตั้ง env flag ชัดเจนบน environment ทดสอบ

เปิด/ปิด
- [automate] เปิด popup ได้จาก Navbar, CTA Hero/section, ปุ่มท้ายหน้า
- [automate] ปิดด้วย X, Esc, คลิก backdrop
- [automate] body scroll ถูกล็อกขณะเปิด
- [automate] กรอกแล้วปิด → เปิดใหม่ใน session เดิม ค่ายังอยู่
- [automate] Mobile 390 แสดงเป็น bottom sheet; Desktop/Tablet เป็น modal กลางจอ
ฟิลด์
- [automate] label, * และ placeholder ตรงตามตาราง (Name/Company Email/Your Interest มี *, Phone/Your Message ไม่มี)
- [automate] Phone ค่าเริ่ม +66
- [automate] Your Interest (Home) มี 5 ตัวเลือก ชื่อ+คำอธิบายถูกต้องตามลำดับ
- [automate] Mobile เปิด Your Interest เป็น bottom sheet picker มีหัว "Your Interest" + X
- [automate] เปิดจากหน้า EVP Platform/Service/Media → ค่าเริ่มต้นตาม solution; EVP Tech → multi-select (checkbox)
- [automate] Your Message จำกัด 1,000 ตัวอักษร
Validation
- [automate] Name: ว่าง/1 ตัว → error; 2 และ 100 ตัวผ่าน; 101 ตัว → error
- [automate] Email รูปแบบผิด (เช่น nattaya@brightexpo) → error ข้อความตรง; gmail/hotmail ไม่ถูกบล็อก
- [automate] Phone 8 หลัก/11 หลัก/ตัวอักษร → error; 9 และ 10 หลักผ่าน; เว้นว่างผ่าน
- [automate] กด Send ทั้งที่ว่าง → error ทุกช่องบังคับพร้อมกัน, ปุ่มไม่ disable, focus ไปช่องแรกที่ผิด
- [automate] validation on blur; แก้ถูกแล้ว error หายทันที
- [automate] ช่องที่ผิดมีขอบแดง (ตรวจ class/aria-invalid) และแนะนำ aria-describedby เชื่อม error
ส่งฟอร์ม (mock)
- [automate] ระหว่างส่ง: ปุ่ม "Sending…" + spinner, ปุ่มและทุกช่อง disabled, กดซ้ำส่ง request เดียว
- [automate] mock 200 → Success: "Thank you, {ชื่อ}!" และอีเมลที่กรอกในข้อความยืนยัน
- [automate] Back to Home / X ปิด popup และอยู่หน้าเดิม (ถ้าเปิดจากหน้าอื่น)
- [automate] หลังสำเร็จ เปิดใหม่ฟอร์มว่าง
- [automate] event analytics `generate_lead` ถูกส่ง (ดัก dataLayer/request)
- [automate] mock 5xx / abort / delay >15s → Send Failed, role="alert", ข้อความตรง, ข้อมูลไม่หาย
- [automate] alert หายเมื่อแก้ข้อมูลหรือกดส่งใหม่
- [automate] fail ซ้ำ → แสดงอีเมล/เบอร์บริษัทสำรอง
- [automate] payload ที่ส่งมีค่าฟิลด์ครบ (ตรวจ request body)
Visual / manual
- [visual] screenshot ทั้ง 8 สถานะ × 3 breakpoint เทียบดีไซน์ (gradient หัวเรื่อง/ปุ่ม, layout 2 คอลัมน์ Tablet)
- [visual] hover state ของรายการ dropdown
- [manual] keyboard: Tab order, focus trap ใน modal, focus กลับปุ่มที่เปิดเมื่อปิด
- [manual] screen reader อ่าน label/error/alert
- [manual] ส่งจริงบน staging 1 ครั้ง ตรวจว่าทีมได้รับ lead/อีเมล

## คำถาม/จุดไม่ชัดเจน
1. ไม่มี consent checkbox / ลิงก์ Privacy Policy (PDPA) ในฟอร์ม — ตั้งใจหรือขาด?
2. ภาพคอลัมน์ขวาเป็น placeholder — ภาพจริงคืออะไร? Tablet/Mobile ไม่แสดงภาพ ใช่หรือไม่?
3. รายการ country code นอกจาก +66 มีอะไรบ้าง? กติกา 9–10 หลักใช้กับทุกประเทศหรือเฉพาะ +66? รับเลข 0 นำหน้า/ช่องว่างไหม?
4. คำเตือนอีเมล gmail/hotmail "ได้" — จะทำหรือไม่ และข้อความเตือนคืออะไร?
5. Your Message มี character counter ไหม? พิมพ์เกิน 1,000 ถูกตัดหรือขึ้น error (ไม่มีข้อความ error ในดีไซน์)?
6. Name ยาวเกิน 100 หรือ 1 ตัว ใช้ข้อความ error เดียวกัน "Please enter your name" หรือไม่?
7. หัวเฟรม Loading ระบุ "auto → Success 1.5s" ขัดกับ Dev Notes timeout 15 วินาที — 1.5s เป็นแค่ prototype ใช่หรือไม่?
8. หัวเฟรม Success "Back to Home / ✕ → Homepage" ขัดกับ Dev Notes "ถ้าเปิดจากหน้าอื่นให้อยู่หน้าเดิม" — ยึดข้อไหน?
9. อีเมล/เบอร์โทรบริษัทสำรองเมื่อ fail ซ้ำคืออะไร และ "ซ้ำ" = กี่ครั้ง?
10. ตัวเลือก Your Interest ของหน้า EVP Platform/Service/Media/Tech อ้างถึง "frame Your Interest ของแต่ละหน้า" ซึ่งไม่อยู่ในไฟล์นี้
11. ข้อความในฟอร์มรองรับภาษา TH (สลับ EN | TH) หรือไม่ — ไม่มีดีไซน์เวอร์ชันไทย
12. API endpoint/สัญญา payload และ field name ยังไม่ระบุ; มี anti-spam (captcha/honeypot) หรือไม่?
