# Checklist ตรวจ Task ของ Dev — Web Companny

> ตรวจว่า task ที่ dev แจ้งว่าเสร็จใน Lark (Sprint: Web Companny, view "All - Group by Sprint") เสร็จจริงไหม โดยดูจากเว็บ UAT
> - **UAT:** https://eventpass-group-uat.eventpass.biz
> - **ผู้ตรวจ:** AWS Quick (QA+BA) ส่วน Kiro ช่วยเก็บหลักฐานและรันเทสอัตโนมัติ
> - **อัปเดตล่าสุด:** 2026-12-04 10:15 (เวลาไทย)
> - **รายชื่อ task ต้นทาง:** `docs/dev-tasks-2026-12-01.md`
> - **หลักฐาน (ภาพ + JSON):** `reports/task-check/2026-12-01/` แคปเมื่อราว 16:30 ด้วย Chromium ที่ 1512 / 834 / 390 px
> - **รายการบั๊กและภาพ:** `reports/bugs/2026-12-01/`

> **กติกาเรื่องภาพ (ตกลงกับผู้ใช้ 2026-12-01 16:49):** ฝั่ง dev ยังไม่มีภาพจริง กล่องภาพที่ว่างอยู่ (`<div role="img">`) และ alt ของภาพ/โลโก้ที่ยังเป็นตัวเลขหรือ placeholder **ยังไม่นับเป็นข้อผิดพลาดตอนนี้** ทุกจุดที่ต้องตรวจภาพย้ายไปอยู่ในหัวข้อ "🖼️ รอตรวจภาพ" ท้ายไฟล์ ส่วนข้อความ placeholder ที่แสดงบนจอ (เช่น "[PLACEHOLDER] …", "Lorem ipsum") ยังนับเป็นจุดที่ต้องแก้

## สัญลักษณ์

| สัญลักษณ์ | ความหมาย | Progress Task ที่แนะนำใน Lark |
|---|---|---|
| `[x]` ✅ | ผ่าน ส่วนที่ไม่ใช่ภาพเสร็จตามที่ task เขียนไว้ (ถ้ามี 🖼️ แปลว่ายังเหลือต้องตรวจภาพ) | QA Done |
| `[ ]` ⚠️ | เสร็จบางส่วน มีจุดต้องแก้ หรือรอทีมยืนยัน (Q-xxx) | Fix Bug (ถ้ามีจุดต้องแก้) / Test (ถ้ารอคำตอบอย่างเดียว) |
| `[ ]` ❌ | ไม่ผ่าน ส่วนหลักของ task ยังไม่เสร็จหรือใช้งานไม่ได้ | Fix Bug |
| `[ ]` 🔍 | ยังตัดสินไม่ได้ ต้องได้ข้อมูลเพิ่ม | Test |
| `[ ]` 🚫 | ตรวจไม่ได้ เพราะหน้าเปิดไม่ได้หรือยังไม่ deploy | ส่งกลับ dev |
| 🖼️ | ส่วนที่ต้องตรวจภาพ รอ dev ใส่ภาพจริงก่อน | — |

## สรุปภาพรวม

| หน้า | Task | ✅ | ⚠️ | ❌ | 🔍 | 🚫 |
|---|---|---|---|---|---|---|
| Home | 8 | 5 | 0 | 3 | 0 | 0 |
| About Us | 10 | 6 | 1 | 1 | 2 | 0 |
| EVP Service | 11 | 3 | 7 | 0 | 1 | 0 |
| EVP Platform | 10 | 6 | 3 | 0 | 1 | 0 |
| EVP Media | 11 | 6 | 2 | 0 | 3 | 0 |
| EVP Tech | 12 | 9 | 3 | 0 | 0 | 0 |
| Contact Us | 3 | 1 | 1 | 1 | 0 | 0 |
| Get in Touch | 2 | 1 | 1 | 0 | 0 | 0 |
| Cookies Policy | 5 | 4 | 1 | 0 | 0 | 0 |
| Privacy Policy | 3 | 3 | 0 | 0 | 0 | 0 |
| Terms | 3 | 3 | 0 | 0 | 0 | 0 |
| **รวม** | **78** | **47** | **19** | **5** | **7** | **0** |

## เช็ก Lark รอบ 2026-12-08 09:50

> ⚠️ **UAT ล่มชั่วคราว (09:52):** ทุก URL ตอบ 404 / **09:56 กลับมาแล้ว** ทุกหน้าตอบ 200 (น่าจะเป็นช่วง deploy)

| หน้า | สถานะใน Lark | เทียบกับ checklist |
|---|---|---|
| Privacy, Terms | QA Done ทั้งหมด | ✅ ตรง |
| Cookies | QA Done ×4, Cookie Consent Popup = Test | ✅ ตรง (และพบว่า CKP-05 เรื่อง accessible name ไม่ใช่บั๊ก จึงเหลือแค่เรื่อง Functional OFF / Q-011) |
| Home | QA Done 2, Test 6 | ⚠️ ยังไม่ได้ปรับ HOM-01, 04, 08 เป็น Fix Bug |
| About Us | Waiting Test ×10 | ❌ ยังไม่ได้ปรับ |
| EVP Service | Waiting Test ×11 | ❌ ยังไม่ได้ปรับ |
| Contact Us | Waiting Test ×3 | ❌ ยังไม่ได้ปรับ |
| Get in Touch | Waiting Test ×2 | ❌ ยังไม่ได้ปรับ |
| EVP Platform | Dev Done ×10 | ❌ ยังไม่ได้ปรับ (ตรวจแล้ว 12-04: ✅ 6 / ⚠️ 3 / 🔍 1) |
| EVP Media | Dev Done ×11 | ❌ ยังไม่ได้ปรับ (ตรวจแล้ว 12-04: ✅ 6 / ⚠️ 2 / 🔍 3) |
| EVP Tech | Dev Done ×12 | ❌ ยังไม่ได้ปรับ (ตรวจแล้ว 12-04: ✅ 9 / ⚠️ 3) |
| Chat AI | "ต่อ end point" In Progress | — |
| **404 Page Not Found** | **ใหม่: FRONT 4 task ทุกตัวเป็น Dev Done** (เลข 404 สีไล่ + หัวข้อ, ปุ่ม Back to Home / Contact Us, ชิป EVP 4 อัน, แก้ลิงก์ชิป EVP ให้ไปหน้า Solution ของแต่ละ BU) | ยังไม่ได้ตรวจทีละ task (ข้อแก้ลิงก์ชิป = BUG-02 ✅ แก้แล้วเมื่อ 12-04) |
| **Menu** | **ใหม่: FRONT 2 task เป็น Dev Done** (ทำส่วน responsive / กำหนด path ของเมนู) | ยังไม่ได้ตรวจ ส่วนที่ทับกับบั๊กเดิม: BUG-01 (anchor ถูก navbar บัง), BUG-04 (overlay Tablet), BUG-06 (header Tablet) |

- คอลัมน์ Fix Bug ใน kanban ยังเป็น 0 แปลว่ายังไม่มี task ไหนถูกส่งกลับให้ dev แก้
- API / ISSUE ของทุกหน้ายังว่าง (ยังไม่ได้ลงบั๊กใน Lark)

### ผลเช็ก UAT หลังกลับมา (09:58, Desktop)

