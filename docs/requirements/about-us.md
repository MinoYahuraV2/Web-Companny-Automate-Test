# About Us

## ภาพรวม
หน้า "About Us" ของ EVENTPASS GROUP ใช้แนะนำบริษัท วิสัยทัศน์ (Vision) พันธกิจ (Mission) ค่านิยม (Values) ไทม์ไลน์ผลงาน (MileStones) ทีมผู้บริหาร (Our Leaders) และลูกค้า (Our Trust Customer) ปิดท้ายด้วยแถบ CTA Eventpass Support และ Footer

เฟรมที่พบในไฟล์ `figma/about-us.png` (21502×9620 px):
- กลุ่มซ้าย (มี Dev Notes 01–13): **Desktop ~1512px** + **Mobile ~390px** + **Tablet ~834px** และแถบไทม์ไลน์ Milestones เต็ม (2013→2025) วางแยกด้านขวาของ Tablet
- กลุ่มขวา: Desktop ×2, Tablet ×2, Mobile ×2 (เห็นจากภาพรวมว่าเนื้อหาเหมือนกันทุกคู่ — อาจเป็น state/variant อื่น เช่น ภาษา หรือ hover; ไม่มีป้ายระบุ)
- หมายเหตุวิธีอ่าน: Desktop (กลุ่มซ้าย) อ่านละเอียดทุก tile; Tablet อ่านละเอียดจาก tile ขยาย; Mobile และกลุ่มขวาอ่านจากภาพย่อ/ความละเอียดปานกลางเท่านั้น

## โครงสร้างหน้า
1. **Navbar (sticky top)** — Dev Note 01
   - โลโก้ `EVENTPASS GROUP` / `PASSION FOR EVENTS` → Homepage
   - เมนู: `Home`, `About Us` (active, สีส้ม), `Solution for Event` ▾ (เปิด Mega menu → EVP Platform / Service / Media / Tech), `Contact Us` → Desktop/Contact Us
   - `EN | TH` สลับภาษาหน้าเดิม (EN active สีไล่ระดับ)
   - ปุ่ม `Get in Touch` → เปิด Modal: Get in touch
   - Tablet/Mobile: ไอคอน ≡ → Tablet/Mobile Menu - Default
2. **Hero banner** — Dev Note 02: ภาพเดียว ไม่มีลิงก์ ต้องมี alt text; ภาพ 4 คอลัมน์ PLATFORM / MEDIA / SERVICE / TECH + ข้อความ "EVENTPASS GROUP" ฝังในภาพ ขนาด Desktop 1512×679 · Tablet 834×375 · Mobile 390×206 (ภาพ mobile ยังตัดขอบ ควรทำภาพเฉพาะ)
3. **Intro: About Us** — Dev Note 03: หัวข้อ `About Us` (สีไล่ระดับ) + ข้อความ "At EVENTPASS GROUP, we provide everything your event needs—from technology to management, media to platforms. Our ecosystem-driven approach ensures seamless solutions tailored to every event and lifestyle." + เส้นคั่นไล่สี; ห้ามใส่ hard line break
4. **Vision** — Dev Note 04 (พื้นเทาอ่อน): `Vision` / `Ecosystem Driven Company` / "To be the leading ecosystem platform in the event and travel industry, delivering innovative platforms that ensure business stability for stakeholders and drive growth across Southeast Asia." + เส้นคั่น + ภาพประกอบ EVENTPASS GROUP (SERVICE/PLATFORM/MEDIA/TECH, PASSION FOR EVENTS). Desktop/Tablet: ข้อความซ้าย ภาพขวา · Mobile: ข้อความบน ภาพล่าง
5. **Mission** — Dev Note 05 (จัดกลาง ไม่มีลิงก์): `Mission` / `Empower Every Event` / "Our mission is to empower every event with seamless, customer-centric solutions that drive innovation and growth." / "We are dedicated to creating a leading ecosystem that enhances experiences, ensures event success." + เส้นคั่น
6. **Banner: Empower Every Event** — Dev Note 06: ภาพ banner มุมโค้ง ย่อตามสัดส่วน 1272×728; ข้อความ "EMPOWER EVERY EVENT" เป็นรูป → ควรมี alt text
7. **Values** — Dev Note 07: `Values` / "Delivering excellence through our core values." การ์ด 4 ใบ (component "Values") ไม่มีลิงก์ ไอคอนยังเป็น placeholder (ลายตาราง)
   - `Customer Centric` — "Enhance experiences by understanding customer needs"
   - `Seamlessness` — "Providing integrated and smooth solutions"
   - `Passion` — "Driven by over 10 years of passion for events."
   - `Success` — "Committed to achieving success in every event"
