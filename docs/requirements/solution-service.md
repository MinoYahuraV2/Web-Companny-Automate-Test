# Our Solution: EVP Service

> ที่มา: Figma export `figma/solution-service.png` (12317×16886 px) · ยังไม่มี URL จริง · ข้อความ UI คัดลอกตามดีไซน์
> วิธีอ่าน: Desktop อ่านครบทุก tile (สเกล ~1:1.35) รวม Dev Notes 01–13 แบบซูม; เฟรมสถานะ Get in Touch อ่านแบบซูม; **Mobile/Tablet อ่านจากภาพย่อ (overview) เท่านั้น** — ใช้ยืนยันเลย์เอาต์ ไม่ได้อ่านข้อความทีละบรรทัด

## ภาพรวม
- จุดประสงค์: หน้า Solution ของ **EVENTPASS SERVICE** ใต้เมนู "Solution for Event" แนะนำบริการจัดงาน 4 บริการ (Business Matching, Event Tools & Interactions, Registration & Ticketing, Event Promotion), แบนเนอร์ EXPOPASS และ MatchX, ผลงาน (Our Experiences) และฟอร์มติดต่อ ที่ "Your Interest" เป็น **single select** (ต่างจากหน้า Tech ที่เป็น multi-select)
- เฟรมที่พบ:
  - **Desktop – 1512 px** (Hero 1512×679) พร้อม Dev Notes 01–13 ทางซ้าย (หัว "Dev Notes · EVP Service")
  - **Mobile – 390 px** (Hero 390×206)
  - **Tablet – 834 px** (Hero 834×375) จอ iPad Safari URL `eventthai.com`
  - เฟรมสถานะ: "Service · Get in Touch · Your Interest — Form opened from EVP Service page — dropdown shows Service solutions only" (Desktop dropdown เปิด, Tablet dropdown เปิด, Mobile bottom sheet)

## โครงสร้างหน้า (บน→ล่าง)
1. **Navbar (sticky top)** [01] — โลโก้ "EVENTPASS GROUP / PASSION FOR EVENTS"; Home · About Us · **Solution for Event ▾** (active สีส้ม) · Contact Us; "EN | TH"; ปุ่ม "Get in Touch"
2. **Hero banner** [02] — ภาพเดียว (ข้อความอยู่ในภาพ): "EVENTPASS SERVICE" / "EXPOPASS" / "Make your Event *Easier* be the *Event* Hero" + ภาพชายถือมือถือ QR "Registration / Scan now / Cancel" ไม่มีลิงก์ ต้องมี alt text
3. **Stats** [03] (TotalQTY × 4): "10M+ Attendees Served" · "500+ Clients Trust" · "2000+ Events Managed" · "12+ Years of expertise in MICE industry"
4. **Summary** [04] — "The Expert in Full Range of Event Service Technologies" / "ผู้เชี่ยวชาญด้านเทคโนโลยีบริการงานอีเว้นท์ เราพร้อมนำเสนอ บริการแบบครบวงจร" + ภาพประกอบ (ป้ายในภาพ: Business Matching Solution, Event Tools & Interactions, Event Promotion, Registration and Ticketing Solution) ไม่มีลิงก์
5. **Our Trust Partner** [05] — "Our Trust Partner" / "THE TRUST OF OUR PARTNERS IS KEY" / "This is the network where we grow together." Logo carousel ‹ › (โลโก้ที่เห็น: TEA, FTI, TICA, Jublia AI, carbon MICE, true digital park, EMA, 9NET)
6. **Our Service** [06] — หัวข้อ "Our Service" + การ์ด 4 ใบ (หัวข้อ / หัวข้อย่อย / คำอธิบายไทย / ภาพ):
   - **BUSINESS MATCHING SOLUTION** — "A comprehensive business matching system" — "Business Matching "กลยุทธ์" ที่จะช่วยให้ธุรกิจก้าวต่อไปอย่างมีคุณภาพ ปลดล็อกโอกาสทางธุรกิจใหม่ ๆ ด้วยบริการจับคู่ธุรกิจให้เหมาะสมและแม่นยำ"
   - **EVENT TOOLS & INTERACTIONS** — "A comprehensive platform and tools for end-to-end event management" — "เราให้บริการอุปกรณ์พร้อมด้วยทีมงานมืออาชีพเพื่อช่วยในการจัดการผู้เข้าร่วมงานสำหรับการลงทะเบียน เช็คอินอย่างรวดเร็วและมีประสิทธิภาพ ครอบคลุมทุกความต้องการ" (ภาพ: Survey, Lucky Draw, Live Q&A, Live Vote)
   - **REGISTRATION AND TICKETING SOLUTION** — "We offer a comprehensive registration system" — "เราให้บริการ One-Stop-Service สำหรับงานลงทะเบียนของคุณพร้อมทีมผู้เชี่ยวชาญที่จะช่วยและให้คำแนะนำตลอดกระบวนการวางแผนงานอีเว้นท์ ... ระบบหลังบ้านของเรายังมีรายงานแบบเรียลไทม์" (อ่านไม่ครบบางคำ)
   - **EVENT PROMOTION** — "Effective Event Promotion Planning" — "ช่วยคุณวางแผนการโฆษณา การประชาสัมพันธ์ อย่างมืออาชีพผ่านช่องทางที่เหมาะสม และคุ้มค่า ในแพลตฟอร์ม Offline และ Online ทำให้เข้าถึงฐานลูกค้าได้ถูกกลุ่มเป้าหมาย"
   - หมายเหตุ: ลำดับในดีไซน์ (Business Matching → Event Tools → Registration → Promotion) ต่างจากลำดับใน Dev note 06 (Business Matching / Registration & Ticketing / Event Tools / Event Promotion)