| เรื่อง | ผล |
|---|---|
| Menu task "กำหนด path ของเมนู" | ✅ ลิงก์ใน mega menu 21 ตัวมี path + anchor ครบ เช่น `/en/solutions/tech/#visitor` และทุก anchor มี element อยู่จริงในหน้าปลายทาง (17/17) |
| BUG-05 accordion ไม่มี role="region" | ✅ panel ของเมนูมี `role="region"` แล้ว (เช็กบน Desktop, ยังต้องเช็ก Tablet/Mobile) |
| 404 task (4 ตัว) | ✅ หน้า 404 มีหัวข้อ "Page not found", ปุ่ม BACK TO HOME → `/en/`, CONTACT US → `/en/contact/` และชิป EVP 4 อันลิงก์ไปหน้า Solution ถูกต้อง |
| BUG-10 404 ภาษาไทย | ❌ `/th/...` ยังเป็นข้อความอังกฤษ และ `lang="en"` (Q-006) |
| BUG-01 anchor ถูก navbar บัง | ❌ กด "Event Tools & Interactions" แล้ว section อยู่ที่ top 0px ใต้ navbar (สูง 77px) |
| BUG-03 ลำดับ Tech | ❌ ยังเรียงตามแถว |
| HOM-01 โลโก้ใน footer | ❌ ยังกดไม่ได้ |
| HOM-04 แบนเนอร์ Our Solution | ❌ มีแค่แท็บ 4 หมวด ในแบนเนอร์ยังไม่มีข้อความ ป้ายชื่อบริการ และปุ่ม EXPLORE (มีลิงก์ไปหน้า Platform อยู่ 1 อัน) |
| ฟอร์ม: placeholder / "Send Message" / "[PLACEHOLDER] By sending…" | ❌ เหมือนเดิม |
| ยังไม่ได้เช็ก | Menu task "responsive", BUG-04 (overlay Tablet), BUG-06 (header Tablet), BUG-08 (Mobile) ต้องใช้จอ Tablet/Mobile · ~~BUG-09 กด Tab แล้วหลุดออกจากเมนู~~ ✅ ตัดออก ผู้ใช้ตัดสิน 2026-12-08 ไม่นับเป็นบั๊ก (MN096) · ~~MN084 อยู่หน้า Tech แล้วกด "Explore Tech" หน้าไม่เลื่อนขึ้นบนสุด~~ ✅ ตัดออก ผู้ใช้ตัดสิน 2026-12-08 ไม่นับเป็นบั๊ก |

> รอบ 2026-12-04: Platform / Media / Tech ตรวจจาก Desktop และ DOM (EN/TH) ส่วนที่เป็น 🔍 ต้องรอภาพจาก Tablet/Mobile (Codex แคปไม่สำเร็จ เพราะคำขออนุมัติให้รันสคริปต์ไม่ได้รับการอนุมัติ)

### ปัญหาหลักที่กระทบหลาย task (แจ้ง dev ครั้งเดียวได้)
1. **ฟอร์มทุกตัวส่งไม่ได้** (Home, Contact Us, Get in Touch, Service): กดส่งแล้วไม่มี request ออกไปเลย และขึ้น "We couldn't send your message" ทันที ยังไม่ได้ต่อ endpoint (Q-010)
2. **ข้อความ placeholder ยังแสดงบนจอ:** Milestones ของ About Us, การ์ด Event 2–4 ใน Service, Intro ของ Contact Us, meta description ของ Service และข้อความ "[PLACEHOLDER] By sending this form…" ใต้ทุกฟอร์ม
3. **หน้าภาษาไทยยังไม่เสร็จ:** title ของ About Us เป็น "[TH] About Us", หัวข้อในหน้า Service ภาษาไทยและหัวข้อการ์ด Values ยังเป็นภาษาอังกฤษ และ footer ภาษาไทยยังเป็นภาษาอังกฤษ
4. **ฟอร์มไม่ตรงกับ Figma:** ปุ่มเป็น "Send Message" (Figma: "SEND MESSAGE"), placeholder ไม่ตรง และ popup Get in Touch บน Tablet ยังเป็น 1 คอลัมน์
5. **meta description ของหน้า Solution ทั้ง 4 หน้า** ยังเป็น "[PLACEHOLDER] One or two sentences…" และ title ภาษาไทยของหน้า Solution ยังเป็นภาษาอังกฤษ

---

## [WEB] EVP Platform — `/en/solutions/platform/` (ตรวจ 2026-12-04, Desktop + DOM EN/TH)

- [x] ✅ **PLT-01 วางโครงหน้า Platform และ Shared EVP Components**
  - มีครบ 8 section ไม่มี horizontal scroll
  - ⏸️ เก็บไว้ก่อน: คำอธิบายหน้าที่จะไปโชว์ในผลค้นหา Google ยังเป็น "[PLACEHOLDER] …" (หลักเดียวกับ SVC-01 ผู้ใช้ตัดสิน 2026-12-09)
  - ~~ชื่อหน้าในหน้าไทยยังเป็นภาษาอังกฤษ~~ ✅ ไม่ใช่บั๊ก ผู้ใช้ยืนยัน 2026-12-09 ว่าเรื่องภาษาที่ dev ทำมาถูกแล้ว
- [x] ✅ **PLT-02 Hero Banner และ Stats (4 ช่อง สีไล่ Platform)**
  - Stats: Events 320 / Customers 1K+ / Users 200K / Clients Trust 200+ (TH แปลแล้ว)
  - ✅ เช็กเว็บ 2026-12-09 เทียบ Figma ตรงกันทุกจอ: คอม 1 แถว 4 ช่อง · Tablet 1 แถว 4 ช่อง · มือถือ 2 แถว แถวละ 2 ช่อง (ภาพเทียบ reports/task-check/2026-12-09/PLT02_stats_*_compare.png)
  - 🖼️ ภาพ Hero
- [x] ✅ **PLT-03 Summary หัวข้อสีไล่ 2 บรรทัด ข้อความ EN/TH**
  - EN ถูกต้อง: "All in one Solution for all your Event Need" · ~~TH ยังแสดงหัวข้อเป็นภาษาอังกฤษ~~ ✅ ไม่ใช่บั๊ก ผู้ใช้ยืนยัน 2026-12-09 ว่าเรื่องภาษาที่ dev ทำมาถูกแล้ว
- [x] ✅ **PLT-04 Our Trusted Customers** (TH: "ลูกค้าที่ไว้วางใจเรา")
  - 🖼️ โลโก้ลูกค้า
- [x] ✅ **PLT-05 Our Solution สินค้า 3 ตัว (Eventpass / eventmate / EventConnex)**
- [x] ✅ **PLT-06 ปรับการ์ด Our Solution ให้พอดีกับ Mobile/Tablet/Desktop**
  - ✅ เช็กเว็บ 2026-12-09 ทุกขนาดจอ: สินค้า 3 ตัวเป็น 3 แถว แต่ละแถวเลื่อนซ้าย-ขวาดูการ์ดได้ การ์ดที่ขอบจอเห็นบางส่วนเหมือนดีไซน์ ข้อความในการ์ดไม่ล้นหรือถูกตัด และหน้าไม่ล้นด้านข้าง (ภาพเทียบ reports/task-check/2026-12-09/PLT06_solution_*_compare.png)
  - 🖼️ ภาพและไอคอนในการ์ดยังเป็นช่องว่าง
