# Our Solution: EVP Platform

> ที่มา: Figma export `figma/solution-platform.png` (12474×16886 px) · ยังไม่มี URL จริง · ข้อความ UI คัดลอกตามดีไซน์ (รวม placeholder เช่น "Loerem ipsum")
> ขอบเขตการอ่าน: Desktop + Dev Notes 01–14 + เฟรม state "Get in Touch · Your Interest" + ชุดการ์ดสินค้า (artboard ด้านขวา) อ่านจาก tile ซูม; Tablet อ่านจาก tile ส่วนบน (ถึง Our Solution) และส่วนฟอร์ม; **Mobile/Tablet ส่วนล่าง (eventmate ลงไปจนถึง footer) อ่านจากภาพ overview เท่านั้น**

## ภาพรวม
- จุดประสงค์: หน้า Solution ของ **EVENTPASS PLATFORM** ใต้เมนู "Solution for Event" แนะนำผลิตภัณฑ์ 3 กลุ่ม (Eventpass – Event & Lifestyle, eventmate – B2B Networking, EventConnex – Event Management) ลูกค้าที่ไว้วางใจ ผลงาน และฟอร์มติดต่อ (Get in Touch) แบบ **single select** "Your Interest"
- เฟรมที่พบ:
  - **Desktop – 1512 px** (Hero 1512×679) พร้อม Dev Notes 01–14 ทางซ้าย
  - **Mobile – 390 px** (Hero 390×206) จอ iPhone, URL `eventthai.com`
  - **Tablet – 834 px** (Hero 834×375) iPad Safari, URL `eventthai.com`
  - เฟรม state: "Platform · Get in Touch · Your Interest — Form opened from EVP Platform page — dropdown shows Platform solutions only" (Desktop dropdown เปิด, Mobile bottom sheet, Tablet dropdown เปิด)
  - Artboard การ์ดสินค้า (component) 3 แถว: Eventpass ×4, eventmate ×4, EventConnex ×4

## โครงสร้างหน้า (บน→ล่าง)
1. **Navbar (sticky top)** [01] — โลโก้ "EVENTPASS GROUP / PASSION FOR EVENTS"; Home · About Us · **Solution for Event ▾** (active) · Contact Us; "EN | TH"; ปุ่ม "Get in Touch"
2. **Hero banner** [02] — ภาพเดียว (ข้อความในภาพ): "EVENTPASS PLATFORM" / "ยกระดับธุรกิจของคุณด้วยบริการจาก" / "Eventpass Utility Lifestyle Platform" / "PLATFORM FOR EVENT" + "โหลดเลย! Eventpass" + badge App Store / Google Play (เป็นส่วนของภาพ ไม่มีลิงก์ตาม note)
3. **Stats** [03] (TotalQTY × 4): "320 Events" · "1K+ Customers" · "200K Users" · "200+ Clients Trust"
4. **Summary** [04] — "All in one Solution for all your Event Need"; "ยกระดับธุรกิจของคุณด้วยบริการจาก Eventpass Utility Lifestyle Platform ที่เชื่อมต่อประสบการณ์โลกออนไลน์กับออฟไลน์แบบไม่สะดุด แอปพลิเคชันที่มีฟีเจอร์ครบครัน ที่ช่วยให้ธุรกิจอีเว้นท์ ร้านค้า สถานที่จัดงาน ปิดยอดขาย และเพิ่มช่องทางการสื่อสาร การมองเห็นให้ธุรกิจได้อย่างมีประสิทธิภาพ" + ภาพประกอบ
5. **Our Trusted Customers** [05 "Trusted by Our Clients"] — "Our Trusted Customers" / "Building Trust, Creating Success Together"; logo carousel ‹ › 8 โลโก้: RAYONG FC, SWATCAT (Nakhon Ratchasima), อีสานใต้ 3, คืนปล่อยผีนครนายก(?), พักไหเฟส MUSIC FEST, SUAN PHUENG HIGHLAND MUSIC, คิดถึง Music Camp, CAMPSTER(?)
6. **Our Solution (title)** [06]
7. **Eventpass (Event & Lifestyle)** [07] — ไอคอนแอป + "ALL IN ONE SOLUTIONS FOR ALL YOUR EVENT NEEDS" / "Discover events, activities, and experiences that inspire your lifestyle." + carousel การ์ดภาพ (component "Section - Eventpass Platform"):
   - Eventpass Application — "Eventpass Utility Lifestyle Platform" ที่เชื่อมต่อประสบการณ์โลกออนไลน์กับออฟไลน์แบบไม่สะดุด
   - Eventpass Ticket — "Event-Concert-Festival Ticketing Platform" ระบบจำหน่ายตั๋วที่มีมาตรฐานของ Eventpass Ticket ช่วยให้การขายบัตรสะดวก รวดเร็ว ใช้ง่าย
   - Eventpass Passport — "Your event pass to go anywhere, anytime" ระบบลงทะเบียนที่ง่ายที่สุด จาก Eventpass พร้อมอำนวยความสะดวกให้กับทุกอีเว้นท์ที่ต้องการระบบลงทะเบียน
   - Eventpass Travel — "Travel made simple" บริการจองตั๋วเดินทาง ที่พัก และกิจกรรมคัดสรรพิเศษ ให้ทุกทริปของคุณสะดวกสบาย และคุ้มค่ากว่าที่เคย
