# Cookies Policy

> ที่มา: Figma export `figma/cookies-policy.png` (10049×9732 px) · โปรเจกต์ Web Companny (EVP Group Corporate Website) · ยังไม่มี URL จริง
> Tiles ที่ใช้อ่าน: `tmp/cookies-policy/*.jpg`

## ภาพรวม
หน้า Cookies Policy (ลิงก์จาก Footer) อธิบายว่า Eventpass Group ใช้คุกกี้อย่างไรและผู้ใช้ควบคุมได้อย่างไร (อ้างอิง PDPA) พร้อมดีไซน์ **Cookie consent banner** และ **Cookie settings modal**

Frames ที่พบ (ความกว้างวัดจาก export โดยประมาณ — export อาจไม่ใช่ scale 1x จึงไม่ใช่ค่า breakpoint จริง):
| Frame | ตำแหน่งในภาพ | กว้างโดยประมาณ (px export) |
|---|---|---|
| Cookies Policy – Desktop | แถวบน ซ้าย | ~1520 |
| Cookies Policy – Tablet (มี browser chrome) | แถวบน กลาง | ~835 |
| Cookies Policy – Mobile (status bar 9:41, URL `eventthai.com`) | แถวบน ขวา | ~395 |
| Toggle states (off / on / always-on) | ชิ้นส่วนเล็ก | ~275 |
| Cookie settings modal – Desktop (overlay บนหน้า policy) | แถวกลาง | ~1520 |
| Cookie settings modal – Tablet | แถวกลาง | ~880 |
| Cookie settings – Mobile (bottom sheet) | แถวกลาง | ~440 |
| Cookie banner variants (Desktop / Tablet / Mobile) บนพื้นเทา | แถวล่าง ซ้าย | ~1357 |
| Home + Banner – Desktop EN / Desktop TH | แถวล่าง | ~1520 ต่อเฟรม |
| Home + Banner – Tablet EN / TH | แถวล่าง | ~900 ต่อเฟรม |
| Home + Banner – Mobile EN / TH | แถวล่าง | ~400 ต่อเฟรม |

## โครงสร้างหน้า
1. Header: โลโก้ EVENTPASS GROUP / PASSION FOR EVENTS · เมนู `Home`, `About Us`, `Solution for Event` (มี dropdown ˅), `Contact Us` · สลับภาษา `EN | TH` · ปุ่ม `Get in Touch` · เส้นโค้ง gradient ใต้ header (Mobile: hamburger ☰)
2. Hero (พื้นเทาอ่อน): Breadcrumb `Home / Cookies Policy` · H1 `Cookies Policy` (gradient ส้ม→ฟ้า→เขียว) · คำโปรย “How Eventpass Group uses cookies and similar technologies on this website, and how you can control them.” · `Last updated: 16 November 2026` · เส้น gradient สั้น
3. สารบัญ — Desktop: sidebar ซ้าย หัวข้อ `ON THIS PAGE` (รายการ active = `Who we are` สีส้มพร้อมแถบซ้าย); Tablet/Mobile: accordion `On this page ˅`
   รายการ TOC (verbatim): Who we are · What are cookies? · Types of cookies we use · Cookies on this Website · Third-party cookies · How to manage your cookies · How long we keep cookie data · Your rights · Changes to this policy · Contact us
