# Our Solution: EVP Tech

> ที่มา: Figma export `figma/solution-tech.png` (14040×16886 px) · ยังไม่มี URL จริง · ข้อความ UI คัดลอกตามดีไซน์ (รวมคำสะกดผิดในดีไซน์ เช่น "Delevered", "atfrom")

## ภาพรวม
- จุดประสงค์: หน้า Solution ของ **EVENTPASS TECH** ใต้เมนู "Solution for Event" แนะนำแพลตฟอร์มดิจิทัล 7 ตัว, ความสามารถด้าน AI, ผลงาน, ใบรับรอง และฟอร์มติดต่อ (Get in Touch) แบบเลือก "I'm interested in" ได้หลายข้อ
- เฟรมที่พบ (สเกลภาพ 1:1 วัดจากภาพ ตรงกับ Dev Note 02):
  - **Desktop – 1512 px** (ภาพ Hero 1512×679) พร้อม Dev Notes 01–15 ทางซ้าย
  - **Mobile – 390 px** (Hero 390×206) จอ iPhone, URL `eventthai.com`
  - **Tablet – 834 px** (Hero 834×375) จอ iPad Safari, URL `eventthai.com`
  - เฟรมสถานะเพิ่ม: "Tech · Get in Touch · I'm interested in — Form opened from EVP Tech page — multi-select of Tech capabilities" (Desktop dropdown เปิด, Mobile bottom sheet, Tablet dropdown เปิด)

## โครงสร้างหน้า (บน→ล่าง)
1. **Navbar (sticky top)** [01] — โลโก้ "EVENTPASS GROUP / PASSION FOR EVENTS"; เมนู Home · About Us · **Solution for Event ▾** (active สีส้ม) · Contact Us; "EN | TH"; ปุ่ม "Get in Touch"
2. **Hero banner** [02] — ภาพเดียว: "EVENTPASS TECH" / "Crafting Your Digital Success" (ข้อความอยู่ในภาพ) ไม่มีลิงก์ ต้องมี alt text
3. **Stats** [03] (TotalQTY × 5): "10+ Years of Experience" · "300+ Project Delevered" · "5M+ Users Served" · "50+ Enterprise Clients" · "99.99% Platform Availability"
4. **Summary** [04] — หัวข้อ "One Platform Endless Experiences"; "**EVENTPASS TECH** provides digital infrastructure for the Experience Industry. connecting people, businesses and organizations through one intelligent platform." + ภาพประกอบ ไม่มีลิงก์
5. **Our Trust Partner** [05] — "Our Trust Partner" / "THE TRUST OF OUR PARTNERS IS KEY" / "This is the network where we grow together." Logo carousel มีลูกศร ‹ › (โลโก้ที่เห็น: ตราหน่วยงาน (อ่านไม่ออก), DITP, TCEB, NCC, POP MART, EMILY, CHAPTER, THE THAILAND LONGSTAY COMPANY)
6. **Our Solution (title)** [06] — "Our Solution"
7. **Platforms × 7** [07] — แต่ละ section: ชื่อ + "Smarter Events with AI-Driven Experiences" + "We integrate Artificial Intelligence across our platform to enhance attendee experience, optimize event operations, and unlock deeper business insights — before, during, and after the event." + bullet 4 ข้อ + ภาพ
   - VISITOR PLATFORM: Ticketing & Pass · Loyalty & Rewards · Personal Dashboard · AI Assistant
   - ORGANIZER PLATFORM: Event Planning · Registration & Ticketing · Marketing & CRM · Analytics & Reporting
   - VENUE PLATFORM: Venue Booking · Operations Management · Asset & Maintenance · Smart Facility (IoT)
   - GOVERNMENT PLATFORM: Campaign Management · Citizen Engagement · KPI & Dashboard · Policy & Compliance
   - EXHIBITOR PLATFORM: Exhibitor Portal · Lead & CRM · Product Showcase · Sales & Order
   - COMMERCE PLATFORM: Marketplace · Sponsorship & Ads · Payment & Settlement · Coupon & Promotion
   - DATA INTELLIGENCE PLATFORM: Data Lake · Dashboard & BI · Predictive Analytics · Data as a Service — **ภาพเป็น placeholder ว่าง**