- [x] ✅ **PLT-07 Our Experiences สีไล่ Platform**
  - การ์ดแรกเป็นข้อมูลจริง ("วันปล่อยเสือ 6") การ์ดอื่นยังเป็นข้อความตัวอย่าง "[PLACEHOLDER] …" เพราะยังไม่มีข้อมูลงานจริง (หลักเดียวกับ SVC-08 / ข้อมูลพาร์ตเนอร์)
- [ ] ❌ **PLT-08 แถบ Eventpass Support สีไล่ Platform**
  - ❌ สีพื้นของแถบ Eventpass Support (แถบล่างสุดที่มีปุ่ม Contact Us) เป็นสีฟ้า → แดง **ควรเป็นสีส้ม → ฟ้า → เขียวมิ้นต์ ตามดีไซน์** ข้อความและปุ่มถูกต้องแล้ว (เช็กเว็บ 2026-12-09 · ผู้ใช้ตัดสินนับเป็นบั๊ก · ภาพเทียบ reports/task-check/2026-12-09/SVC11_colors_platform_compare.png)
- [ ] ❌ **PLT-09 Get in Touch ตัวเลือก Your Interest ของ Platform พร้อมคำอธิบาย**
  - ตัวเลือก 5 ตัว: Event & Lifestyle Platform, B2B Networking Platform, Event Management Platform, Other Eventpass Solutions, General Inquiry ทุกตัวมีคำอธิบาย (ส่วนที่ฟอร์มส่งไม่ได้นับรวมอยู่ในปัญหาหลักข้อ 1)
  - ❌ **หน้า Platform ยังมีปุ่ม Get in Touch ที่มุมขวาบนของแถบเมนู** กดแล้วเปิดป๊อปอัปที่ใช้ตัวเลือกชุดของหน้า Home **ควรซ่อนปุ่มนี้ในหน้า EVP และให้ใช้ฟอร์ม Get in Touch ท้ายหน้าของ Platform แทน** (หัวหน้ากำหนด 2026-12-09 Q-090 · ภาพ reports/task-check/2026-12-09/PLT09_form_vs_popup_*.png)
- [x] ✅ **PLT-10 อัปเดต sitemap ให้ครบ Solution for Event ทั้ง 4 หน้า**
  - `/sitemap.xml` มี platform / service / media / tech ครบทั้ง EN และ TH (8 URL)

## [WEB] EVP Media — `/en/solutions/media/` (ตรวจ 2026-12-04, Desktop + DOM EN/TH)

- [x] ✅ **MED-01 วางโครงหน้า Media และ Shared EVP Components**
  - มีครบ 9 section ไม่มี horizontal scroll
  - ⏸️ เก็บไว้ก่อน: คำอธิบายหน้าที่จะไปโชว์ในผลค้นหา Google ยังเป็น "[PLACEHOLDER] …" (หลักเดียวกับ SVC-01 ผู้ใช้ตัดสิน 2026-12-09)
  - ~~ชื่อหน้าในหน้าไทยยังเป็นภาษาอังกฤษ~~ ✅ ไม่ใช่บั๊ก ผู้ใช้ยืนยัน 2026-12-09 ว่าเรื่องภาษาที่ dev ทำมาถูกแล้ว
- [x] ✅ **MED-02 Hero Banner และ Stats (4 ช่อง สีไล่ Media)**
  - Total Follower 10M+ / Total View 2.3B+ / Total Reach 497M+ / Total Engagement 51M+ (TH แปลแล้ว)
  - 🖼️ ภาพ Hero
- [x] ✅ **MED-03 Summary (Media Portal) ข้อความ EN/TH** (TH: "Media Portal อันดับ 1 ของอีเว้นท์…")
- [x] ✅ **MED-04 Our Trusted Customers** 🖼️ โลโก้
- [x] ✅ **MED-05 Our Services การ์ดบริการ 3 ใบ** (Content Service / Influencer Connect / Marketing Solution)
- [x] ✅ **MED-06 การ์ดช่องทางสื่อ 10 ช่อง (มือถือเลื่อนซ้าย-ขวา)**
  - ✅ เช็กเว็บ 2026-12-09 มีครบ 10 การ์ดทุกขนาดจอ ตรงดีไซน์: คอม 2 แถว แถวละ 5 · Tablet แถวละ 3 ใบสุดท้ายอยู่กลาง · มือถือแถวเดียวเลื่อนดูได้ครบ ข้อความไม่ล้น (ภาพเทียบ reports/task-check/2026-12-09/MED06_media_*_compare.png)
  - ⏸️ ช่องโซเชียลมีไอคอนลูกศร ↗ แต่กดแล้วไม่ไปไหน ยังไม่นับเป็นบั๊ก รอข้อมูลลิงก์จาก dev (ผู้ใช้ตัดสิน 2026-12-09 หลักเดียวกับข้อมูลพาร์ตเนอร์)
- [ ] ❌ **MED-07 แบนเนอร์ภาพ 5 ภาพวางซ้อนกัน**
  - ✅ มีครบ 5 กล่องทุกขนาดจอ และไม่ล้นจอ
  - ❌ กล่องภาพทุกกล่องตั้งตรง และพื้นหลังเป็นสีเทาอ่อน **ควรเป็นแบบดีไซน์: กล่องด้านข้างเอียงทำมุม และพื้นหลังเป็นสีครีม** (เช็กเว็บ 2026-12-09 · ผู้ใช้ตัดสินนับเป็นบั๊ก · ภาพเทียบ reports/task-check/2026-12-09/MED07_highlight_*_compare.png)
  - 🖼️ ภาพในกล่องยังว่าง
- [x] ✅ **MED-08 Our Experiences สีไล่ Media**
  - การ์ด 2–4 ยังเป็นข้อความตัวอย่าง "[PLACEHOLDER] …" เพราะยังไม่มีข้อมูลงานจริง (หลักเดียวกับ SVC-08 / ข้อมูลพาร์ตเนอร์)
- [x] ✅ **MED-09 Eventpass Support แบนเนอร์สีไล่ Media**
  - ✅ เช็กเว็บ 2026-12-09 สีส้ม → เหลืองตรงดีไซน์ (ภาพเทียบ reports/task-check/2026-12-09/SVC11_colors_media_compare.png)
- [ ] ❌ **MED-10 Get in Touch ตัวเลือก Your Interest ของ Media พร้อมคำอธิบาย**
  - ตัวเลือก 5 ตัว: Content Service, Influencer Connect, Marketing Solution, Other Eventpass Solutions, General Inquiry
  - ❌ **หน้า Media ยังมีปุ่ม Get in Touch ที่มุมขวาบนของแถบเมนู** กดแล้วเปิดป๊อปอัปที่ใช้ตัวเลือกชุดของหน้า Home **ควรซ่อนปุ่มนี้ในหน้า EVP และให้ใช้ฟอร์ม Get in Touch ท้ายหน้าของ Media แทน** (หัวหน้ากำหนด 2026-12-09 Q-090 · ภาพ reports/task-check/2026-12-09/MED10_form_vs_popup_*.png)
