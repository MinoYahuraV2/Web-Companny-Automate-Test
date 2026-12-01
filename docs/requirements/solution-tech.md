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
(อ่านจากภาพความละเอียดเต็ม — tiles `tmp/solution-tech/refine/t0–t7`, `mo0–mo10`) ลำดับ section บน Tablet และ Mobile **เหมือน Desktop ทุกประการ** (01→14) ไม่มี section ถูกซ่อน

| # | Section | Tablet (834) | Mobile (390) |
|---|---|---|---|
| 01 | Navbar | กรอบ iPad Safari (9:41 AM Mon Jul 06, `eventthai.com`); โลโก้ซ้าย · "EN \| TH" · ปุ่ม "Get in Touch" (gradient ส้ม→เขียว) · ≡ ; ไม่มีเมนู Home/About/Solution/Contact | โลโก้ซ้าย + ≡ ขวาเท่านั้น (ไม่มี EN\|TH และ Get in Touch บนแถบ) |
| 02 | Hero | ภาพเดียว ข้อความ "EVENTPASS TECH / Crafting Your Digital Success" ซ้าย ภาพคนขวา (834×375) | ภาพเดียว ย่อทั้งภาพ (390×206) ข้อความยังอยู่ซ้าย |
| 03 | Stats | 2 แถว 3+2 (10+/300+/5M+ แถวบน, 50+/99.99% แถวล่างจัดกลาง) | 3 แถว 2+2+1 (99.99% อยู่กลาง, label "Platform / Availability" ตัด 2 บรรทัด) |
| 04 | Summary | หัวข้อ+ข้อความซ้าย ภาพขวา | หัวข้อ+ข้อความบน ภาพเต็มความกว้างด้านล่าง |
| 05 | Our Trust Partner | **กริดโลโก้ 8 ช่องแถวเดียว ไม่มีลูกศร ‹ ›** | **กริด 4×2 (8 โลโก้) ไม่มีลูกศร**; "THE TRUST OF OUR / PARTNERS IS KEY" ตัด 2 บรรทัด — ในดีไซน์ไม่มีสัญลักษณ์ swipe |
| 06 | Our Solution (title) | จัดกลาง | จัดกลาง |
| 07 | Platforms ×7 | แต่ละ block: ชื่อ platform (ตัวพิมพ์ใหญ่ สี teal/เขียว) **เต็มความกว้างด้านบน** → ด้านล่างแบ่ง 2 คอลัมน์: ซ้าย = "Smarter Events with AI-Driven Experiences" + คำอธิบาย (ตัด 4 บรรทัด) + 4 bullets ตัวหนา; ขวา = ภาพในกรอบมุมโค้ง พื้นเทาอ่อนมีแถบ gradient เขียว→ฟ้า (ขอบบนภาพตรงกับหัวข้อย่อย); พื้นหลัง block สลับเทาอ่อน/ขาว; ไม่มีปุ่ม/CTA; Data Intelligence: ภาพเป็นกล่อง placeholder สีเทาฟ้าว่าง | คอลัมน์เดียว: ชื่อ → หัวข้อย่อย → คำอธิบาย (ตัด 4 บรรทัด) → 4 bullets → ภาพมุมโค้งเต็มความกว้าง (ต่อจาก bullet ทันที); พื้นหลังสลับเทาอ่อน/ขาวเหมือน T; ไม่มี CTA; Data Intelligence: bullets Data Lake · Dashboard & BI · Predictive Analytics · Data as a Service + กล่อง placeholder ว่าง |
| 08 | AI-Powered Experience Intelligence | ภาพ Custom Voice AI จัดกลางด้านบน → หัวข้อ/คำโปรย → การ์ด 3 คอลัมน์ **3+2 = 5 การ์ด** (แถวล่างชิดซ้าย ช่องขวาว่าง) | ภาพเต็มความกว้าง → หัวข้อ (ตัด 2 บรรทัด) → การ์ด 2 คอลัมน์ **2+2+1** (Chatbot & Automation เต็มความกว้าง) = 5 การ์ด |
| 09 | Discover banner | ข้อความหัว 2 บรรทัด, บรรทัดไทย + "EVENTPASS TECH" บรรทัดเดียว, ปุ่ม "EXPLORE ›" ใต้ข้อความ ชิดซ้าย | เหมือน Tablet แต่ "EVENTPASS TECH" ขึ้นบรรทัดใหม่; ปุ่ม "EXPLORE ›" ชิดซ้าย |
| 10 | Our Experiences | carousel แบบ peek: การ์ดกลาง (DITP Virtual Trade Show) + ขอบการ์ดซ้าย (EXPOINFO "...tfrom") และขวา (House of Emily); โลโก้เป็น badge มุมซ้ายล่างของโปสเตอร์; คำอธิบายตัด 2 บรรทัด "…"; จุด 4 จุด (จุดแรก active สีแดง) | การ์ดกลาง 1 ใบ + peek ซ้าย/ขวาเล็กน้อย; คำอธิบายตัด 2 บรรทัด; จุด 4 จุด; ไม่เห็นสถานที่/วันที่บนการ์ด (ทั้ง T/M) |
| 11 | Certificate | "Certificate:" ซ้าย + 5 โลโก้แถวเดียว (depa, dSURE, THAILAND DIGITAL CATALOG, aws PARTNER, SGS) | "Certificate:" จัดกลางด้านบน → 5 โลโก้แถวเดียวด้านล่าง (ย่อขนาด) |
| 12 | Eventpass Support | จัดกลาง ปุ่ม "Contact Us" (ไอคอนแชท) | จัดกลาง คำโปรยตัด 2 บรรทัด ปุ่ม "Contact Us" |
| 13 | Form | หัวข้อ+ข้อความด้านบน (เต็มความกว้าง) → การ์ดฟอร์ม 2 คอลัมน์: [Name* \| Company Email*] / [Phone \| Your Interest*] / Your Message เต็มแถว / ปุ่ม "SEND MESSAGE" เต็มความกว้าง | คอลัมน์เดียว ลำดับ Name* → Company Email* → Phone → Your Interest* → Your Message → SEND MESSAGE |
| 14 | Footer | โลโก้ + "Eventthai Co., Ltd." + ที่อยู่ **จัดกลาง**; 3 คอลัมน์ Service / About / Company (ชิดซ้ายในคอลัมน์); เส้น gradient; ลิงก์ policy + © จัดกลาง | ทั้งหมด **ชิดซ้าย**; ที่อยู่ตัด 2 บรรทัด; Service คอลัมน์เดียวเต็มแถว แล้ว About \| Company 2 คอลัมน์; policy + © ชิดซ้าย |
| 15 | Chat button | ไม่ปรากฏในเฟรม Tablet | ไม่ปรากฏในเฟรม Mobile (พฤติกรรมตาม Dev note: Mobile เปิดแชทเต็มจอ) |