8. **AI-Powered Experience Intelligence** [08] — ภาพ "Custom Voice AI / That Talks, Solves & Converts / Try now at www.palmmind.com"; หัวข้อ "AI-Powered Experience Intelligence" / "Leverage AI to create smarter events and better decision-making."; การ์ด 6 ใบ (ดีไซน์แสดง 5): AI Copilot – "Your intelligent assistant for event management" · Semantic Search – "Find content, people and information instantly" · Recommendation – "Smart recommendations for sessions and networking" · Predictive Analytics – "Forecast trends and optimize event performance" · Chatbot & Automation – "Engage attendees 24/7 with AI-powered automation"
9. **Discover banner** [09] — "Discover our full ecosystem of event solutions tailored for you." / "จัดการได้ครบ จบในที่เดียว คลิกเพื่อดูบริการทั้งหมดใน EVENTPASS TECH"; ปุ่ม "EXPLORE" → ลิงก์ปลายทาง "{{ Web แยก BU3 TECH }}"
10. **Our Experiences** [10] — carousel การ์ดงาน (โปสเตอร์ + โลโก้สปอนเซอร์ + ชื่อ + แท็ก + คำอธิบาย + สถานที่/วันที่) จุด pagination 4 จุด. การ์ดที่เห็น: "DITP Virtual Trade Show" (แท็ก "Event & Lifestyle Platform" ×2 บน desktop) "A complete virtual exhibition platform featuring online business matching, digital catalogs, and live webinars."; "...atfrom" (EXPOINFO) "...dashboard and calendar ... B2B2C exhibitions in Thailand..." (ถูกตัด/อ่านไม่ครบ); "House of Emily" แท็ก "Reservation Booking" "A beautifully designed landing ... with a user-friendly online boo..." (ถูกตัด)
11. **Certificate** [11] — "Certificate:" + โลโก้ depa, dSURE software, THAILAND DIGITAL CATALOG, aws PARTNER, SGS ISO/IEC 29110 ไม่มีลิงก์ (Dev note ระบุ 4 รายการ แต่ดีไซน์มี aws ด้วย)
12. **Eventpass Support** [12] — "Eventpass Support" / "Questions? We are here to help you with all things Eventpass." ปุ่ม "Contact Us" → เปิด Modal: Get in touch
13. **Get in Touch (form)** [13] — "A complete solution for your events" / "We bring together creativity, technology, media, and innovation to create meaningful experiences, connect people, and empower businesses through a complete ecosystem of solutions." ฟอร์ม "Get in Touch": Name* (Your name), Company Email* (Your company email), Phone (+66 ▾ / Your phone), Your Interest* / I'm interested in* (Select an option), Your Message (Your message...), ปุ่ม "SEND MESSAGE"
14. **Footer** [14] — โลโก้; "Eventthai Co., Ltd." "47/313 Popular Road, Ban Mai Subdistrict, Pak Kret District, Nonthaburi 11120"; Service: Eventpass Platform / Eventpass Service / Eventpass Media / Eventpass Tech; About: Eventpass Group / Leadership / Milestones; Company: Contact Us / Careers; "Cookies Policy | Term and Conditions | Privacy Policy"; "© 2026 Eventthai. All Rights Reserved."
15. **Floating Chat Button** [15] — ไอคอนแชทลอยมุมขวา

Anchor ที่ระบุ: `#leadership`, `#milestones` (หน้า About Us) — ไม่พบ anchor/id ของ section ในหน้านี้