8. **eventmate (B2B Networking)** [08] — "eventmate" / "Unlock the Full Event Experience with Your Event App"; การ์ด: Exhibitor / Visitor (ดูรายชื่อบริษัทที่เข้าร่วมได้ครบ จบในที่เดียว) · Scan (เปลี่ยนข้อมูลจากนามบัตรของบริษัทที่คุณสนใจให้อยู่ในรูปแบบดิจิทัล) · Business Card (แลกเปลี่ยน Contact แบบไร้รอยต่อ ผ่าน Application eventmate) · Meeting (เจรจาธุรกิจได้สะดวก ครบ จบ ใน Application เดียว)
9. **EventConnex (Event Management)** [09] — "EventConnex" / "Event management technology"; การ์ด: Registration & Attendee Management (ลงทะเบียน และบริหารผู้เข้าร่วมงาน) + Event Management (จัดการข้อมูล Event ครบทุกด้าน) · Ticketing (จัดการ Ticket และสิทธิ์การเข้าร่วม) + Broadcast & Engagement (สื่อสารและสร้าง Engagement กับ Attendees) · Sharing & Tracking (แชร์ Event พร้อมติดตามผล) + Access Control (ควบคุมการเข้าใช้งาน และการเข้าร่วมงาน) · Onsite Management (รองรับการบริหารจัดการหน้างาน) + Reports & Analytics (ดูข้อมูลและรายงานผลหลังจบงาน)
10. **Our Experiences** [10] — carousel การ์ดงาน (โปสเตอร์ + โลโก้สปอนเซอร์ + ชื่อ + แท็ก + คำอธิบาย + สถานที่/วันที่) จุด pagination 4 จุด. การ์ดกลาง: "วันปล่อยเสือ 6" (โลโก้ LEO) แท็ก "Event & Lifestyle Platform" ×2, "สนุกสุดมันส์แบบ Eco Friendly รักษ์โลกให้สุดๆ 2 วันที่ไม่ได้มีแค่คอนเสิร์ต... แต่คือการชวนทุกคนออกมาใช้ชีวิต ฟังดนตรีจาก 50 ศิลปิน 5 เวที สนุกแบบ Eco-Friendly ออกผจญภัย สร้างความทรงจำที่ไม่มีวันลืม", สถานที่/วันที่ = "Loerem ipsum" (placeholder); การ์ดซ้าย "...ล้า 5 พลัส" (ถูกตัด, อ่านไม่ครบ); การ์ดขวาโปสเตอร์ Singha Park (ถูกตัด)
11. **Eventpass Support** [11] — "Eventpass Support" / "Questions? We are here to help you with all things Eventpass." ปุ่ม "Contact Us" (ไอคอนแชท)
12. **Get in Touch (form)** [12] — "A complete solution for your events" / "We bring together creativity, technology, media, and innovation to create meaningful experiences, connect people, and empower businesses through a complete ecosystem of solutions." ฟอร์ม "Get in Touch": Name* (Your name), Company Email* (Your company email), Phone (+66 ▾ / Your phone), Your Interest* (Select an option ▾), Your Message (Your message...), ปุ่ม "SEND MESSAGE"
13. **Footer** [13] — โลโก้; "Eventthai Co., Ltd." "47/313 Popular Road, Ban Mai Subdistrict, Pak Kret District, Nonthaburi 11120"; Service: Eventpass Platform / Eventpass Service / Eventpass Media / Eventpass Tech; About: Eventpass Group / Leadership / Milestones; Company: Contact Us / Careers; "Cookies Policy | Term and Conditions | Privacy Policy"; "© 2026 Eventthai. All Rights Reserved."
14. **Floating Chat Button** [14] — ไอคอนแชทลอยมุมขวา