- ลำดับลิงก์ Service ใน footer Tablet/Mobile: Eventpass Platform · Eventpass Media · Eventpass Service · Eventpass Tech
- Label ฟิลด์ความสนใจในฟอร์มหน้า Tablet/Mobile = "Your Interest*" (placeholder "Select an option"); เฟรม state ใช้ "I'm interested in"
- Mobile dropdown ความสนใจเปิดเป็น bottom sheet หัว "I'm interested in" / "Tech for Event · Select all that apply" มี ✕ และปุ่ม "Done (n selected)"; Tablet เป็น dropdown แสดง "Registration & Ticketing +1"
- ห้าม hard line break ในข้อความ (การตัดบรรทัดต่างกันตามความกว้างจอ)

## Dev Notes / กติกาที่ระบุในดีไซน์
- 01 ใช้ Navbar/ Desktop variant Active=Solution; Tablet/Mobile: Navbar/ Tablet, Navbar/ Mobile
- 02 ภาพเดียว ไม่มีลิงก์ ใส่ alt text; ขนาดตามจอ
- 03 ตัวเลข + label ดึงจาก CMS · แนะนำ count-up ตอนเลื่อนมาถึง
- 04 ไม่มีลิงก์; ไม่มี hard line break ในข้อความ
- 07 7 section โครงเดียวกัน (component "section"): ชื่อ + คำอธิบาย + bullet + ภาพ; ไม่มีลิงก์/CTA ในทุก viewport (ยืนยันจากเฟรม T/M) · ลำดับ Visitor → Organizer → Venue → Government → Exhibitor → Commerce → Data Intelligence เหมือนกันทุกจอ · ข้อความ bullet ทั้ง 7 ชุดตรงกับ Desktop ทุกตัว (bullet "Exhibitor Portal" ในดีไซน์มีช่องว่างนำหน้า — ต้อง trim)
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
- [visual] Stats layout 5 / 3+2 / 2+2+1 (99.99% กลาง บน mobile)
- [automate] ข้อความ Summary ตรงดีไซน์; ไม่มีลิงก์
- [automate] Partner carousel: คลิก › / ‹ เลื่อนโลโก้ (desktop); โลโก้ไม่มี href
- [automate] Tablet/Mobile: Partner แสดงเป็นกริด (8 โลโก้ แถวเดียว / 4×2) ไม่มีปุ่มลูกศร ‹ ›
- [visual] Partner grid Tablet 8×1 / Mobile 4×2
- [automate] มี 7 platform section ตามลำดับ Visitor→Data Intelligence แต่ละอันมีหัวข้อ, คำอธิบาย, 4 bullets ตรงดีไซน์
- [automate] ภาพทุกภาพในหน้ามี alt และโหลดสำเร็จ (ไม่ 404; รวมภาพ Data Intelligence)
- [visual] Platform layout ข้อความซ้าย/ภาพขวา (D/T) และบน/ล่าง (M)
- [visual] Platform T/M: ชื่อ platform เต็มความกว้างเหนือ 2 คอลัมน์ (T), พื้นหลัง block สลับเทาอ่อน/ขาว, ภาพกรอบมุมโค้ง, placeholder Data Intelligence ไม่ทำให้ layout ยุบ
- [automate] Platform bullets ไม่มีช่องว่างนำหน้า/ท้าย (เช่น "Exhibitor Portal") และไม่มีปุ่ม/ลิงก์ใน section 07 ทั้ง 3 viewport
- [automate] AI section มีการ์ดตามจำนวนที่ยืนยัน (6 ตาม note) พร้อมหัวข้อ/คำอธิบาย
- [visual] กริดการ์ด AI 3×2 / 3 / 2 คอลัมน์ ความสูงเท่ากัน
- [visual] AI cards Tablet 3+2 (ช่องขวาล่างว่าง) / Mobile 2+2+1 (การ์ดสุดท้ายเต็มความกว้าง); ภาพ Voice AI อยู่เหนือหัวข้อบน T/M
- [automate] ลิงก์ www.palmmind.com (ถ้าทำเป็นลิงก์) ถูกต้อง
- [automate] EXPLORE ชี้ไป URL เว็บ BU3 TECH (เปิด tab ใหม่หรือไม่ — รอยืนยัน)
- [automate] Our Experiences: จำนวนจุด pagination = จำนวนการ์ด; คลิกจุดเลื่อนไปการ์ดนั้น; จุด active เปลี่ยน
- [manual] Swipe การ์ดบน mobile/tablet
- [visual] Our Experiences T/M: การ์ดกลาง + peek การ์ดซ้าย/ขวา, logo badge มุมซ้ายล่างโปสเตอร์, จุด 4 จุด จุดแรก active
- [automate] ลำดับ section บน Tablet/Mobile ตรงกับ Desktop (01→14) ไม่มี section ถูกซ่อน
- [visual] คำอธิบายการ์ดตัด 2 บรรทัดด้วย "…" บน mobile/tablet
- [automate] Certificate แสดงโลโก้ครบและไม่มีลิงก์
- [automate] Navbar Mobile แสดงเฉพาะโลโก้ + ≡ (ไม่มี EN|TH / Get in Touch); Tablet แสดง EN|TH + Get in Touch + ≡
- [automate] ฟอร์ม Mobile เรียงฟิลด์ Name → Company Email → Phone → Your Interest → Your Message → SEND MESSAGE; Tablet 2 คอลัมน์ [Name|Company Email] [Phone|Your Interest]
- [automate] ฟอร์ม: ส่งว่าง → error ที่ Name, Company Email, I'm interested in
- [automate] Company Email รูปแบบผิด → error validation
- [automate] Phone ไม่บังคับ; country code ค่าเริ่ม +66 เปลี่ยนได้
- [automate] Multi-select มี 10 ตัวเลือกตามลำดับ, เลือกหลายข้อได้, ค่าแสดงในช่องถูกต้อง
- [automate] Mobile: bottom sheet เปิด, ปุ่ม "Done (n selected)" นับจำนวนถูก, ✕ ปิด
- [automate] Submit ส่ง POST payload: interests เป็น array, source = หน้านี้ (ดักด้วย page.route)
- [automate] สถานะ Loading (ปุ่ม disable) → Success; จำลอง error API → แสดง Error
- [automate] Footer links ทุกตัวไปปลายทางถูกต้อง (Leadership → #leadership, Milestones → #milestones)
- [automate] ข้อความ footer: ที่อยู่ และ "© 2026 Eventthai. All Rights Reserved."
- [visual] Footer Tablet จัดกลาง 3 คอลัมน์ / Mobile ชิดซ้าย Service เต็มแถว + About|Company 2 คอลัมน์
- [automate] Chat button: เปิดกล่องแชท (D/T) / เต็มจอ (M); ✕ ปิด
- [visual] Visual regression ทั้งหน้า 3 viewport เทียบดีไซน์
- [manual] ตรวจคำสะกด/ข้อความ placeholder ก่อน go-live

นับรวม: 46 checks (automate 33 · manual 3 · visual 10)

## คำถาม/จุดไม่ชัดเจน
1. Data Intelligence Platform ภาพเป็น placeholder ว่าง — จะมีภาพจริงเมื่อใด?
2. AI section: note บอก 6 การ์ด แต่ดีไซน์มี 5 (AI Copilot, Semantic Search, Recommendation, Predictive Analytics, Chatbot & Automation) — การ์ดที่ 6 คืออะไร?
3. ปลายทาง EXPLORE "{{ Web แยก BU3 TECH }}" — URL จริง? เปิด tab ใหม่หรือไม่?
4. ฟิลด์ label ไม่ตรงกัน: "Your Interest" (ฟอร์มหลัก) vs "I'm interested in" (เฟรม state) — ใช้อันไหน? ฟอร์มนี้อยู่ในหน้าเดียวกับ modal หรือเป็นตัวเดียวกัน?
5. คำผิดในดีไซน์: "Project Delevered", "...atfrom", "Term and Conditions" — แก้หรือคงไว้?
6. ทุก platform ใช้หัวข้อย่อย/คำอธิบายเดียวกัน — เป็น placeholder หรือข้อความจริง?
7. Partner บน Mobile: ดีไซน์เป็นกริด 4×2 ครบ 8 โลโก้ ไม่มีลูกศร — ถ้าจำนวนโลโก้จาก CMS เกิน 8 ให้ขึ้นแถวใหม่หรือ swipe? (Dev note มีคำว่า swipe)
8. Certificate: note ระบุ 4 แต่ดีไซน์มี aws PARTNER ด้วย
9. การ์ด Our Experiences คลิกแล้วไปไหน (TBD); สถานที่/วันที่บนการ์ดไม่เห็นในดีไซน์; Careers ยังไม่มีหน้า (TBD)
10. ข้อความ success/error ของฟอร์ม และข้อความ validation ไม่มีในดีไซน์; ฉบับภาษาไทย (TH) ไม่มีในดีไซน์
11. www.palmmind.com ในภาพ AI เป็นลิงก์หรือแค่ข้อความในภาพ?
12. Floating Chat Button [15] ไม่ปรากฏในเฟรม Tablet และ Mobile — ต้องแสดงบน T/M หรือไม่ และตำแหน่งใด?
13. AI cards บน Tablet แถวล่างมี 2 การ์ดเหลือช่องว่างขวา — ตั้งใจให้ชิดซ้าย หรือควรจัดกลาง/รอการ์ดที่ 6?
14. คำอธิบายใต้หัวข้อย่อยของ platform ในดีไซน์ T/M ใช้สีสลับ (Organizer/Government/Commerce = เทา, Venue/Exhibitor/Data Intelligence = เข้ม) — ตั้งใจหรือ inconsistency? ควรใช้สีเดียว?

## บันทึกการปรับปรุง (2026-12-01)
- อ่านซ้ำที่ความละเอียดเต็ม: เฟรม Tablet ทั้งเฟรม (tiles `tmp/solution-tech/refine/t0–t7`) และเฟรม Mobile ทั้งเฟรม (`mo0–mo10`)
- เขียนส่วน "ความต่างระหว่าง Desktop / Tablet / Mobile" ใหม่เป็นตาราง map Dev Notes 01–15 กับ Tablet/Mobile (ลำดับ, กริด vs carousel, การซ่อน, label)
- แก้ไข: Stats Mobile = 2+2+1; Partner T/M = กริด (8×1 / 4×2) ไม่มีลูกศร; AI cards T = 3+2, M = 2+2+1 (5 การ์ดทุกจอ); Navbar Mobile ไม่มี EN|TH/Get in Touch; Footer Mobile ชิดซ้าย (Service เต็มแถว + About|Company); Certificate Mobile หัวข้อกลางบน โลโก้ 5 ตัวแถวเดียว; ฟอร์ม T 2 คอลัมน์ / M คอลัมน์เดียว ลำดับฟิลด์ยืนยันแล้ว
- คำถามที่ปรับ: #7 (Partner T/M) — ยืนยันว่าดีไซน์เป็นกริดไม่มีลูกศร เหลือคำถามเรื่องโลโก้เกิน 8/swipe
- คำถามใหม่: #12 Chat button ไม่ปรากฏในเฟรม T/M; #13 AI cards Tablet แถวล่างเหลือช่องว่าง
- เพิ่ม check 7 รายการ (automate 4, visual 4, ลบ manual 1 "Mobile swipe partner carousel") → รวม 44 checks: automate 32 · manual 3 · visual 9
- รอบ 2 (2026-12-01):
  - อ่านซ้ำ section 07 (Platforms ×7) บน Tablet (`t2`, `t3`) และ Mobile (`mo3`, `mo4`, `mo5`) เทียบ Desktop
  - แก้แถว 07 ในตาราง D/T/M: T = ชื่อเต็มความกว้าง + 2 คอลัมน์ (ข้อความ | ภาพมุมโค้ง gradient), M = คอลัมน์เดียว ภาพต่อจาก bullet; พื้นหลังสลับเทา/ขาว; ไม่มี CTA; Data Intelligence placeholder ว่าง (bullets ครบ 4)
  - Dev Note 07: ยืนยันลำดับ 7 platform, ข้อความ bullet ตรง Desktop, ไม่มีลิงก์; พบช่องว่างนำหน้า "Exhibitor Portal"
  - คำถามใหม่: #14 สีคำอธิบาย platform สลับเทา/เข้ม; คำถาม #1 และ #6 ยังคงอยู่ (T/M ใช้ข้อความเดียวกันทุก platform และ placeholder ว่างเช่นกัน)
  - เพิ่ม check 2 รายการ (automate 1, visual 1) → รวม 46 checks: automate 33 · manual 3 · visual 10