## องค์ประกอบที่โต้ตอบได้
| องค์ประกอบ | การกระทำ → ผล (ตาม Dev Notes) |
|---|---|
| Logo / Home | → Desktop/Homepage |
| Solution for Event | → เปิด Mega menu → EVP Platform / Service / Media / Tech |
| About Us / Contact Us (nav) | → หน้าของตัวเอง |
| EN \| TH | → สลับภาษาหน้าเดิม |
| Get in Touch (nav) | → เปิด Modal: Get in touch |
| ≡ (tablet/mobile) | → Tablet/Mobile Menu - Default |
| Partner ‹ › | → เลื่อนโลโก้; mobile swipe; โลโก้ไม่มีลิงก์ |
| Platform sections | ไม่มีลิงก์ (แนะนำเพิ่ม "Learn more" ถ้ามีหน้ารายละเอียด) |
| EXPLORE | → {{ Web แยก BU3 TECH }} |
| การ์ด Our Experiences (แนะนำ) | → เปิดหน้า/ popup รายละเอียดงาน — TBD |
| จุด pagination | → เลื่อนไปการ์ดนั้น; swipe ได้ (mobile/tablet) |
| Contact Us (Support) | → เปิด Modal: Get in touch |
| I'm interested in | MULTI-SELECT checkbox หัว "TECH FOR EVENT" "Select all that apply": Registration & Ticketing, Attendee Management, Exhibitor Management, Business Matching, Venue & Space Management, Payment & Wallet, Analytics & Reporting, AI & Automation, Mobile App & Engagement, Not sure yet; ส่งเป็น array; แสดงค่าคั่น "," (desktop) / "Registration & Ticketing +1" (tablet) |
| SEND MESSAGE | → POST form (ส่ง source = หน้านี้) → สถานะส่งสำเร็จ; สถานะ Default → Filled → (Error / Loading) → Success |
| Footer links | Eventpass Platform/Service/Media/Tech → EVP ของแต่ละตัว; Eventpass Group → About Us (บนสุด); Leadership/Milestones → About Us #leadership / #milestones; Contact Us → Contact Us; Careers → ยังไม่มีหน้า (TBD); Cookies/Terms/Privacy → หน้า policy แต่ละหน้า |
| Chat Button | กด → Desktop/Tablet: กล่องแชทเหนือปุ่ม · Mobile: แชทเต็มจอ; ✕ → ปิดแชท |

## ความต่างระหว่าง Desktop / Tablet / Mobile
- Navbar: Desktop เมนูเต็ม; Tablet = โลโก้ + EN|TH + Get in Touch + ≡; Mobile = โลโก้ + ≡
- Hero: 1512×679 / 834×375 / 390×206
- Stats: Desktop 1 แถว 5 ช่อง; Tablet 2 แถว (3+2); Mobile กริด 2 คอลัมน์ (ตัวสุดท้ายกลาง)
- Summary & Platforms: Desktop/Tablet ข้อความซ้าย ภาพขวา; Mobile ข้อความบน ภาพล่าง; ห้าม hard line break ในข้อความ
- Partner: Desktop มีลูกศร; Tablet/Mobile: กริดโลโก้ขึ้นแถวใหม่ ไม่มีลูกศร (dev note) แต่ mobile ระบุ swipe — ขัดกันเล็กน้อย
- AI cards: Desktop 3×2 · Tablet 3 คอลัมน์ · Mobile 2 คอลัมน์ (การ์ดสูงเท่ากัน)
- Discover banner: Tablet/Mobile เรียงแนวตั้ง (ปุ่ม EXPLORE อยู่ใต้ข้อความ)
- Our Experiences: Mobile/Tablet การ์ดแนวตั้ง, โลโก้เป็น badge บนโปสเตอร์, คำอธิบายตัด 2 บรรทัด (…), swipe ได้
- Certificate: Mobile ข้อความบน โลโก้ล่าง
- Form: Desktop ข้อความซ้าย ฟอร์มขวา คอลัมน์เดียว; Tablet ฟอร์ม 2 คอลัมน์ (dropdown); Mobile dropdown เปิดเป็น bottom sheet หัว "I'm interested in" / "Tech for Event · Select all that apply" มี ✕ และปุ่ม "Done (n selected)"
- Footer: component Desktop/Footer · Tablet/Footer · M/Footer (Tablet จัดกลาง, คอลัมน์ลิงก์ 3 คอลัมน์)
- Chat: ดูตารางด้านบน