8. **MileStones** — Dev Note 08, anchor `#milestones`
   - Tabs: `Recent`, `2024`, `2023`, `2022`, `2021`, `2019-2020`, `2018`, `2017`, `2016`, `2015`, `2014`, `2013` + ปุ่มลูกศร `>`
   - การ์ดตัวอย่าง: `Recent 2025` + ข้อความ Lorem ipsum + bullet: Exhibition DITP, BIFF & BIL, TIFF, Tilog, BIG BIH, TAPA + ภาพงานนิทรรศการ + แถวโลโก้ (UNIQLO, EMPORIUM, SIAM CENTER, Fashion Island, ไทวัสดุ, IKEA, SIAM DISCOVERY, Shopee, ICONSIAM); การ์ดข้างเคียงเห็นบางส่วน (carousel)
   - แถบไทม์ไลน์เต็ม (แยกจากเฟรม): 2013 Registration Platform and Service, BIFF & BIL, TIFF, TILOG, BIG BIH, TAPA · 2014 Exhibition DITP, BIFF & BIL, TIFF, TILOG, BIG BIH, TAPA · 2015 Beyond Beauty ASEAN Bangkok, World Spa & Well-Being Convention, SIMA ASEAN, RetailEX · 2016 Mobile Application, Establish Page Eventpass · 2017 Bangkok Gems & Jewelry Fair · 2018 THAIFEX-World of Food Asia, Establish Page Roo-young, Establish Page อีเว้นท์ไทย · 2019 ASEAN Thailand Summit, Architect Expo, Eventpass Event Management Platform · 2019-2020 Virtual Exhibition, Online Event, Hybrid Event · 2021 TRAMS · 2022 Virtual Exhibition, Online Event, Onsite Exhibition, Hybrid Event, acquire media SPICE Pepper · 2023 Virtual Exhibition, Online Event, Onsite Exhibition, Hybrid Event · 2024 Rebranding Eventpass, EXPOPASS, EventConnex, BU4 Platform · 2025 Eventpass Platform, EXPOPASS to International (NEPCON Vietnam 2025, AGRITECHNICA ASIA 2025, Vietnam Manufacturing Expo 2025, METALEX Vietnam 2025) — พร้อมโลโก้แต่ละปี
9. **Our Leaders** — Dev Note 09, anchor `#leadership`: `Our Leaders` / "Lorem ipsum dummy text" / `C Level`; การ์ด (component "Values"): รูป ชื่อ ตำแหน่ง (ข้อความรองยังเป็น Lorem ipsum)
   - Eakkanit Chansawang — Chief Executive Officer & Co Founder
   - Attaphon Thenthaisong — Chief Operating Officer
   - Angsana Boonsri — Chief Technology Officer
   - Dr. Krisakorn Sukavejworakit — Chief Commercial Officer
   - Wirun Aungatichart — Chief Financial Officer