4. เนื้อหา (หัวข้อ verbatim + สรุป):
   - **1. Who we are** — eventpass.co ดำเนินการโดย Eventthai Co., Ltd. (“Eventpass Group”), 47/313 Kaitak Building, 5th Floor, Popular Road, Ban Mai, Pak Kret, Nonthaburi 11120 เป็น data controller ตาม PDPA B.E. 2562 (2019); ให้อ่านร่วมกับ Privacy Policy
   - **2. What are cookies?** — นิยามคุกกี้/เทคโนโลยีคล้ายกัน (pixels, tags) + bullet 3 ข้อ: First-party, Third-party, Session vs persistent
   - **3. Types of cookies we use** — ตาราง (Category | What it does | Consent):
     | Category | What it does | Consent |
     |---|---|---|
     | Strictly necessary | Keeps the Website working and secure, and remembers your cookie choices. | Always on |
     | Functional | Remembers your language (EN/TH) and supports the live chat and Get in Touch form. | Required |
     | Analytics | Shows which pages and solutions people view, so we can improve the Website. | Required |
     | Marketing | Measures our campaigns and shows relevant Eventpass ads on other sites and social media. | Required |
     ตามด้วย: “We only set functional, analytics and marketing cookies after you allow them. You can change your choice at any time (see section 6).”
   - **4. Cookies on this Website** — ตาราง (Cookie | Provider | Category | Purpose | Expires):
     | Cookie | Provider | Category | Purpose | Expires |
     |---|---|---|---|---|
     | cookie_consent | Eventpass Group | Necessary | Stores your cookie choices | 12 months |
     | lang | Eventpass Group | Functional | Remembers your language (EN/TH) | 12 months |
     | chat_session | Eventpass Group | Functional | Keeps your live chat open | Session |
     | _ga | Google Analytics 4 | Analytics | Distinguishes unique visitors | 2 years |
     | _ga_<ID> | Google Analytics 4 | Analytics | Keeps the state of a visit | 2 years |
     | _fbp | Meta Pixel | Marketing | Measures Facebook/Instagram ads | 3 months |
     | _gcl_au | Google Ads | Marketing | Measures ad conversions | 3 months |
   - **5. Third-party cookies** — พาร์ทเนอร์ (Google, Meta) อาจประมวลผลนอกประเทศไทยตามนโยบายของตน
   - **6. How to manage your cookies** — bullet: Cookie settings บนเว็บ (Accept all / Reject all / เลือกตามหมวด, เปลี่ยนได้ผ่าน Cookie Settings ใน footer), Browser settings (Chrome, Safari, Firefox, Edge), Opt-out tools (GA opt-out add-on, Meta ad preferences); หมายเหตุ block strictly necessary แล้วบางส่วนอาจใช้ไม่ได้ · กล่อง CTA: **“Manage your cookie preferences”** / “Turn functional, analytics and marketing cookies on or off at any time.” + ปุ่ม `Cookie Settings`
   - **7. How long we keep cookie data** — ตามอายุใน section 4; Analytics เก็บ ≤14 เดือน; บันทึก consent เก็บ ≤3 ปี
   - **8. Your rights** — สิทธิตาม PDPA (เข้าถึง แก้ไข ลบ โอนย้าย คัดค้าน/จำกัด ถอนความยินยอม) ร้องเรียน PDPC ได้
   - **9. Changes to this policy** — อัปเดตพร้อมวันที่ “Last updated” ใหม่ และขอ consent ใหม่หากเปลี่ยนแปลงสำคัญ
   - **10. Contact us** — การ์ด: `Eventthai Co., Ltd. (Eventpass Group)` · 47/313 Kaitak Building, 5th Floor, Popular Road, Ban Mai, Pak Kret, Nonthaburi 11120, Thailand · `Tel. 02 115 4050 · info@eventpass.co · Data Protection Officer: dpo@eventthai.com`
5. Footer: โลโก้ · `Eventthai Co., Ltd.` · 47/313 Popular Road, Ban Mai Subdistrict, Pak Kret District, Nonthaburi 11120 · คอลัมน์ **Service**: Eventpass Platform, Eventpass Service, Eventpass Media, Eventpass Tech · **About**: Eventpass Group, Leadership, Milestones · **Company**: Contact Us, Careers · ลิงก์ล่าง: `Cookies Policy | Term and Conditions | Privacy Policy` · `© 2026 Eventthai. All Rights Reserved.`