- [x] ✅ **MED-11 ตัวเลขสถิติ 4 ช่องแถวเดียวบน Tablet + การ์ด Our Experiences**
  - ✅ เช็กเว็บ 2026-12-09 ตัวเลขบน Tablet เรียงแถวเดียว 4 ช่องตรงดีไซน์ (คอม 1 แถว 4 ช่อง · มือถือ 2 แถว แถวละ 2 ช่อง) การ์ด Our Experiences เลื่อนซ้าย-ขวาได้บน Tablet และมือถือ (ภาพเทียบ reports/task-check/2026-12-09/MED11_*_compare.png)
  - ~~บน Tablet คำว่า "Total Engagement" ตกไป 2 บรรทัด~~ ✅ ไม่ใช่บั๊ก ผู้ใช้ตัดสิน 2026-12-09
  - ~~การ์ด Our Experiences ฝั่งซ้ายว่าง ไม่เห็นการ์ดข้างๆ แบบในดีไซน์~~ ✅ ไม่ใช่บั๊ก ผู้ใช้ตัดสิน 2026-12-09

## [WEB] EVP Tech — `/en/solutions/tech/` (ตรวจ 2026-12-04, Desktop + DOM EN/TH)

> 2026-12-01: หน้าตอบ 404 / 2026-12-04: **ตอบ 200 แล้ว** มีครบ 11 section

- [x] ✅ **TEC-01 วางโครงหน้า Tech และใช้ Shared EVP Components**
  - section ครบ ไม่มี horizontal scroll
  - ⏸️ เก็บไว้ก่อน: คำอธิบายหน้าที่จะไปโชว์ในผลค้นหา Google ยังเป็น "[PLACEHOLDER] …" (หลักเดียวกับ SVC-01 ผู้ใช้ตัดสิน 2026-12-09)
  - ~~ชื่อหน้าในหน้าไทยยังเป็นภาษาอังกฤษ~~ ✅ ไม่ใช่บั๊ก ผู้ใช้ยืนยัน 2026-12-09 ว่าเรื่องภาษาที่ dev ทำมาถูกแล้ว
- [x] ✅ **TEC-02 Hero Banner และ Stats (5 ช่อง สีไล่ Tech)**
  - Years of Experience 10+ / Projects Delivered 300+ / Users Served 5M+ / Enterprise Clients 50+ / Platform Availability 99.99% (TH แปลแล้ว) 🖼️ ภาพ Hero
  - ✅ เช็กเว็บ 2026-12-09 การเรียงตรงดีไซน์ทุกจอ: คอม 1 แถว 5 ช่อง · Tablet 2 แถว 3+2 · มือถือ 3 แถว 2+2+1 ไม่มีข้อความล้นช่อง (ภาพเทียบ reports/task-check/2026-12-09/TEC02_stats_*_compare.png)
  - หมายเหตุ (ไม่นับเป็นบั๊ก ใช้หลักเดียวกับ MED-11): บางป้ายตกไป 2 บรรทัดต่างจากดีไซน์ — คอม "Platform Availability" · มือถือ "Years of Experience" · และเว็บเขียน "Projects Delivered" ส่วนดีไซน์เขียน "Project Delivered" (เว็บถูกหลักภาษากว่า)
- [x] ✅ **TEC-03 Intro ข้อความ EN/TH**
  - EN: "One Platform Endless Experiences" · ~~TH ยังแสดงเป็นภาษาอังกฤษ~~ ✅ ไม่ใช่บั๊ก ผู้ใช้ยืนยัน 2026-12-09 ว่าเรื่องภาษาที่ dev ทำมาถูกแล้ว
- [x] ✅ **TEC-04 Our Trust Partner หัวข้อสีไล่ Tech** (TH: "พันธมิตรที่ไว้วางใจเรา") 🖼️ โลโก้
- [x] ✅ **TEC-05 Our Solution แบบ split 7 แพลตฟอร์ม** (Visitor / Organizer / Venue / Government / Exhibitor / Commerce / Data Intelligence)
- [x] ✅ **TEC-06 AI-Powered Experience Intelligence การ์ด 5 ใบ** (AI Copilot / Semantic Search / Recommendation / Predictive Analytics / Chatbot & Automation)
- [x] ✅ **TEC-07 Ecosystem (แถบ EVENTPASS TECH ซ่อนปุ่ม Explore รอ URL)** ไม่มีปุ่ม Explore ตามที่ task เขียนไว้
- [x] ✅ **TEC-08 Our Experiences สีไล่ Tech**
  - การ์ดแรกเป็นข้อมูลจริง ("DITP Virtual Trade Show") การ์ด 2–4 ยังเป็นข้อความตัวอย่าง "[PLACEHOLDER] …" เพราะยังไม่มีข้อมูลงานจริง (หลักเดียวกับ SVC-08 / ข้อมูลพาร์ตเนอร์)
- [x] ✅ **TEC-09 Certificate โลโก้ใบรับรอง** มีครบ 5 ช่อง (TH: "ใบรับรอง:") 🖼️ โลโก้
- [x] ✅ **TEC-10 Eventpass Support แบนเนอร์สีไล่ Tech**
- [ ] ❌ **TEC-11 Get in Touch ตัวเลือก Your Interest ของ Tech เลือกได้หลายข้อ**
  - ตัวเลือก 10 ตัว ตั้งแต่ Registration & Ticketing ไปจนถึง Not sure yet เลือก 2 ข้อแล้วช่องแสดง "Registration & Ticketing, Attendee Management" ถูกต้อง
  - ❌ **หน้า Tech ยังมีปุ่ม Get in Touch ที่มุมขวาบนของแถบเมนู** กดแล้วเปิดป๊อปอัปที่ใช้ตัวเลือกชุดของหน้า Home และเลือกได้ทีละข้อ **ควรซ่อนปุ่มนี้ในหน้า EVP และให้ใช้ฟอร์ม Get in Touch ท้ายหน้าของ Tech แทน** (ฟอร์มท้ายหน้าเลือกได้หลายข้อถูกแล้ว · หัวหน้ากำหนด 2026-12-09 Q-090 · ภาพ reports/task-check/2026-12-09/GT036_form_vs_popup_*.png)
- [x] ✅ **TEC-12 โหมดเลือกหลายข้อให้ InterestSelect / ContactForm** (`aria-multiselectable="true"`)

## [WEB] Home — `/en/` (ตรวจจากผลเทสอัตโนมัติ HM001–HM156)

- [ ] ❌ **HOM-01 Shared UI & Component กลาง และ Shared Bands**
  - footer: โลโก้กดไม่ได้ ควรพาไป `/en/` (HM109)
  - footer Tablet ชิดซ้าย ควรอยู่กลาง (HM135) ส่วน Mobile ช่อง About กับ Company ไม่วางคู่กัน (HM136)
  - footer ภาษาไทยยังแสดงชื่อบริษัทและที่อยู่เป็นภาษาอังกฤษ (HM111, Q-015)
  - กด "Eventpass Group" ใน footer แล้วหน้า About Us เลื่อนลงมาเท่าความสูงของ navbar ควรอยู่บนสุด (HM121)
  - ~~ลำดับลิงก์ Service ใน footer ของ Tablet/Mobile เรียงเหมือน Desktop (HM114)~~ ✅ ไม่ใช่บั๊ก ผู้ใช้ตัดสิน 2026-12-08 ให้ยึดลำดับตามคอมทุกจอ (Q-014)
- [x] ✅ **HOM-02 Hero Banner และ Stats**
  - Stats 4 ช่องถูกต้อง
  - 🖼️ ภาพ Hero และภาพแยกตามขนาดจอ (HM001, HM004–006)