10. **Our Trust Customer** — Dev Note 10: Tabs `Government and NPO` / `Corporate` / `Brands` (active ในดีไซน์) / `Organizer` → filter กริดโลโก้; โลโก้ไม่มีลิงก์ ดึงจาก CMS ชุดเดียวกับหน้า Home. Tab Brands แสดง 36 โลโก้ (4 แถว × 9): UNIQLO, EMPORIUM, SIAM CENTER, Fashion Island, ไทวัสดุ, IKEA, SIAM DISCOVERY, Shopee, ICONSIAM / ROBINSON, the nine, dtac 5G, on the table, Swensen's, watsons, AIS, PARAGON, eatigo / PARADISE PARK, THE MALL, KARMART, KFC, ETUDE, Amazon, CPN Life, Lazada, L'ORÉAL / cute press, BEAUTRIUM, MAYBELLINE, Big C, AKA, cmg, NIVEA, fitflop, Pepper Lunch
11. **Eventpass Support** — Dev Note 11: แถบ CTA พื้นไล่สี `Eventpass Support` / "Questions? We are here to help you with all things Eventpass." / ปุ่ม `Contact Us` (ไอคอนแชท) → เปิด Modal: Get in touch
12. **Footer** — Dev Note 12 (Component Desktop/Footer · Tablet/Footer · M/Footer)
   - โลโก้ → Homepage; `Eventthai Co., Ltd.`; "47/313 Popular Road, Ban Mai Subdistrict, Pak Kret District, Nonthaburi 11120"
   - `Service`: Eventpass Platform / Eventpass Service / Eventpass Media / Eventpass Tech → EVP Platform / Service / Media / Tech
   - `About`: Eventpass Group → About Us (บนสุด); Leadership → scroll `#leadership`; Milestones → scroll `#milestones` (ในหน้านี้)
   - `Company`: Contact Us → Contact Us; Careers → ยังไม่มีหน้า (TBD)
   - `Cookies Policy` | `Term and Conditions` | `Privacy Policy` → หน้า policy แต่ละหน้า
   - "© 2026 Eventthai. All Rights Reserved."
13. **Floating Chat Button** — Dev Note 13: ลอยมุมขวาล่าง (Component: Chat Button (Device × State)); กด → Desktop/Tablet เปิดกล่องแชทเหนือปุ่ม · Mobile แชทเต็มจอ; ✕ (State=Open) → ปิดแชท

## องค์ประกอบที่โต้ตอบได้
| องค์ประกอบ | การกระทำ | ผลลัพธ์ |
|---|---|---|
| Logo (Navbar/Footer) | click | ไป Homepage |
| Home | click | ไป Homepage |
| About Us (nav) | — | active state บนหน้านี้ |
| Solution for Event ▾ | click | เปิด Mega menu (EVP Platform / Service / Media / Tech) |
| Contact Us (nav/footer) | click | ไปหน้า Contact Us |
| EN / TH | click | สลับภาษา คงอยู่หน้าเดิม |
| Get in Touch | click | เปิด Modal: Get in touch |
| ≡ (Tablet/Mobile) | click | เปิด Tablet/Mobile Menu - Default |
| MileStones Tab ปี | click | สลับเนื้อหาการ์ด ไม่เปลี่ยนหน้า; tab active มีขีดเส้นใต้สีไล่ระดับ |
| MileStones ‹ › | click | เลื่อนการ์ด timeline |
| Trust Customer Tabs | click | filter กริดโลโก้; tab active สีส้ม+ขีดเส้นใต้ |
| Contact Us (Support) | click | เปิด Modal: Get in touch |
| Footer links | click | ตามตารางในหัวข้อ Footer (Leadership/Milestones = scroll ไป anchor) |
| Careers | click | TBD |
| Chat Button | click / ✕ | เปิด/ปิดแชท (Mobile เต็มจอ) |

ไม่มีฟอร์มในหน้านี้ (ฟอร์มอยู่ใน Modal: Get in touch — นอกขอบเขต)