Anchor ที่ระบุ: `#leadership`, `#milestones` (หน้า About Us) — ไม่พบ anchor ของ section ในหน้านี้

## องค์ประกอบที่โต้ตอบได้
| องค์ประกอบ | การกระทำ → ผล (ตาม Dev Notes) |
|---|---|
| Logo / Home | → Desktop/ Homepage |
| Solution for Event | → Mega menu → EVP Platform / Service / Media / Tech |
| About Us / Contact Us | → หน้าของตัวเอง |
| EN \| TH | → สลับภาษาหน้าเดิม |
| Get in Touch (nav) | → เปิด Modal: Get in touch |
| ≡ (tablet/mobile) | → Tablet/Mobile Menu - Default |
| Customers ‹ › | → เลื่อนโลโก้; swipe บน mobile; โลโก้ไม่มีลิงก์ |
| การ์ด Eventpass (แนะนำ) | ~~ลิงก์ App Store / Google Play / เว็บ Eventpass — TBD~~ (ขีดฆ่าในดีไซน์ = ตัดออก?) |
| การ์ด eventmate (แนะนำ) | ~~ลิงก์ eventmate — TBD~~ (ขีดฆ่า) |
| การ์ด EventConnex (แนะนำ) | → ลิงก์ EventConnex — TBD (ไม่ขีดฆ่า) |
| การ์ด carousel สินค้า | Tablet/Mobile เลื่อนแนวนอน |
| การ์ด Our Experiences (แนะนำ) | → เปิดหน้า/ popup รายละเอียดงาน — TBD |
| จุด pagination | → เลื่อนไปการ์ดนั้น |
| Contact Us (Support) | → เปิด Modal: Get in touch |
| Your Interest | SINGLE select หัวกลุ่ม "PLATFORM FOR EVENT": Event & Lifestyle Platform ("Eventpass App, Eventpass Ticket, Eventpass Pass") · B2B Networking Platform ("eventmate — Exhibitor & Visitor app, Scan, Business Card") · Event Management Platform ("EventConnex — Registration, Ticketing, Broadcast & Engagement") · ── เส้นคั่น ── · Other Eventpass Solutions ("Service, Media or Tech for Event") · General Inquiry ("Not sure yet? Tell us what you need"); เปิดแล้วกรอบสีส้ม ลูกศร ˄ |
| SEND MESSAGE | → POST form (ส่ง source = หน้านี้) → สถานะส่งสำเร็จ; Default → Filled → (Error / Loading) → Success |
| Footer links | Logo → Homepage; Eventpass Platform/Service/Media/Tech → EVP แต่ละตัว; Eventpass Group → About Us (บนสุด); Leadership/Milestones → About Us #leadership / #milestones; Contact Us → Contact Us; Careers → TBD; Cookies/Terms/Privacy → หน้า policy |
| Chat Button | Desktop/Tablet: กล่องแชทเหนือปุ่ม · Mobile: แชทเต็มจอ; ✕ → ปิด |

## ความต่างระหว่าง Desktop / Tablet / Mobile
- Navbar: Desktop เต็ม; Tablet = โลโก้ + EN|TH + Get in Touch + ≡; Mobile = โลโก้ + ≡
- Hero: 1512×679 / 834×375 / 390×206
- Stats: Desktop/Tablet แถวเดียว 4 ช่อง; Mobile กริด 2×2 (note: "Tablet: แถวเดียว/2 แถว")
- Summary: D/T ข้อความซ้าย ภาพขวา; Mobile ข้อความบน ภาพล่าง; ลบ hard line break (Tablet ในดีไซน์ยังมีการตัดบรรทัดแปลก)
- Customers: Desktop มีลูกศร 8 โลโก้แถวเดียว; Tablet แถวเดียวไม่มีลูกศร; Mobile กริด 4×2 ไม่มีลูกศร (note ระบุทั้ง "swipe บน mobile" และ "กริดขึ้นแถวใหม่")
- Product cards: Desktop 3 การ์ดเห็น + การ์ดที่ 4 ล้น; Tablet ~2 การ์ด; Mobile 1 การ์ด + peek — เลื่อนแนวนอน ย่อตามสัดส่วน
- หัว section Eventpass บน Mobile: ไอคอนอยู่ซ้าย ข้อความตัดหลายบรรทัด
- Form: Desktop ข้อความซ้าย ฟอร์มขวา (คอลัมน์เดียว); Tablet ฟอร์ม 2 คอลัมน์ (Name|Company Email, Phone|Your Interest, Message เต็ม) dropdown; Mobile dropdown = bottom sheet หัว "Your Interest" / "PLATFORM FOR EVENT" มี ✕ (ไม่มีปุ่ม Done เพราะ single select)
- Footer: Tablet จัดกลาง ลิงก์ 3 คอลัมน์