- [x] ✅ **HOM-03 About (At EVENTPASS GROUP) และ Business Units 4 การ์ด**
  - หมายเหตุ: HM025 ที่ fail เป็นเพราะ CSV ของ QA ผิดเอง ไม่ใช่บั๊กของเว็บ
- [ ] ❌ **HOM-04 Our Solution for Event (สไลด์ + แท็บ 4 หมวด)**
  - ในแบนเนอร์ยังว่างเปล่า ไม่มีข้อความอธิบาย ไม่มีป้ายชื่อบริการ 4 อัน และไม่มีปุ่ม EXPLORE **ควรมีตามดีไซน์** ข้อนี้ไม่ใช่เรื่องรอใส่ภาพ เพราะ dev ยังไม่ได้ทำส่วนนี้เลย ต่อให้ใส่ภาพแล้วก็ยังไม่มีอยู่ดี (HM033–035, HM050, HM054)
  - บน Tablet จุดเล็ก 4 จุดที่บอกว่ากำลังดูสไลด์ไหน อยู่ใต้แบนเนอร์ **ควรย้ายขึ้นไปอยู่ใต้แท็บ Platform / Media / Service / Tech ก่อนถึงแบนเนอร์** (HM048)
  - 🖼️ ภาพแบนเนอร์
- [x] ✅ **HOM-05 ส่วนโลโก้ลูกค้า (แท็บ 4 หมวด + โลโก้)**
  - ~~ตอนเข้าหน้า แท็บที่เปิดอยู่คือ "Government and NPO" ไม่ใช่ "Brands"~~ ✅ ไม่ใช่บั๊ก ผู้ใช้ตัดสิน 2026-12-08 ให้เปิดแท็บแรกได้ (HM057, Q-021)
  - ~~โลโก้เรียงแถวละ 6 อันบน Tablet และแถวละ 3 อันบนมือถือ~~ ✅ ไม่ใช่บั๊ก ผู้ใช้ตัดสิน 2026-12-08 ให้ใช้แบบที่เว็บเป็นอยู่ (HM064/066, Q-029)
  - 🖼️ ยังไม่มีโลโก้ลูกค้าจริง เป็นกล่องว่างทั้งหมด ใส่โลโก้แล้วต้องเช็กว่าโลโก้ครบ และชื่อแบรนด์ที่ใส่ไว้กับโลโก้ถูกต้อง (HM058, HM063)
- [x] ✅ **HOM-06 Eventpass Support (แบนเนอร์ + ปุ่ม Contact Us)**
- [x] ✅ **HOM-07 ส่วนโลโก้พาร์ตเนอร์ (เลื่อนซ้าย-ขวา)**
  - 🖼️ ฝั่ง dev ยังไม่มีข้อมูลพาร์ตเนอร์ ผู้ใช้ตกลง 2026-12-08 ให้ปล่อยว่างไว้ก่อน ยังไม่นับเป็นบั๊ก
  - เมื่อได้ข้อมูลแล้วต้องเช็ก: โลโก้ครบ ชื่อพาร์ตเนอร์ที่ใส่ไว้กับโลโก้ถูกต้อง (ตอนนี้เป็น "Partner 1"–"Partner 8") และถ้ามีพาร์ตเนอร์มากกว่าที่โชว์ในจอเดียว ปุ่มลูกศรซ้าย-ขวาต้องกดได้และเลื่อนดูโลโก้ถัดไปได้ (HM078–082, HM085, Q-083)
- [ ] ❌ **HOM-08 Get in Touch ท้ายหน้า + เนื้อหา EN/TH**
  - ฟอร์มส่งไม่ได้ ไม่มี request ออกไปเลย และขึ้น "We couldn't send your message" ทันที (HM100/101) ✔️ ยืนยันแล้วว่าเป็นที่เว็บ
  - placeholder ไม่ตรงกับ Figma (HM089) ปุ่มบนจอเป็น "Send Message" (HM088)
  - ข้อความ "[PLACEHOLDER] By sending this form…" ยังแสดงอยู่ใต้ฟอร์ม

## [WEB] About Us — `/en/about-us/`

- [ ] ❌ **ABT-01 ภาพใหญ่ด้านบน รองรับไทย/อังกฤษ**
  - ในหน้าภาษาไทย ชื่อหน้าเว็บที่โชว์บนแท็บเบราว์เซอร์และในผลค้นหา Google เป็น "[TH] About Us | EventPass Group" ยังมีป้าย [TH] ติดอยู่ **ควรเอาป้าย [TH] ออก และเป็นชื่อภาษาไทย เช่น "เกี่ยวกับเรา | EventPass Group"** (ผู้ใช้ตัดสิน 2026-12-08 นับเป็นบั๊ก)
  - 🖼️ ยังไม่มีภาพจริง ใส่ภาพแล้วต้องเช็กว่าคำอธิบายภาพไม่ใช่ข้อความตัวอย่างแบบตอนนี้
- [x] ✅ **ABT-02 About Us (Intro) หัวข้อสีไล่ระดับ ข้อความ 2 บรรทัด และเส้นคั่น**
- [x] ✅ **ABT-03 Vision ข้อความซ้าย ภาพขวา**
  - หัวข้อ ข้อความ และ layout (Desktop ซ้าย-ขวา / Mobile บน-ล่าง) ถูกต้อง
  - 🖼️ ภาพประกอบ Vision
- [x] ✅ **ABT-04 Mission ข้อความกึ่งกลาง + แบนเนอร์ Empower Every Event**
  - ข้อความ Mission ถูกต้อง
  - 🖼️ ภาพแบนเนอร์ "EMPOWER EVERY EVENT" และตอนใส่ภาพให้เช็กขนาดกล่องด้วย ตอนนี้ Desktop เป็น 1352×774 ใน spec เป็น 1272×728
- [x] ✅ **ABT-05 การ์ดค่านิยม 4 ใบ**
  - การ์ด 4 ใบ ข้อความและ layout ถูกต้อง (Desktop 4 คอลัมน์ / Mobile 2×2)
  - ~~ในหน้าภาษาไทย ชื่อการ์ดยังเป็นภาษาอังกฤษ~~ ✅ ไม่ใช่บั๊ก ผู้ใช้ตัดสิน 2026-12-08 ชื่อค่านิยมเป็นคำประจำแบรนด์ คงเป็นภาษาอังกฤษได้ (Q-089)
  - 🖼️ ไอคอนการ์ด (ในดีไซน์เองก็ยังเป็น placeholder, Q-038)
- [ ] ⚠️ **ABT-06 Milestones ไทม์ไลน์แท็บเลือกปี + การ์ดเลื่อนได้**
  - แท็บปีครบตั้งแต่ Recent ถึง 2013 และ carousel ทำงาน
  - ข้อความทุกปียังเป็น "[PLACEHOLDER] Milestone description — Lorem ipsum…" และ "[PLACEHOLDER] Event name" (Q-036, Q-037, Q-075)
  - 🖼️ แถวโลโก้และภาพงานของแต่ละปี