7. **Discover (EXPOPASS banner)** [07] — "Discover our full ecosystem of event solutions tailored for you." / "จัดการได้ครบ จบในที่เดียว คลิกเพื่อดูบริการทั้งหมดใน EXPOPASS" (โลโก้); ปุ่ม "EXPLORE" → expopass.co (แท็บใหม่)
8. **Banner: MatchX** [08] — ภาพแบนเนอร์ "matchX by EXPOPASS" / "Welcome to MatchX *Exclusive.*" / "ยกระดับการเข้าร่วมงานอีเว้นท์ สู่ประสบการณ์แบบ Exclusive ด้วยบริการ Curated Business Connections ..." (บรรทัดเล็กอ่านไม่ครบ) / ปุ่มในภาพ "EXPLORE MatchX" → ลิงก์ MatchX — TBD
9. **Our Experiences** [09] — carousel การ์ดงาน, จุด pagination 4 จุด. การ์ดที่เห็น: "Bangkok Gems & Jewelry Fair 2026" แท็ก "Event & Lifestyle Platform" ×2, "One of Asia's oldest and largest international gem and jewelry trade fairs, bringing together diamonds, gemstones,genuine gems, and finished jewelry with fine design.", 📍 "QSNCC", 📅 "22 - 26 กุมภาพันธ์ 2569"; การ์ดซ้ายเป็น placeholder ("...AME", Lorem Ipsum); การ์ดขวาภาพว่าง
10. **Eventpass Support** [10] — "Eventpass Support" / "Questions? We are here to help you with all things Eventpass." ปุ่ม "Contact Us" → Modal: Get in touch
11. **Get in Touch (form)** [11] — "A complete solution for your events" / "We bring together creativity, technology, media, and innovation to create meaningful experiences, connect people, and empower businesses through a complete ecosystem of solutions." ฟอร์ม "Get in Touch": Name* (Your name), Company Email* (Your company email), Phone (+66 ▾ / Your phone), Your Interest* (Select an option ▾), Your Message (Your message...), ปุ่ม "SEND MESSAGE"
12. **Footer** [12] — โลโก้; "Eventthai Co., Ltd." "47/313 Popular Road, Ban Mai Subdistrict, Pak Kret District, Nonthaburi 11120"; Service: Eventpass Platform / Eventpass Service / Eventpass Media / Eventpass Tech; About: Eventpass Group / Leadership / Milestones; Company: Contact Us / Careers; "Cookies Policy | Term and Conditions | Privacy Policy"; "© 2026 Eventthai. All Rights Reserved."
13. **Floating Chat Button** [13] — ไอคอนแชทลอยมุมขวา