## ความต่างระหว่าง Desktop / Tablet / Mobile
- Navbar: Desktop แสดงเมนูเต็ม; Tablet แสดงโลโก้, EN | TH, Get in Touch, ≡; Mobile แสดงโลโก้ + ≡ เท่านั้น (ไม่เห็น EN/TH และ Get in Touch ในแถบ — ต้องยืนยัน) และในเฟรมมี browser chrome (eventthai.com)
- Hero: ขนาดภาพ 1512×679 / 834×375 / 390×206; Mobile ภาพถูกตัดขอบ (คำว่า PLATFORM/TECH ขาด)
- Vision: Desktop/Tablet ข้อความซ้าย-ภาพขวา; Mobile ซ้อนบน-ล่าง
- Values: Desktop 4 คอลัมน์; Tablet/Mobile กริด 2×2
- MileStones: Desktop carousel เห็นการ์ดข้างเคียง + ลูกศร; Tablet/Mobile แสดงทีละการ์ด แถบปีเลื่อนแนวนอน (Tablet เห็นถึง 2016, Mobile เห็นถึง "202…"); Mobile ภาพอยู่ใต้ bullet
- Our Leaders: Desktop 5 ใบแถวเดียว; Tablet 3 คอลัมน์ (3+2); Mobile 2 คอลัมน์ (2+2+1)
- Trust Customer: Mobile แถบ tab ล้นจอ (เห็น "d NPO … Organizer") — น่าจะเลื่อนแนวนอน; กริดโลโก้เล็กลง
- Footer: Desktop โลโก้/ที่อยู่ซ้าย + 3 คอลัมน์ขวา; Tablet โลโก้จัดกลาง + 3 คอลัมน์ด้านล่าง; Mobile ซ้อน Service แล้ว About/Company 2 คอลัมน์

## Dev Notes / กติกาที่ระบุในดีไซน์
- 01 Navbar sticky top; ใช้ Navbar/Desktop variant Active=About; Tablet/Mobile ใช้ Navbar/Tablet, Navbar/Mobile
- 02 Hero ภาพเดียว ไม่มีลิงก์ ใส่ alt; ภาพ mobile ควรทำเฉพาะ
- 03 ห้าม hard line break ในข้อความ ให้ตัดบรรทัดตามความกว้างจอ
- 04 Vision layout ตามอุปกรณ์ (ดูด้านบน)
- 05 Mission จัดกลาง ไม่มีลิงก์
- 06 Banner มุมโค้ง 1272×728 ย่อตามสัดส่วน; มี alt text
- 07 Values การ์ด 4 ใบไม่มีลิงก์; Desktop 4 คอลัมน์ · Tablet/Mobile 2×2
- 08 Milestones tab ปีสลับในหน้าเดิม; Desktop carousel ‹ ›; Tablet/Mobile ทีละการ์ด แถบปีเลื่อนแนวนอน; anchor `#milestones`
- 09 Our Leaders Desktop 5 ใบ/แถว · Tablet 3 · Mobile 2; anchor `#leadership`
- 10 Trust Customer tab filter; โลโก้ไม่มีลิงก์; ข้อมูลจาก CMS ชุดเดียวกับ Home
- 11 Support CTA Contact Us → Modal Get in touch
- 12 Footer ลิงก์ตามรายการ; Careers TBD
- 13 Chat Button มุมขวาล่าง; Desktop/Tablet popup เหนือปุ่ม, Mobile เต็มจอ