- [ ] 🔍 **ABT-07 Our Leaders รูป ชื่อ ตำแหน่ง EN/TH**
  - ผู้บริหาร 5 คน ชื่อและตำแหน่งถูกต้อง layout ถูก (Desktop 5 คนแถวเดียว / Mobile 2+2+1) TH แปลหัวข้อแล้ว
  - 🔍 Tablet ควรเป็น 3 คอลัมน์ แต่ยังยืนยันจากภาพหน้าจอไม่ได้
  - 🖼️ รูปผู้บริหาร
- [x] ✅ **ABT-08 ส่วนโลโก้ลูกค้า (แท็บ 4 หมวด + โลโก้)**
  - แท็บสลับได้ แต่ละแท็บมีโลโก้ 36 ช่อง ตอนเข้าหน้าเปิดแท็บแรก "Government and NPO" ✅ ใช้ได้ ผู้ใช้ตัดสิน 2026-12-08 (Q-021)
  - 🖼️ โลโก้ลูกค้าและ alt ชื่อแบรนด์
- [x] ✅ **ABT-09 Eventpass Support (แบนเนอร์ + ปุ่ม Contact Us)**
- [ ] 🔍 **ABT-10 ขนาดตัวอักษร Mobile ของ Values, Leaders, Milestones**
  - ต้องมีค่า px จาก Figma และค่า font-size จริงบน UAT ที่ 390px ก่อนถึงจะตัดสินได้ ดูด้วยตาแล้วไม่มีข้อความล้นหรือตัดคำผิด

## [WEB] EVP Service — `/en/solutions/service/`

- [x] ✅ **SVC-01 วางโครงหน้า Service และ Shared EVP Components**
  - โครงหน้าครบ 10 section ไม่มี horizontal scroll และไม่มี console error
  - ⏸️ เก็บไว้ก่อน (ผู้ใช้ตัดสิน 2026-12-09): คำอธิบายหน้าที่จะไปโชว์ในผลค้นหา Google ยังเป็น "[PLACEHOLDER] One or two sentences on what Eventpass Service offers, from marketing." (หน้าไทย "[TH][PLACEHOLDER] คำอธิบายหน้า Service จากการตลาด") ไม่ควรโชว์ แต่เป็นจุดที่มองไม่เห็นบนหน้าเว็บ ยังไม่นับเป็นบั๊ก ให้เช็กอีกรอบตอนเว็บขึ้นจริงหรือได้ข้อความจากฝ่ายการตลาด
  - ~~หน้าไทย ชื่อหน้าและหัวข้อบางส่วนยังเป็นภาษาอังกฤษ~~ ✅ ไม่ใช่บั๊ก ผู้ใช้ยืนยัน 2026-12-09 ว่าเรื่องภาษาที่ dev ทำมาถูกแล้ว
- [x] ✅ **SVC-02 ภาพด้านบน + ตัวเลขสถิติ 4 ช่อง**
  - ตัวเลข 4 ช่องถูกต้อง เช็กเว็บใหม่ 2026-12-09 เทียบ Figma แล้วตรงกันทุกจอ: คอม 1 แถว 4 ช่อง · Tablet 1 แถว 4 ช่อง · มือถือ 2 แถว แถวละ 2 ช่อง (ที่เคยเห็น Tablet เป็น 2 แถวเมื่อ 12-01 dev แก้แล้ว · Q-048 · ภาพเทียบ reports/task-check/2026-12-09/SVC02_stats_*_compare.png)
  - 🖼️ ภาพ Hero
- [x] ✅ **SVC-03 Intro ข้อความ 2 บรรทัด**
  - หัวข้อและ layout ถูกต้อง
  - ~~คำอธิบายเป็นภาษาอังกฤษ แต่ดีไซน์เป็นภาษาไทย~~ ✅ ไม่ใช่บั๊ก ผู้ใช้ยืนยัน 2026-12-09 ว่าเรื่องภาษาที่ dev ทำมาถูกแล้ว
  - 🖼️ ภาพประกอบ Intro
- [ ] ❌ **SVC-04 ส่วนโลโก้พาร์ตเนอร์ หัวข้อสีไล่ Service**
  - หัวข้อถูกต้อง
  - ❌ บน Tablet เห็นโลโก้แค่ 5 ช่องกว่าๆ ต้องกดลูกศรเลื่อนดูที่เหลือ **ควรเห็นครบ 8 ช่องในจอเดียว และไม่มีลูกศร ตามดีไซน์ Tablet** (เช็กเว็บ 2026-12-09 · ผู้ใช้ตัดสินนับเป็นบั๊ก · ภาพเทียบ reports/task-check/2026-12-09/SVC04_partner_tablet_compare.png)
  - ~~บนคอมลูกศรกดไม่ได้~~ ✅ ไม่ใช่บั๊ก มีโลโก้แค่ 8 ช่องโชว์ครบในจอเดียว รอข้อมูลพาร์ตเนอร์จริง (เหมือน HOM-07) · มือถือ 2 แถว แถวละ 4 ช่อง ตรงดีไซน์
  - 🖼️ โลโก้ partner 8 ช่อง
- [x] ✅ **SVC-05 Our Service การ์ดบริการ 4 ใบ**
  - การ์ด 4 ใบ หัวข้อและ subtitle ถูกต้อง เรียงตามดีไซน์ (Q-051)
  - ~~คำอธิบายเป็นภาษาอังกฤษ แต่ดีไซน์เป็นภาษาไทย~~ ✅ ไม่ใช่บั๊ก ผู้ใช้ยืนยัน 2026-12-09 ว่าเรื่องภาษาที่ dev ทำมาถูกแล้ว
  - 🖼️ ภาพในการ์ด 4 ใบ
- [x] ✅ **SVC-06 Ecosystem (แถบ EXPOPASS + ปุ่ม Explore)**
  - ปุ่ม EXPLORE ลิงก์ไป `https://expopass.co` และเปิดแท็บใหม่
  - 🖼️ โลโก้ EXPOPASS
- [x] ✅ **SVC-07 แบนเนอร์ MatchX (ภาพแยก Desktop/Mobile และ EN/TH)**
  - โครงที่สลับภาพตามขนาดจอ (1352×370 / 770×211 / 350×350) และแยกตามภาษาทำแล้ว ลิงก์ยังเป็น TBD (Q-052)
  - 🖼️ ภาพ MatchX ทุกตัว
- [ ] ⚠️ **SVC-08 Our Experiences การ์ด Mobile/Tablet**
  - layout การ์ดถูกต้อง
  - การ์ด 2–4 ยังเป็น "[PLACEHOLDER] Event 2/3/4" และ "[PLACEHOLDER] Tag" (Q-050)
  - 🖼️ โปสเตอร์และโลโก้ในการ์ด
- [x] ✅ **SVC-09 Eventpass Support แบนเนอร์สีไล่ Service**
- [ ] ❌ **SVC-10 รายการ Your Interest ของ Service + ฟอร์ม Tablet 2 คอลัมน์**
  - ตัวเลือก 6 ตัวถูกต้อง และ Tablet เป็น 2 คอลัมน์ ✅
  - ❌ ในรายการ Your Interest ของฟอร์มท้ายหน้า ไม่มีหัวข้อ "SERVICE FOR EVENT" เหนือตัวเลือก 4 ข้อแรก และไม่มีเส้นคั่นก่อน "Other Eventpass Solutions" **ควรมีทั้ง 2 อย่างตามดีไซน์** ทุกขนาดจอ (เช็กเว็บ 2026-12-09 · ผู้ใช้ตัดสินนับเป็นบั๊ก · ภาพเทียบ reports/task-check/2026-12-09/SVC10_interest_*_compare.png)
  - ❌ **หน้า Service ยังมีปุ่ม Get in Touch ที่มุมขวาบนของแถบเมนู** กดแล้วเปิดป๊อปอัปที่ใช้ตัวเลือกชุดของหน้า Home **ควรซ่อนปุ่มนี้ในหน้า EVP และให้ใช้ฟอร์ม Get in Touch ท้ายหน้าของ Service แทน** (หัวหน้ากำหนด 2026-12-09 Q-090 · ภาพ reports/task-check/2026-12-09/SVC10_popup_interest_*.png)
  - เรื่องฟอร์มส่งไม่ได้ และข้อความในช่องกรอกกับปุ่ม ใช้ผลเดียวกับหน้า Home/Contact Us