Anchor ที่ระบุ: `#leadership`, `#milestones` (หน้า About Us) — ไม่พบ anchor ของ section ในหน้านี้

## องค์ประกอบที่โต้ตอบได้
| องค์ประกอบ | การกระทำ → ผล (ตาม Dev Notes) |
|---|---|
| Logo / Home | → Desktop/ Homepage |
| Solution for Event | → เปิด Mega menu → EVP Platform / Service / Media / Tech |
| About Us / Contact Us (nav) | → หน้าของตัวเอง |
| EN \| TH | → สลับภาษาหน้าเดิม |
| Get in Touch (nav) | → เปิด Modal: Get in touch |
| ≡ (tablet/mobile) | → Tablet/Mobile Menu - Default |
| Partner ‹ › | → เลื่อนโลโก้; swipe บน mobile; โลโก้ไม่มีลิงก์ |
| การ์ด Our Service | ไม่มีลิงก์ระบุ |
| EXPLORE (Discover) | → expopass.co (แท็บใหม่) |
| Banner MatchX (ถ้ามี) | → ลิงก์ MatchX — TBD |
| การ์ด Our Experiences (แนะนำ) | → เปิดหน้า/ popup รายละเอียดงาน — TBD |
| จุด pagination | → เลื่อนไปการ์ดนั้น; swipe ได้ (mobile/tablet) |
| Contact Us (Support) | → เปิด Modal: Get in touch |
| Your Interest | **single select** หัว "SERVICE FOR EVENT": Business Matching Solution ("Connect buyers & sellers with pre-scheduled business meetings"), Registration & Ticketing Solution ("One-stop registration, e-tickets, QR check-in & badge printing"), Event Tools & Interactions ("Live polls, Q&A, lucky draw and audience engagement"), Event Promotion ("Online & offline campaigns to reach the right audience"), — เส้นคั่น —, Other Eventpass Solutions ("Platform, Media or Tech for Event"), General Inquiry ("Not sure yet? Tell us what you need"); ขณะเปิด ขอบช่องเป็นสีแดง/ส้ม + ลูกศร ˄; ตัวเลือก hover มีพื้นเทา |
| SEND MESSAGE | → POST form (ส่ง source = หน้านี้) → สถานะส่งสำเร็จ; สถานะ Default → Filled → (Error / Loading) → Success |
| Footer links | Eventpass Platform/Service/Media/Tech → EVP ของแต่ละตัว; Eventpass Group → About Us (บนสุด); Leadership/Milestones → About Us #leadership / #milestones; Contact Us → Contact Us; Careers → ยังไม่มีหน้า (TBD); Cookies/Terms/Privacy → หน้า policy แต่ละหน้า |
| Chat Button | กด → Desktop/Tablet: กล่องแชทเหนือปุ่ม · Mobile: แชทเต็มจอ; ✕ → ปิดแชท |

## ความต่างระหว่าง Desktop / Tablet / Mobile
- Navbar: Desktop เมนูเต็ม; Tablet = โลโก้ + EN|TH + Get in Touch + ≡; Mobile = โลโก้ + ≡
- Hero: 1512×679 / 834×375 / 390×206
- Stats: Desktop 1 แถว 4 ช่อง; Tablet แถวเดียว (note "แถวเดียว/2 แถว"); Mobile กริด 2 คอลัมน์
- Summary: Desktop/Tablet ข้อความซ้าย ภาพขวา; Mobile ข้อความบน ภาพล่าง; ห้าม hard line break
- Partner: Desktop มีลูกศร; Tablet/Mobile กริดโลโก้ขึ้นแถวใหม่ ไม่มีลูกศร (overview: mobile 2 แถว) แต่ note ระบุ swipe บน mobile ด้วย
- Our Service: Desktop การ์ดเป็นภาพใหญ่; Tablet/Mobile ข้อความด้านบน + ภาพประกอบด้านล่าง (note 06 อ่านได้บางส่วน)
- Discover: Tablet/Mobile ข้อความ → โลโก้ → ปุ่ม เรียงแนวตั้ง
- MatchX: Mobile ควรทำภาพเฉพาะ (ข้อความเล็ก)
- Our Experiences: Mobile/Tablet การ์ดแนวตั้ง, โลโก้เป็น badge บนโปสเตอร์, คำอธิบายตัด 2 บรรทัด (…), swipe ได้
- Form: Desktop ข้อความซ้าย ฟอร์มขวา คอลัมน์เดียว; Tablet ฟอร์ม 2 คอลัมน์ (Name|Company Email, Phone|Your Interest, Your Message เต็มแถว); Mobile dropdown เปิดเป็น bottom sheet หัว "Your Interest / SERVICE FOR EVENT" มี ✕ (ไม่มีปุ่ม Done เพราะ single select)
- Footer: Desktop/Footer · Tablet/Footer (จัดกลาง) · M/Footer