## องค์ประกอบที่โต้ตอบได้
### Cookie banner (แสดงบนหน้า Home ด้านล่าง ลอยเหนือเนื้อหา; มีปุ่ม live chat ลอยมุมขวาล่าง)
- EN: Title `We value your privacy` · Body “We use cookies to keep our website working, remember your language and, with your permission, understand how our website is used and show you relevant Eventpass content.” · ลิงก์ `Read our Cookies Policy` · ปุ่ม `Cookie Settings` (outline), `Reject all`, `Accept all` (gradient ทั้งคู่ — น้ำหนักเท่ากัน)
- TH: Title `เราใส่ใจความเป็นส่วนตัวของคุณ` · Body “เราใช้คุกกี้เพื่อให้เว็บไซต์ทำงานได้ จดจำภาษาที่คุณเลือก และเมื่อได้รับความยินยอม เพื่อวิเคราะห์การใช้งานเว็บไซต์และแสดงเนื้อหาของ Eventpass ที่ตรงกับความสนใจของคุณ” · ลิงก์ `อ่านนโยบายคุกกี้` · ปุ่ม `ตั้งค่าคุกกี้`, `ปฏิเสธทั้งหมด`, `ยอมรับทั้งหมด`
- ลำดับปุ่ม: Desktop/Tablet = Cookie Settings, Reject all, Accept all (แถวเดียว ชิดขวา); Mobile = `Reject all` + `Accept all` แถวบน, `Cookie Settings` เต็มความกว้างแถวล่าง

### Cookie settings modal
- Title `Cookie settings` + ปุ่มปิด `✕`
- Intro: “Choose which cookies Eventpass Group may use. You can change your choice at any time from Cookie Settings in the footer.” + ลิงก์ `Read our Cookies Policy`
- หมวด (แต่ละหมวดมี toggle + คำอธิบาย + ลิงก์ขยาย `Show cookies (n) ˅`):
  | หมวด | สถานะในดีไซน์ | คำอธิบาย | Show cookies |
  |---|---|---|---|
  | Strictly necessary | ป้าย `Always on` (เขียว) + toggle สีส้มอ่อน (disabled/locked) | Needed for the website to work and to remember your cookie choices. These cannot be switched off. | (1) |
  | Functional | ON (gradient) | Remembers your language (EN/TH) and keeps the live chat and Get in Touch form working smoothly. | (2) |
  | Analytics | OFF (เทา) | Helps us understand which pages and solutions visitors use, so we can improve the website. | (2) |
  | Marketing | OFF (เทา) | Measures our campaigns and shows relevant Eventpass ads on other websites and social media. | (2) |
- ปุ่ม: `Reject all`, `Accept all` (outline), `Save my choices` (gradient primary)
- Toggle states component: off (เทา) / on (gradient) / always-on (ส้มอ่อน)

### อื่นๆ
- TOC anchors 10 รายการ → เลื่อนไป section; มี active state
- ปุ่ม `Cookie Settings` ในกล่อง Section 6 (คาดว่าเปิด modal)
- Header nav, EN/TH, Get in Touch, footer links, breadcrumb `Home`
- อีเมล `info@eventpass.co`, `dpo@eventthai.com` และเบอร์โทร (ไม่ชัดว่าเป็นลิงก์ mailto/tel หรือไม่)

## ความต่างระหว่าง Desktop / Tablet / Mobile
| ส่วน | Desktop | Tablet | Mobile |
|---|---|---|---|
| Header | เมนูเต็ม + EN/TH + Get in Touch | EN/TH + Get in Touch + hamburger (อ่านจาก thumbnail) | โลโก้ + hamburger |
| TOC | Sidebar `ON THIS PAGE` | Accordion `On this page` | Accordion `On this page ˅` |
| ตาราง Section 3/4 | ตารางหลายคอลัมน์ | ตารางหลายคอลัมน์ | เปลี่ยนเป็นการ์ดซ้อน (label/value) ต่อแถว |
| Footer | 4 คอลัมน์ | จัดกลาง/เรียงใหม่ | เรียงแนวตั้ง |
| Cookie settings | Modal กลางจอ + overlay | Modal กลางจอ | Bottom sheet (มี drag handle) ปุ่ม `Save my choices` เต็มกว้างด้านบน, Reject/Accept แถวล่าง, footer ปุ่ม sticky เนื้อหา scroll |
| Banner | แถวเดียว ไอคอนซ้าย ปุ่มขวา | หัวเรื่อง+ไอคอนบน เนื้อหา ปุ่มล่างขวา | ปุ่ม 2+1 แถว |