## สิ่งที่ทดสอบได้
- [automate] Navbar ติดด้านบนเมื่อ scroll (sticky) ทั้ง 3 viewport
- [automate] เมนู `About Us` อยู่ในสถานะ active (เช่น aria-current) บนหน้านี้
- [automate] คลิก Logo / Home ไป Homepage; Contact Us ไปหน้า Contact Us
- [automate] `Solution for Event` เปิด Mega menu ที่มี EVP Platform / Service / Media / Tech
- [automate] EN/TH สลับภาษาแล้ว path หน้าเดิม (about-us)
- [automate] `Get in Touch` และ `Contact Us` (Support) เปิด Modal: Get in touch
- [automate] Tablet/Mobile: ≡ เปิดเมนู; Desktop ไม่แสดง ≡
- [automate] Hero image มี alt ไม่ว่าง และไม่เป็นลิงก์
- [automate] หัวข้อ About Us, Vision, Mission, Values, MileStones, Our Leaders, Our Trust Customer, Eventpass Support แสดงครบตามลำดับ
- [automate] ข้อความ Intro/Vision/Mission ตรงตามดีไซน์ (verbatim)
- [automate] Banner Empower Every Event มี alt text
- [automate] Values มี 4 การ์ด ชื่อ+คำอธิบายถูกต้อง และไม่มีลิงก์
- [automate] Values: Desktop 4 คอลัมน์ / Tablet & Mobile 2 คอลัมน์ (ตรวจ bounding box)
- [automate] MileStones มี tab ครบ Recent…2013 ตามลำดับ; Recent active เป็นค่าเริ่มต้น
- [automate] คลิก tab ปีเปลี่ยนเนื้อหาการ์ด โดย URL ไม่เปลี่ยน
- [automate] Desktop: ปุ่ม ‹ › เลื่อนการ์ด timeline
- [automate] Tablet/Mobile: แถบปีเลื่อนแนวนอนได้ (scrollWidth > clientWidth)
- [automate] element `#milestones` และ `#leadership` มีอยู่; Footer Milestones/Leadership scroll ไปยัง anchor
- [automate] Our Leaders แสดง 5 คน ชื่อ/ตำแหน่งตรงตามดีไซน์
- [automate] Our Leaders: 5 / 3 / 2 คอลัมน์ ตาม viewport
- [automate] Trust Customer มี 4 tab; คลิกแล้วกริดโลโก้เปลี่ยน และ tab ได้ active state
- [automate] โลโก้ลูกค้าไม่เป็นลิงก์ และมี alt
- [automate] Footer: ลิงก์ Service ไปหน้า Platform/Service/Media/Tech; Eventpass Group ไป About Us; policy ทั้ง 3 ไปหน้าถูกต้อง
- [automate] Footer แสดงชื่อบริษัท ที่อยู่ และ "© 2026 Eventthai. All Rights Reserved."
- [automate] Chat Button แสดงมุมขวาล่าง; เปิด/ปิดได้; Mobile เปิดเต็มจอ
- [automate] ไม่มี horizontal scroll ระดับหน้าทั้ง 3 viewport
- [manual] Careers (TBD) — ตรวจพฤติกรรมเมื่อมีข้อสรุป
- [manual] ข้อความไม่มี hard line break และตัดบรรทัดเหมาะสมเมื่อปรับขนาดจอ
- [manual] เนื้อหาภาษา TH ครบทุก section หลังสลับภาษา
- [visual] สีไล่ระดับของหัวข้อ/เส้นคั่น, มุมโค้ง banner, การ์ด Milestones ขอบไล่สี
- [visual] layout Vision (ซ้าย-ขวา vs บน-ล่าง) และ Footer ตามอุปกรณ์
- [visual] Hero ไม่ถูกตัดขอบไม่เหมาะสม (โดยเฉพาะ Mobile)

## คำถาม/จุดไม่ชัดเจน
1. เนื้อหาแต่ละ tab ของ MileStones มาจาก CMS หรือ hard-code? ข้อความการ์ดเป็น Lorem ipsum — ข้อความจริงคืออะไร (แถบไทม์ไลน์เต็มใช้เป็นแหล่งข้อมูลได้หรือไม่) และ "Recent" ต่างจาก 2025 อย่างไร (ไม่มี tab 2025 แต่การ์ดเขียน "Recent 2025")
2. Mobile Navbar ไม่แสดง EN/TH และ Get in Touch — ย้ายไปอยู่ในเมนู ≡ ใช่หรือไม่? Tab เริ่มต้นของ Trust Customer คือ tab ใด (ดีไซน์ active ที่ Brands ไม่ใช่ tab แรก)
3. Our Leaders ข้อความรอง "Lorem ipsum dummy text" และ "C Level" — จะมีกลุ่มอื่นนอกจาก C Level หรือไม่? ไอคอน Values ยังเป็น placeholder
4. เฟรมกลุ่มขวา (Desktop/Tablet/Mobile อย่างละ 2) ต่างกันอย่างไร (ภาษา TH? state?) — ไม่มีป้ายกำกับ และอ่านจากภาพย่อเท่านั้น
5. Careers ยัง TBD — ควรซ่อนลิงก์หรือ disabled? Desktop MileStones carousel วนรอบ (loop) หรือไม่ และมีลูกศรซ้าย ‹ เมื่อใด (ดีไซน์เห็นเฉพาะ ›)
6. ข้อความ/โลโก้ในแถบไทม์ไลน์บางส่วนตัวเล็กมาก อาจอ่านคลาดเคลื่อน (เช่น "Roo-young")