## Dev Notes / กติกาที่ระบุในดีไซน์
- 01 ใช้ Navbar/ Desktop variant Active=Solution; Tablet/Mobile: Navbar/ Tablet, Navbar/ Mobile
- 02 ภาพเดียว ไม่มีลิงก์ ใส่ alt text; ขนาดตามจอ Desktop 1512×679 · Tablet 834×375 · Mobile 390×206
- 03 ตัวเลข + label ดึงจาก CMS · แนะนำ count-up ตอนเลื่อนมาถึง · Mobile กริด 2 คอลัมน์ · Tablet แถวเดียว/2 แถว
- 04 หัวข้อ + คำอธิบาย + ภาพประกอบ ไม่มีลิงก์; ลบ hard line break
- 05 Logo carousel ลูกศร ‹ › · swipe บน mobile · โลโก้ไม่มีลิงก์ · Tablet/Mobile กริดขึ้นแถวใหม่ ไม่มีลูกศร
- 06 การ์ดบริการ 4 ใบ; Desktop การ์ดเป็นภาพ · Tablet/Mobile ข้อความ + ภาพประกอบด้านล่าง
- 07 แถบ banner + โลโก้ EXPOPASS; Explore → expopass.co (แท็บใหม่)
- 08 ภาพ banner ย่อตามสัดส่วน · Mobile ควรทำภาพเฉพาะ; Banner (ถ้ามี) → ลิงก์ MatchX — TBD
- 09 Carousel การ์ดงาน (โปสเตอร์ + โลโก้สปอนเซอร์ + ชื่อ + แท็ก + คำอธิบาย + สถานที่/วันที่); pagination = ตำแหน่งการ์ด
- 10 แถบ CTA พื้นสีไล่ระดับ; Contact Us → Modal: Get in touch
- 11 Required: Name, Company Email (validate อีเมล), Your Interest; single select ป้าย SERVICE FOR EVENT; Mobile bottom sheet · Tablet ฟอร์ม 2 คอลัมน์
- 12 Footer component ตามตารางด้านบน
- 13 Chat Button component (Device × State)