## Dev Notes / กติกาที่ระบุในดีไซน์
- ไม่พบ annotation/Dev note เป็นข้อความแยกในภาพ กติกาต่อไปนี้มาจากเนื้อหาในดีไซน์:
  - Functional/Analytics/Marketing ตั้งได้หลังผู้ใช้อนุญาตเท่านั้น (Section 3)
  - Strictly necessary ปิดไม่ได้ (Always on)
  - เปลี่ยน/ถอน consent ได้ทุกเมื่อผ่าน Cookie Settings ใน footer (แต่ footer ในดีไซน์ **ไม่มี** ลิงก์ “Cookie Settings” — ดูคำถาม)
  - cookie_consent อายุ 12 เดือน; บันทึก consent เก็บ ≤3 ปี; ขอ consent ใหม่เมื่อนโยบายเปลี่ยนสำคัญ
  - Reject all และ Accept all มีความเด่นเท่ากันใน banner

## สิ่งที่ทดสอบได้
- [automate] หน้า Cookies Policy แสดง breadcrumb `Home / Cookies Policy`, H1 `Cookies Policy`, `Last updated: 16 November 2026`
- [automate] มี H2 ครบ 10 หัวข้อ เรียงตามลำดับ 1–10 ตามข้อความ verbatim
- [automate] TOC มี 10 รายการ ข้อความตรงกับหัวข้อ และคลิกแล้ว scroll ไปยัง section ที่ถูกต้อง (URL hash/in-viewport)
- [automate] TOC active state เปลี่ยนตาม section ที่ scroll ถึง (Desktop)
- [automate] Tablet/Mobile: TOC เป็น accordion `On this page` เปิด/ปิดได้
- [automate] ตาราง Section 3 มี 4 แถวและค่า Consent ตรงดีไซน์
- [automate] ตาราง Section 4 มี 7 คุกกี้ ชื่อ/Provider/Category/Purpose/Expires ตรงดีไซน์
- [automate] Mobile: ตารางแสดงแบบการ์ดและไม่มี horizontal scroll ของหน้า
- [automate] ปุ่ม `Cookie Settings` ใน Section 6 เปิด modal Cookie settings
- [automate] Contact card แสดงที่อยู่, Tel. 02 115 4050, info@eventpass.co, dpo@eventthai.com
- [automate] Footer links `Cookies Policy`, `Term and Conditions`, `Privacy Policy` และคอลัมน์ Service/About/Company ครบ
- [automate] ครั้งแรกที่เข้าเว็บ (ไม่มี cookie_consent) แสดง banner `We value your privacy`
- [automate] Banner: ลิงก์ `Read our Cookies Policy` ไปหน้า Cookies Policy
- [automate] `Accept all` → banner ปิด, ตั้ง `cookie_consent` ที่บันทึกทุกหมวด = allowed, ไม่แสดง banner เมื่อ reload
- [automate] `Reject all` → banner ปิด, ไม่มี `_ga`, `_ga_<ID>`, `_fbp`, `_gcl_au`, (และ `lang`/`chat_session` ตามนิยาม functional) ถูกตั้ง
- [automate] ก่อนให้ consent ไม่มีคุกกี้ analytics/marketing ถูกตั้ง และไม่มี request ไป GA4/Meta/Google Ads
- [automate] Modal: Strictly necessary toggle disabled + ป้าย `Always on`
- [automate] Modal: สถานะเริ่มต้น toggle (ตามดีไซน์ Functional=ON, Analytics/Marketing=OFF — รอยืนยัน)
- [automate] Modal: `Show cookies (n)` ขยายแสดงจำนวนคุกกี้ตรงกับ n (1/2/2/2) และตรงกับตาราง Section 4
- [automate] Modal: `Save my choices` บันทึกตาม toggle; `Reject all`/`Accept all` ทำงานใน modal; `✕` ปิดโดยไม่บันทึก (รอยืนยัน)
- [automate] Modal: Esc ปิด, focus trap, role=dialog + aria-modal, toggle เป็น role=switch พร้อม aria-checked
- [automate] สลับ TH แล้ว banner แสดงข้อความไทย `เราใส่ใจความเป็นส่วนตัวของคุณ` และปุ่ม `ตั้งค่าคุกกี้` / `ปฏิเสธทั้งหมด` / `ยอมรับทั้งหมด`
- [automate] Mobile: ลำดับปุ่ม banner (Reject/Accept แถวบน, Cookie Settings เต็มกว้าง) และ settings เป็น bottom sheet ปุ่ม sticky
- [automate] cookie_consent มีอายุ ~12 เดือน
- [manual] เปลี่ยน consent ภายหลังแล้วคุกกี้ที่ถูกถอนถูกลบจริง และ tag หยุดยิง
- [manual] ตรวจเนื้อหาข้อกฎหมายกับทีม Legal/DPO และเวอร์ชันภาษาไทยของหน้า policy
- [manual] Banner ไม่บังปุ่ม live chat / CTA สำคัญ และ keyboard ใช้งานได้ครบ
- [visual] H1 gradient, เส้นโค้ง header, แถบ active TOC, gradient ปุ่ม, toggle 3 สถานะ
- [visual] Snapshot หน้า policy / banner / modal ทั้ง 3 viewport ทั้ง EN/TH