- [ ] ❌ **SVC-11 สีแยกตามบริการ**
  - ✅ เช็กเว็บ 2026-12-09 ทั้ง 4 หน้าใช้สีต่างกันตามบริการแล้ว: Service ม่วงเข้ม → ฟ้า · Platform ฟ้า → แดง · Media ส้ม → เหลือง · Tech เขียว → ฟ้า ตัวเลขสถิติและหัวข้อตรงดีไซน์ทุกหน้า
  - ❌ หน้า Platform แถบ Eventpass Support เป็นสีฟ้า → แดง **ควรเป็นสีส้ม → ฟ้า → เขียวมิ้นต์ ตามดีไซน์** (เรื่องเดียวกับ PLT-08 · ผู้ใช้ตัดสินนับเป็นบั๊ก)
  - ~~ลูกศรเลื่อนโลโก้เป็นสีเทา ดีไซน์เป็นสีส้ม~~ ไม่ใช่บั๊ก ลูกศรกดไม่ได้เพราะยังไม่มีโลโก้จริง (หลักเดียวกับ HOM-07)

## [WEB] Contact US — `/en/contact/`

- [x] ✅ **CON-01 หน้า /contact + Metadata**
  - title, meta description, canonical, hreflang (en/th/x-default) และ og:* ครบ
- [ ] ⚠️ **CON-02 Contact Intro + Contact Main (Google Maps)**
  - แผนที่ฝังได้ และข้อมูลติดต่อ (ที่อยู่, tel, mailto) ถูกต้อง ✅
  - Intro ยังเป็น "[PLACEHOLDER] Contact Us introduction copy…" (Q-059)
  - "Open in Maps" ลิงก์ไป `maps.app.goo.gl` ใน spec เป็น google.com/maps (Q-058)
  - 🖼️ ภาพ Hero (CT005)
- [ ] ❌ **CON-03 เชื่อม ContactForm + CSP frame-src**
  - ฟอร์มส่งไม่ได้ (CT058, CT060–064) เป็นบั๊กเดียวกับ HOM-08
  - ปุ่มและ placeholder ไม่ตรงกับ Figma (CT026, CT027, CT050)
  - WebKit: กด Esc แล้วรายการ Your Interest ไม่ปิด (CT039)
  - ✅ CSP frame-src ใช้ได้ แผนที่โหลดได้

## [WEB] Get in Touch (popup)

- [x] ✅ **GIT-01 Dropdown Your Interest แบบ custom (ชื่อ + คำอธิบาย)**
  - ตัวเลือก 5 ตัว ข้อความตรงกับ spec Mobile เปิดเป็น bottom sheet
  - (บั๊กเล็ก: บน WebKit กด Esc แล้วไม่ปิด CT039 บันทึกไว้แล้ว)
- [ ] ❌ **GIT-02 เชื่อม InterestSelect เข้า ContactForm + 2 คอลัมน์บน Tablet**
  - หน้า Contact บน Tablet เป็น 2 คอลัมน์ถูกต้อง แต่ **popup Get in Touch บน Tablet ยังเป็น 1 คอลัมน์** (get-in-touch-popup_en_tablet.png)
  - หัวเรื่อง popup เป็นสีดำ ใน spec เป็นสีไล่ส้ม → ฟ้า
  - หมายเหตุ: เรื่องป๊อปอัปใช้ตัวเลือกผิดชุด (และหน้า Tech เลือกได้ทีละข้อ) ย้ายไปลงที่ PLT-09, SVC-10, MED-10, TEC-11 แล้ว (ผู้ใช้ตัดสิน 2026-12-09)

## [WEB] Footer Menu :: Cookies Policy — `/en/cookies-policy/`

- [x] ✅ **CKP-01 Shared Legal UI (LegalHero, LegalToc sticky/accordion)**
- [x] ✅ **CKP-02 หน้า /cookies-policy + Metadata, Hero, TOC**
- [x] ✅ **CKP-03 เนื้อหาครบ 10 หัวข้อ + ตารางคุกกี้ + การ์ด** (บน Mobile ตารางแสดงเป็นการ์ด)
- [x] ✅ **CKP-04 ปุ่ม Cookie Settings ในหัวข้อ 6 เปิด popup ได้จริง**
- [ ] ❌ **CKP-05 แถบคุกกี้ (Cookie Consent Popup)**
  - banner และ Settings popup ข้อความตรงกับ spec กด Reject all แล้วไม่มี request ของ analytics ✅
  - dialog ไม่มี accessible name (aria-label / aria-labelledby เป็น null) ทุกขนาดจอ
  - ~~สวิตช์ Functional ตอนเปิดหน้าต่าง Cookie Settings ปิดอยู่ แต่ดีไซน์เปิดอยู่~~ ✅ ไม่ใช่บั๊ก ผู้ใช้ตัดสิน 2026-12-09 ให้ปิดไว้ก่อนแบบที่เว็บเป็นอยู่ (ตาม PDPA, Q-011)
  - ~~บน Tablet หลังกด Reject all ยังเห็นแถบคุกกี้~~ ✅ ไม่ใช่บั๊ก เช็กใหม่ 2026-12-09 ทั้ง Chrome และ Safari แถบหายทันทีหลังกด ไม่กลับมาอีกแม้รอ 3 วินาทีหรือโหลดหน้าใหม่ ภาพเดิมแคปเร็วเกินไป (reports/task-check/2026-12-09/CK_tablet_*)
  - ❌ **หน้าภาษาไทย แถบคุกกี้ยังเป็นภาษาอังกฤษทั้งหมด และมีป้าย "[TH][LEGAL]" ติดทุกบรรทัด** ทุกขนาดจอ ปุ่มเป็น Reject all / Accept all / Cookie Settings **ควรเป็นภาษาไทยตามดีไซน์หน้า Cookies Policy:** หัวข้อ "เราใส่ใจความเป็นส่วนตัวของคุณ" ปุ่ม "ปฏิเสธทั้งหมด" "ยอมรับทั้งหมด" "ตั้งค่าคุกกี้" และลิงก์ "อ่านนโยบายคุกกี้" (ผู้ใช้ตัดสิน 2026-12-09 นับเป็นบั๊ก · ภาพเทียบ reports/task-check/2026-12-09/CK_th_*_compare.png)
  - บนมือถือ ข้อความปุ่ม Reject all / Accept all ยาวเกินปุ่มจนถูกตัด (น่าจะหายเมื่อแปลเป็นไทย)
  - หมายเหตุ: ดีไซน์หน้า Cookies Policy มีปุ่มภาษาไทยครบ 3 ปุ่ม (ที่เคยเขียนว่ามีแค่ "ยอมรับ" มาจากดีไซน์หน้า Home ซึ่งไม่ตรงกัน)