## Dev Notes / กติกาที่ระบุในดีไซน์
- 01 Navbar/ Desktop variant Active=Solution; Tablet/Mobile ใช้ Navbar/ Tablet, Navbar/ Mobile
- 02 ภาพเดียว ไม่มีลิงก์ ใส่ alt text; ภาพแยกตามจอ 1512×679 · 834×375 · 390×206
- 03 Stats (TotalQTY × 4) ตัวเลข+label จาก CMS · แนะนำ count-up; Mobile กริด 2 คอลัมน์ · Tablet แถวเดียว/2 แถว
- 04 Summary หัวข้อ+คำอธิบาย+ภาพ ไม่มีลิงก์; D/T ซ้าย-ขวา, M บน-ล่าง; ลบ hard line break
- 05 Trusted by Our Clients: carousel ‹ › swipe บน mobile; โลโก้ไม่มีลิงก์; Tablet/Mobile กริดขึ้นแถวใหม่ ไม่มีลูกศร
- 06 Our Solution (title) หัวข้อ section
- 07 Product: Eventpass — หัวข้อ + ไอคอนแอป + carousel การ์ดภาพ (component "Section - Eventpass Platform"); การ์ดเป็นภาพทั้งใบ; T/M ย่อการ์ด เลื่อนแนวนอน; ลิงก์การ์ด (ขีดฆ่า)
- 08 Product: eventmate (B2B Networking) โครงเดียวกับ Eventpass; ลิงก์ (ขีดฆ่า)
- 09 Product: EventConnex (Event Management) โครงเดียวกัน; การ์ด → ลิงก์ EventConnex — TBD
- 10 Our Experiences carousel; M/T การ์ดแนวตั้ง โลโก้เป็น badge บนโปสเตอร์ คำอธิบายตัด 2 บรรทัด (…), swipe; จุด = ตำแหน่งการ์ด
- 11 Eventpass Support แถบ CTA ไล่ระดับ; Contact Us → Modal
- 12 Form: Required Name, Company Email (validate), Your Interest; Your Interest single select 5 ตัวเลือก; Mobile bottom sheet, Tablet 2 คอลัมน์; states Default → Filled → (Error/Loading) → Success; Send → POST (source = หน้านี้)
- 13 Footer component Desktop/Footer · Tablet/Footer · M/Footer
- 14 Chat Button (Device × State)
- *ภาพการ์ดเป็นรูปภาพทั้งใบ → ข้อความในการ์ดอาจไม่ใช่ text ที่ทดสอบได้*