## สิ่งที่ทดสอบได้
- [automate] Navbar sticky หลัง scroll ทั้ง 3 viewport (1512/834/390)
- [automate] "Solution for Event" อยู่สถานะ active บนหน้านี้
- [automate] Solution for Event เปิด mega menu มี EVP Platform / Service / Media / Tech
- [automate] Logo → Homepage; About Us / Contact Us → หน้าที่ถูกต้อง
- [automate] EN/TH สลับภาษาโดยอยู่หน้าเดิม
- [automate] "Get in Touch" (nav) และ "Contact Us" (Support) เปิด modal Get in touch
- [automate] Tablet/Mobile: ≡ เปิด Tablet/Mobile Menu, ไม่แสดงเมนูเต็ม
- [automate] Hero image มี alt ไม่ว่าง และไม่เป็นลิงก์
- [automate] Stats แสดง 4 รายการ ค่า/label ตรง CMS (10M+, 500+, 2000+, 12+)
- [manual] Count-up ทำงานเมื่อเลื่อนมาถึง
- [visual] Stats layout 4 / แถวเดียว / 2 คอลัมน์
- [automate] ข้อความ Summary ตรงดีไซน์ ไม่มีลิงก์
- [automate] Partner carousel: ‹ › เลื่อนโลโก้ (desktop); โลโก้ไม่มี href; tablet/mobile ไม่มีลูกศร
- [manual] Swipe partner บน mobile
- [automate] Our Service มี 4 การ์ด พร้อมหัวข้อ/หัวข้อย่อย/คำอธิบายตรงดีไซน์ ตามลำดับที่ยืนยัน
- [visual] การ์ด Service: Desktop ภาพใหญ่ / Tablet-Mobile ข้อความบน ภาพล่าง
- [automate] ภาพทั้งหมดมี alt และโหลดสำเร็จ (ไม่ 404)
- [automate] EXPLORE → https://expopass.co เปิดแท็บใหม่ (target=_blank, rel=noopener)
- [automate] MatchX banner ลิงก์ถูกต้อง (เมื่อยืนยัน URL)
- [automate] Our Experiences: จำนวนจุด = จำนวนการ์ด; คลิกจุดเลื่อนการ์ด; จุด active เปลี่ยน
- [automate] การ์ดแสดงชื่อ, แท็ก, คำอธิบาย, สถานที่, วันที่ จาก CMS
- [manual] Swipe การ์ดบน mobile/tablet
- [visual] คำอธิบายการ์ดตัด 2 บรรทัด "…" บน mobile/tablet
- [automate] ฟอร์ม: ส่งว่าง → error ที่ Name, Company Email, Your Interest
- [automate] Company Email รูปแบบผิด → error validation
- [automate] Phone ไม่บังคับ; country code เริ่ม +66 เปลี่ยนได้
- [automate] Your Interest แสดงหัว "SERVICE FOR EVENT" + 6 ตัวเลือกตามลำดับพร้อมคำอธิบาย; เลือกได้ทีละ 1 (เลือกใหม่แทนที่ค่าเดิม)
- [automate] Dropdown แสดงเฉพาะ Service solutions (ไม่มีตัวเลือก Tech/Media)
- [automate] Mobile: bottom sheet เปิด, เลือกแล้วปิด/ค่าแสดงในช่อง, ✕ ปิด
- [automate] Submit ส่ง POST payload interest เป็นค่าเดียว (string), source = หน้านี้ (ดักด้วย page.route)
- [automate] Loading (ปุ่ม disable) → Success; จำลอง error API → แสดง Error
- [automate] Footer links ไปปลายทางถูกต้อง (Leadership → #leadership, Milestones → #milestones)
- [automate] ข้อความ footer: ที่อยู่ และ "© 2026 Eventthai. All Rights Reserved."
- [automate] Chat button: เปิดกล่องแชท (D/T) / เต็มจอ (M); ✕ ปิด
- [visual] Visual regression ทั้งหน้า 3 viewport
- [manual] ตรวจ placeholder (Lorem Ipsum, การ์ดภาพว่าง) และคำสะกดก่อน go-live

นับรวม: 36 checks

## คำถาม/จุดไม่ชัดเจน
1. ลำดับการ์ด Our Service: ดีไซน์ (Business Matching → Event Tools → Registration → Promotion) ไม่ตรงกับ Dev note 06 และลำดับ dropdown — ใช้ลำดับไหน?
2. MatchX banner: URL ปลายทาง (TBD)? ปุ่ม "EXPLORE MatchX" เป็นแค่ภาพหรือปุ่มจริง? Mobile จะมีภาพเฉพาะหรือไม่?
3. Your Interest เป็น single select บนหน้านี้ แต่หน้า Tech เป็น multi-select — ฟอร์ม/API ใช้ field เดียวกันหรือไม่? ค่า "Other Eventpass Solutions" ส่งค่าอะไร?
4. Stats บน Tablet: "แถวเดียว/2 แถว" — แบบไหน?
5. Our Experiences มีการ์ด placeholder (Lorem Ipsum, ภาพว่าง); การ์ดคลิกไปไหน (TBD); Careers ยังไม่มีหน้า
6. Partner บน mobile: กริดไม่มีลูกศร หรือ swipe? (note ขัดกันเล็กน้อย)
7. ข้อความ success/error/validation และฉบับ TH ไม่มีในดีไซน์; "Term and Conditions" สะกดตามดีไซน์ — แก้หรือไม่?
8. Mobile/Tablet อ่านจาก overview เท่านั้น — ควรยืนยันข้อความ/เลย์เอาต์ละเอียดอีกรอบ