## [WEB] Footer Menu :: Privacy Policy — `/en/privacy-policy/`

- [x] ✅ **PRV-01 LegalDocument รองรับหัวข้อย่อย (h3) และลิงก์ mailto:**
- [x] ✅ **PRV-02 หน้า /privacy-policy + Metadata, Hero**
- [x] ✅ **PRV-03 ย่อหน้านำ, สารบัญ และเนื้อหาครบ 12 หัวข้อ**
  - หมายเหตุ: อีเมล info@eventpass.co และ dpo@eventthai.com ยังรอยืนยันโดเมนจริง (Q-004)

## [WEB] Footer Menu :: Term and Conditions — `/en/terms-and-conditions/`

- [x] ✅ **TRM-01 LegalDocument รองรับย่อหน้านำและลิงก์ภายใน bullet list**
- [x] ✅ **TRM-02 หน้า /terms-and-conditions + Metadata, Hero**
- [x] ✅ **TRM-03 ย่อหน้านำ, สารบัญ และเนื้อหาครบ 11 หัวข้อ**

---

## 🖼️ รอตรวจภาพ (ทำเมื่อ dev ใส่ภาพจริงแล้ว)

ตอนนี้ภาพบนเว็บเกือบทั้งหมดยังเป็นกล่องว่าง (`<div role="img">`): Home 51 จุด, About Us 75, Service 25 และ Contact Us 1 จุด เมื่อ dev ใส่ภาพแล้ว ให้ตรวจรายการเหล่านี้ และเปลี่ยนเป็น `[x]`

**Home**
- [ ] Hero: ภาพโหลดได้ ใช้ไฟล์แยกตามขนาดจอ และมี alt (HM001, HM004–006) — HOM-02
- [ ] แบนเนอร์ Our Solution for Event — HOM-04
- [ ] โลโก้ลูกค้า 36 ช่องต่อแท็บ และ alt เป็นชื่อแบรนด์ (HM058, HM063) — HOM-05
- [ ] โลโก้ partner 8 อัน alt เป็นชื่อ partner และปุ่ม < > เลื่อนได้ (HM078–082, HM085) — HOM-07

**About Us**
- [ ] Hero และ alt — ABT-01
- [ ] ภาพประกอบ Vision — ABT-03
- [ ] แบนเนอร์ "EMPOWER EVERY EVENT" และขนาดกล่องเทียบ spec (1272×728) — ABT-04
- [ ] ไอคอนการ์ด Values (Q-038) — ABT-05
- [ ] แถวโลโก้และภาพงานของ Milestones ทุกปี — ABT-06
- [ ] รูปผู้บริหาร 5 คน — ABT-07
- [ ] โลโก้ลูกค้า 36 ช่องต่อแท็บ และ alt ชื่อแบรนด์ — ABT-08

**EVP Service**
- [ ] Hero — SVC-02
- [ ] ภาพประกอบ Intro — SVC-03
- [ ] โลโก้ partner 8 ช่อง — SVC-04
- [ ] ภาพในการ์ด Our Service 4 ใบ — SVC-05
- [ ] โลโก้ EXPOPASS — SVC-06
- [ ] แบนเนอร์ MatchX แยก Desktop/Tablet/Mobile และ EN/TH — SVC-07
- [ ] โปสเตอร์และโลโก้ในการ์ด Our Experiences — SVC-08

**Contact Us**
- [ ] Hero (CT005) — CON-02

---

## หน้าที่ไม่มี FRONT task ใน Lark (เทสแล้ว แต่ไม่มี task ให้ติ๊ก)

- **[WEB] Menu:** เทสบน UAT แล้ว เจอบั๊ก BUG-01, 03, 04, 05 และอีก 4 ข้อที่รอยืนยัน (BUG-06 ถึง 09) ดูใน `reports/bugs/2026-12-01/bugs_menu_404_2026-12-01.xlsx`
- **[WEB] 404 Page Not Found:** เทสบน UAT แล้ว เจอบั๊ก BUG-02 และอีก 1 ข้อที่รอยืนยัน (BUG-10)
- **[WEB] Chat AI:** "ต่อ end point" ยัง In Progress

## ข้อจำกัดของการตรวจรอบนี้

- ตรวจจากภาพนิ่งกับข้อมูล DOM ด้วย Chromium เท่านั้น สิ่งที่ต้องลองใช้งานจริง (swipe, animation, sticky ขณะเลื่อนหน้า) จะตรวจในเทสอัตโนมัติรายหน้า
- หน้าภาษาไทยมีหลักฐานแค่ Home, About Us และ Service ส่วน Contact และหน้า Legal ภาษาไทยยังไม่ได้แคป

## บันทึกการอัปเดต

| วันที่/เวลา | เปลี่ยนอะไร |
|---|---|
| 2026-12-01 16:22 | สร้าง checklist: Home ตรวจจากผลเทสแล้ว, EVP Tech ตรวจไม่ได้ (404), หน้าอื่นรอหลักฐาน |
| 2026-12-01 16:35 | Kiro ยืนยันว่าฟอร์มส่งไม่ได้เพราะเว็บ และปุ่มแสดง "Send Message" จริง, CON-03 = ❌ |
| 2026-12-01 16:45 | ตรวจครบทุกหน้าที่เปิดได้ (37 task) เทียบหลักฐานกับ spec จาก Figma |
| 2026-12-01 16:50 | ผู้ใช้แจ้งว่า dev ยังไม่มีภาพ ให้เว้นส่วนที่ต้องตรวจภาพไว้ก่อน จึงย้ายจุดตรวจภาพทั้งหมดไปที่หัวข้อ 🖼️ และตัดสินใหม่ 8 task: HOM-02, ABT-03, ABT-04, SVC-06, SVC-07 เป็น ✅ / ABT-01, SVC-02 เป็น ⚠️ / ABT-07 เป็น 🔍 |
| 2026-12-01 17:25 | อ่านสถานะใน Lark แล้วเทียบกับ checklist (ผู้ใช้อัปเดต Home, Cookies, Privacy, Terms แล้ว), UAT ยังเหมือนเดิม (EVP Tech ยังตอบ 404), เพิ่มตารางสถานะที่ควรปรับ |
| 2026-12-01 17:52 | Codex รันซ้ำบน UAT: Menu, 404 ทั้ง 5 project และ Home + Contact Us บน desktop ได้เคสที่ fail ชุดเดิม ไม่มีเคสไหนเปลี่ยนสถานะ (dev ยังไม่ได้แก้ และไม่มี regression) ส่วน Home และ Contact Us บน tablet/mobile ยังรันไม่จบ หยุดไว้ก่อนเพราะผู้ใช้ปิดเครื่อง ยังไม่ได้ commit: เทส Get in Touch ของ Kiro, spec Legal ของ Codex และไฟล์ docs ทั้ง 2 ไฟล์นี้ |
| 2026-12-04 11:20 | ตรวจ task ของ Platform (10), Media (11) และ Tech (12) จาก Desktop + DOM EN/TH ได้ ✅ 21, ⚠️ 8, 🔍 4 / รวมทุกหน้าเป็น 78 task |