รวม 29 checks (automate 24, manual 3, visual 2)

## คำถาม/จุดไม่ชัดเจน
1. Section 3 คอลัมน์ Consent เขียน “Required” สำหรับ Functional/Analytics/Marketing — หมายถึง “ต้องขอความยินยอม” ใช่ไหม? คำนี้อาจสื่อผิดว่า “จำเป็น” ควรใช้ “Consent required”/“Opt-in”
2. ค่าเริ่มต้นของ toggle: ดีไซน์ modal แสดง Functional = ON ก่อนผู้ใช้เลือก ขัดกับ “only set … after you allow them” (PDPA opt-in) — ค่าเริ่มต้นควรเป็น OFF ทั้งหมดหรือไม่?
3. ข้อความระบุ “Cookie Settings in the footer” แต่ footer ในดีไซน์มีแค่ Cookies Policy / Term and Conditions / Privacy Policy — ต้องเพิ่มลิงก์ Cookie Settings ใน footer หรือไม่?
4. Domain ไม่สอดคล้อง: เนื้อหาเขียน eventpass.co แต่ mobile URL bar คือ `eventthai.com`; email info@eventpass.co vs dpo@eventthai.com
5. Banner แสดงทุกหน้าหรือเฉพาะ Home? ตำแหน่ง (bottom floating) บนหน้า Cookies Policy เอง? กด `✕`/คลิก overlay แล้วถือเป็น reject หรือไม่บันทึก?
6. หน้า Cookies Policy ฉบับภาษาไทยไม่มีในดีไซน์ (มีเฉพาะ banner TH) — ต้องแปลหรือไม่? Modal TH ก็ไม่มี
7. Breakpoint จริง (1440/768/375?) — ความกว้างที่วัดจาก export เป็นค่าประมาณ
8. “Show cookies (n)” ขยายแล้วแสดงอะไร (ไม่มีดีไซน์ state ขยาย); Strictly necessary (1) แต่ Functional (2) ขณะที่ตารางมี Necessary 1, Functional 2, Analytics 2, Marketing 2 — สอดคล้อง ✓ แต่ลำดับ/รูปแบบไม่ระบุ
9. Footer “Term and Conditions” (ไม่มี s) — ตั้งใจหรือพิมพ์ผิด?
10. TOC บน Tablet/Mobile มี sticky หรือไม่; เบอร์โทร/อีเมลเป็นลิงก์ tel:/mailto: หรือไม่