## สิ่งที่ทดสอบได้
- [automate] Navbar sticky หลัง scroll ทั้ง 1512/834/390
- [automate] "Solution for Event" active บนหน้านี้; mega menu มี EVP Platform / Service / Media / Tech
- [automate] Logo → Homepage; About Us / Contact Us → หน้าที่ถูกต้อง
- [automate] EN/TH สลับภาษาโดยอยู่หน้าเดิม
- [automate] "Get in Touch" (nav) และ "Contact Us" (Support) เปิด modal Get in touch
- [automate] Tablet/Mobile: ≡ เปิด Menu, ไม่มีเมนูเต็ม
- [automate] Hero มี alt ไม่ว่าง ไม่เป็นลิงก์ และโหลดภาพตามขนาดจอ (srcset/picture)
- [automate] Stats 4 รายการ ค่า/label ตรง CMS (320 Events, 1K+ Customers, 200K Users, 200+ Clients Trust ตามดีไซน์)
- [manual] Count-up ทำงานเมื่อเลื่อนมาถึง
- [visual] Stats 4 ช่อง / 2×2 (mobile)
- [automate] Summary heading/ข้อความตรงดีไซน์ ไม่มีลิงก์ ไม่มี `<br>`
- [automate] Customers: คลิก ›/‹ เลื่อนโลโก้ (desktop); โลโก้ไม่มี href; ทุกโลโก้มี alt
- [automate] Tablet/Mobile ไม่แสดงลูกศร carousel ลูกค้า
- [manual] Swipe โลโก้/การ์ดบน mobile
- [automate] 3 product section ตามลำดับ Eventpass → eventmate → EventConnex พร้อมหัวข้อ/คำโปรย
- [automate] จำนวนการ์ด: Eventpass 4, eventmate 4, EventConnex 4 และภาพการ์ดมี alt โหลดสำเร็จ
- [automate] การ์ด Eventpass/eventmate ไม่เป็นลิงก์ (ถ้ายืนยันว่าตัดออก); EventConnex ลิงก์ตาม URL ที่กำหนด
- [visual] carousel การ์ดสินค้าเลื่อนแนวนอนบน T/M ไม่ล้นจอผิดรูป
- [automate] Our Experiences: จำนวนจุด = จำนวนการ์ด, คลิกจุดเลื่อนการ์ด, จุด active เปลี่ยน
- [visual] คำอธิบายการ์ด Experiences ตัด 2 บรรทัด "…" บน T/M
- [automate] ไม่มีข้อความ placeholder "Loerem ipsum" บนหน้า production
- [automate] Form ส่งว่าง → error ที่ Name, Company Email, Your Interest
- [automate] Company Email รูปแบบผิด → error
- [automate] Phone ไม่บังคับ; country code ค่าเริ่ม +66 เปลี่ยนได้
- [automate] Your Interest: 5 ตัวเลือกตามลำดับพร้อมคำอธิบาย, เลือกได้ทีละ 1, ค่าที่เลือกแสดงในช่อง, หัวกลุ่ม "PLATFORM FOR EVENT"
- [automate] Mobile: เปิดเป็น bottom sheet, ✕ ปิด, เลือกแล้วปิด sheet
- [automate] Submit POST payload: interest ค่าเดียว, source = หน้า EVP Platform (page.route)
- [automate] Loading (ปุ่ม disable) → Success; จำลอง API error → Error
- [visual] Tablet form 2 คอลัมน์; Desktop ฟอร์มขวา
- [automate] Footer links ไปปลายทางถูกต้อง (#leadership, #milestones)
- [automate] ข้อความ footer: ที่อยู่ และ "© 2026 Eventthai. All Rights Reserved."
- [automate] Chat button: กล่องแชท (D/T) / เต็มจอ (M); ✕ ปิด
- [visual] Visual regression ทั้งหน้า 3 viewport
- [manual] ตรวจคำสะกด/ข้อความ placeholder ก่อน go-live

นับรวม: 35 checks

## คำถาม/จุดไม่ชัดเจน
1. ลิงก์การ์ด Eventpass และ eventmate ถูกขีดฆ่าใน Dev Notes — ตัดออกแน่นอนหรือไม่? ส่วน EventConnex ลิงก์ TBD ไปที่ URL ใด?
2. Stats ในดีไซน์ (320 / 1K+ / 200K / 200+) เป็นค่าจริงหรือ placeholder? Stats บน Tablet "แถวเดียว/2 แถว" ใช้แบบไหน?
3. Customers บน Mobile: กริด (ไม่มีลูกศร) หรือ swipe? (note ขัดกันเอง)
4. Badge App Store / Google Play ใน Hero เป็นส่วนของภาพ (ไม่มีลิงก์) จริงหรือควรเป็นปุ่มลิงก์ร้านแอป?
5. การ์ดสินค้าเป็นภาพทั้งใบ — ข้อความในการ์ดต้องเป็น HTML text (SEO/แปล TH-EN/accessibility) หรือไม่?
6. Our Experiences: สถานที่/วันที่เป็น "Loerem ipsum"; การ์ดคลิกไปไหน (TBD); ข้อมูลมาจาก CMS หรือไม่? จำนวนการ์ด (4 จุด)?
7. Your Interest: payload ค่า option (key) คืออะไร? ตัวเลือก "Eventpass Pass" ในคำอธิบาย vs ชื่อการ์ด "Eventpass Passport" — ใช้ชื่อไหน? Eventpass Travel ไม่อยู่ในคำอธิบาย option
8. ฟอร์มในหน้า กับ Modal Get in touch เป็นตัวเดียวกันหรือไม่ (ค่า preset ตาม source)?
9. ข้อความ success/error/validation และฉบับภาษาไทย (TH) ไม่มีในดีไซน์
10. Careers ยังไม่มีหน้า (TBD); "Term and Conditions" สะกดตามดีไซน์ — แก้เป็น "Terms and Conditions"?
11. หัวข้อ section Summary "for all your Event Need" (ไม่มี s) — ตั้งใจหรือพิมพ์ผิด?