## Dev Notes / กติกาที่ระบุในดีไซน์
- 01 ใช้ Navbar/ Desktop variant Active=Solution; Tablet/Mobile: Navbar/ Tablet, Navbar/ Mobile
- 02 ภาพเดียว ไม่มีลิงก์ ใส่ alt text; ขนาดตามจอ
- 03 ตัวเลข + label ดึงจาก CMS · แนะนำ count-up ตอนเลื่อนมาถึง
- 04 ไม่มีลิงก์; ไม่มี hard line break ในข้อความ
- 07 7 section โครงเดียวกัน (component "section"): ชื่อ + คำอธิบาย + bullet + ภาพ
- 08 ภาพ + การ์ดฟีเจอร์ 6 ใบ ไม่มีลิงก์
- 10 Carousel การ์ดงาน; จุด pagination = ตำแหน่งการ์ด
- 11 ภาพโลโก้ใบรับรอง (depa, dSURE, Thailand Digital Catalog, SGS) ไม่มีลิงก์
- 12 แถบ CTA พื้นสีไล่ระดับ
- 13 Required: Name, Company Email (validate อีเมล), I'm interested in
- 14/15 ตามตารางด้านบน

## สิ่งที่ทดสอบได้
- [automate] Navbar sticky หลัง scroll ทั้ง 3 viewport (1512/834/390)
- [automate] "Solution for Event" อยู่สถานะ active บนหน้านี้
- [automate] Hover/คลิก Solution for Event เปิด mega menu มี EVP Platform / Service / Media / Tech
- [automate] Logo → Homepage; About Us / Contact Us → หน้าที่ถูกต้อง
- [automate] EN/TH สลับภาษาโดยอยู่หน้าเดิม (path เทียบเท่า)
- [automate] "Get in Touch" (nav) และ "Contact Us" (Support) เปิด modal Get in touch
- [automate] Tablet/Mobile: ไม่มีเมนูเต็ม, ≡ เปิด Mobile/Tablet Menu
- [automate] Hero image มี alt text ไม่ว่าง และไม่เป็นลิงก์
- [automate] Stats แสดง 5 รายการ ค่าและ label ตรง CMS
- [manual] Count-up ทำงานเมื่อเลื่อนมาถึง (ถ้าทำ)
- [visual] Stats layout 5 / 3+2 / 2-คอลัมน์
- [automate] ข้อความ Summary ตรงดีไซน์; ไม่มีลิงก์
- [automate] Partner carousel: คลิก › / ‹ เลื่อนโลโก้ (desktop); โลโก้ไม่มี href
- [manual] Mobile swipe partner carousel
- [automate] มี 7 platform section ตามลำดับ Visitor→Data Intelligence แต่ละอันมีหัวข้อ, คำอธิบาย, 4 bullets ตรงดีไซน์
- [automate] ภาพทุกภาพในหน้ามี alt และโหลดสำเร็จ (ไม่ 404; รวมภาพ Data Intelligence)
- [visual] Platform layout ข้อความซ้าย/ภาพขวา (D/T) และบน/ล่าง (M)
- [automate] AI section มีการ์ดตามจำนวนที่ยืนยัน (6 ตาม note) พร้อมหัวข้อ/คำอธิบาย
- [visual] กริดการ์ด AI 3×2 / 3 / 2 คอลัมน์ ความสูงเท่ากัน
- [automate] ลิงก์ www.palmmind.com (ถ้าทำเป็นลิงก์) ถูกต้อง
- [automate] EXPLORE ชี้ไป URL เว็บ BU3 TECH (เปิด tab ใหม่หรือไม่ — รอยืนยัน)
- [automate] Our Experiences: จำนวนจุด pagination = จำนวนการ์ด; คลิกจุดเลื่อนไปการ์ดนั้น; จุด active เปลี่ยน
- [manual] Swipe การ์ดบน mobile/tablet
- [visual] คำอธิบายการ์ดตัด 2 บรรทัดด้วย "…" บน mobile/tablet
- [automate] Certificate แสดงโลโก้ครบและไม่มีลิงก์
- [automate] ฟอร์ม: ส่งว่าง → error ที่ Name, Company Email, I'm interested in
- [automate] Company Email รูปแบบผิด → error validation
- [automate] Phone ไม่บังคับ; country code ค่าเริ่ม +66 เปลี่ยนได้
- [automate] Multi-select มี 10 ตัวเลือกตามลำดับ, เลือกหลายข้อได้, ค่าแสดงในช่องถูกต้อง
- [automate] Mobile: bottom sheet เปิด, ปุ่ม "Done (n selected)" นับจำนวนถูก, ✕ ปิด
- [automate] Submit ส่ง POST payload: interests เป็น array, source = หน้านี้ (ดักด้วย page.route)
- [automate] สถานะ Loading (ปุ่ม disable) → Success; จำลอง error API → แสดง Error
- [automate] Footer links ทุกตัวไปปลายทางถูกต้อง (Leadership → #leadership, Milestones → #milestones)
- [automate] ข้อความ footer: ที่อยู่ และ "© 2026 Eventthai. All Rights Reserved."
- [automate] Chat button: เปิดกล่องแชท (D/T) / เต็มจอ (M); ✕ ปิด
- [visual] Visual regression ทั้งหน้า 3 viewport เทียบดีไซน์
- [manual] ตรวจคำสะกด/ข้อความ placeholder ก่อน go-live

นับรวม: 37 checks

## คำถาม/จุดไม่ชัดเจน
1. Data Intelligence Platform ภาพเป็น placeholder ว่าง — จะมีภาพจริงเมื่อใด?
2. AI section: note บอก 6 การ์ด แต่ดีไซน์มี 5 (AI Copilot, Semantic Search, Recommendation, Predictive Analytics, Chatbot & Automation) — การ์ดที่ 6 คืออะไร?
3. ปลายทาง EXPLORE "{{ Web แยก BU3 TECH }}" — URL จริง? เปิด tab ใหม่หรือไม่?
4. ฟิลด์ label ไม่ตรงกัน: "Your Interest" (ฟอร์มหลัก) vs "I'm interested in" (เฟรม state) — ใช้อันไหน? ฟอร์มนี้อยู่ในหน้าเดียวกับ modal หรือเป็นตัวเดียวกัน?
5. คำผิดในดีไซน์: "Project Delevered", "...atfrom", "Term and Conditions" — แก้หรือคงไว้?
6. ทุก platform ใช้หัวข้อย่อย/คำอธิบายเดียวกัน — เป็น placeholder หรือข้อความจริง?
7. Partner บน Tablet/Mobile: กริดไม่มีลูกศร หรือ swipe? (note ขัดกันเล็กน้อย)
8. Certificate: note ระบุ 4 แต่ดีไซน์มี aws PARTNER ด้วย
9. การ์ด Our Experiences คลิกแล้วไปไหน (TBD); สถานที่/วันที่บนการ์ดไม่เห็นในดีไซน์; Careers ยังไม่มีหน้า (TBD)
10. ข้อความ success/error ของฟอร์ม และข้อความ validation ไม่มีในดีไซน์; ฉบับภาษาไทย (TH) ไม่มีในดีไซน์
11. www.palmmind.com ในภาพ AI เป็นลิงก์หรือแค่ข้อความในภาพ?
