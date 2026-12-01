# Our Solution: EVP Media

> ที่มา: Figma export `figma/solution-media.png` (12456×16886 px) · ยังไม่มี URL จริง · ข้อความ UI คัดลอกตามดีไซน์ (รวมคำสะกดผิด/placeholder ในดีไซน์ เช่น "Loerem ipsum", "NAMENAME", "Term and Conditions")
> วิธีอ่าน: Desktop อ่านครบทุก tile ที่สเกล ~1:1 รวม Dev Notes 01–13; Tablet/Mobile อ่านจาก tile ซูม (บางส่วนช่วงกลางหน้า เช่น Our Experiences บน mobile และ footer ส่วนล่างของ mobile อ่านไม่ครบ — สรุปจากภาพรวม); เฟรม state "Get in Touch · Your Interest" และเฟรม component "Our Media" (3 ขนาด) อ่านครบ

## ภาพรวม
- จุดประสงค์: หน้า Solution ของ **EVENTPASS MEDIA** ใต้เมนู "Solution for Event" นำเสนอสถิติสื่อ, Media Portal, ลูกค้า, บริการ 3 ประเภท (Content / Influencer / Marketing), ช่องสื่อในเครือ 10 ช่องพร้อมยอดผู้ติดตามแต่ละแพลตฟอร์ม, ผลงาน และฟอร์มติดต่อ (Your Interest แบบ single select เฉพาะบริการ Media)
- เฟรมที่พบ:
  - **Desktop – 1512 px** พร้อม Dev Notes 01–13 ทางซ้าย
  - **Mobile – 390 px** (จอ iPhone, URL `eventthai.com`)
  - **Tablet – 834 px** (iPad Safari, URL `eventthai.com`)
  - เฟรม state: "Media · Get in Touch · Your Interest — Form opened from EVP Media page — dropdown shows Media solutions only" (Desktop dropdown เปิด / Mobile bottom sheet / Tablet dropdown เปิด)
  - เฟรม component "Our Media" แยก 3 ขนาด (Desktop กริด 5×2, Tablet กริด 3 คอลัมน์, Mobile carousel)

## โครงสร้างหน้า (บน→ล่าง)
1. **Navbar (sticky top)** [01] — โลโก้ "EVENTPASS GROUP / PASSION FOR EVENTS"; Home · About Us · **Solution for Event ▾** (active สีส้ม) · Contact Us; "EN | TH"; ปุ่ม "Get in Touch"
2. **Hero banner** [02] — ภาพเดียว: "EVENTPASS MEDIA" / "Media for every Event and Lifestyle" + ภาพผู้หญิงใส่หูฟัง โลโก้ช่องสื่อ (SPICE, รู้ยัง, FYI, สามสี่ย่าน, E.V.P, eventpass Ticket) ไอคอน Facebook/IG/TikTok (ข้อความอยู่ในภาพ) ไม่มีลิงก์ ใส่ alt
3. **Stats** [03] (TotalQTY × 4): "10M+ Total Follower" · "2.3B+ Total View" · "497M+ Total Reach" · "51M+ Total Engagement"
4. **Summary / Media Portal** [04] — หัวข้อ "Media Portal อันดับ 1 ของอีเว้นท์แพลตฟอร์ม"; "ยกระดับธุรกิจของคุณด้วยบริการสื่อออนไลน์ที่เข้าถึงกลุ่มลูกค้าจำนวนมาก เชื่อมโยงข่าวสารของคุณให้ไปสู่กลุ่มเป้าหมายได้อย่างมีประสิทธิภาพ" + ภาพ mockup มือถือ (TikTok/IG/Facebook ของ Eventpass) ไม่มีลิงก์
5. **Our Trusted Customers** [05] (dev note เรียก "Our Trust Partner") — "Our Trusted Customers" / "Building Trust, Creating Success Together"; logo carousel ‹ › : Grab Food, AIS, AnyMind, AP, BEAUTRIUM, KFC, ICONSIAM, JBL
6. **Our Services** [06] — การ์ด 3 ใบ (ข้อความ + ภาพประกอบ):
   - CONTENT SERVICE — "Transforming Events into Engaging Stories" / "ให้บริการสร้างคอนเทนต์ที่มีคุณภาพสำหรับแบรนด์ที่ต้องการเพิ่มการมีส่วนร่วม และสร้างความประทับใจให้กับผู้ติดตาม" (ภาพมีแท็ก "#FoodFest #Contents")
   - INFLUENCER CONNECT — "Create influence that reaches every target audience" / "ให้บริการในการจัดหา Influencer / HOL/ UGC ให้เหมาะสมกับแบรนด์ เพื่อเชื่อมต่อแบรนด์ของคุณสู่กลุ่มเป้าหมายอย่างมีประสิทธิภาพ" (ภาพ: Selected, Influencer Connect: Skincare Lover / 20-30 Female Target / 50K+ Followers)
   - MARKETING SOLUTION — "We are the solution that makes your brand success" / "บริการที่ช่วยแก้ปัญหาและสร้างกลยุทธ์การตลาดแบบครบ วงจร เพื่อขับเคลื่อนธุรกิจของคุณให้เติบโตอย่างมีทิศทาง" (ภาพ dashboard: Reach 245K +62%, Channel Performance, Audience Growth 12.5K +35%, Top Content, 3.6%, "View Campaign Report" — อยู่ในภาพ)
7. **Our Media (channels)** [07] — "Our Media" / "All Your Interests through Unique Perspectives." การ์ดช่อง 10 ใบ (โลโก้ + ชื่อ + คำอธิบาย + ปุ่มแพลตฟอร์มพร้อมยอด ↗):
   | # | ช่อง | คำอธิบาย | FB | IG | TikTok |
   |---|---|---|---|---|---|
   | 1 | Eventpass | อัปเดตอีเว้นท์ก่อนใคร ออกไปใช้ชีวิตในแบบคุณ | 4.2M | 694K | 309K |
   | 2 | รู้ยัง | เพื่อนรักนักช็อป | 2.1M | 407K | 54.8K |
   | 3 | ชอบเชียงใหม่ | ใคร ๆ ก็ 'ชอบเชียงใหม่' | 74K | 12K | 16.8K |
   | 4 | Spice | Spice Up Your Lifestyle | 1.1M | 19.5K | 12.7K |
   | 5 | ไปเที่ยวกันมั้ย by Eventpass | เพจรวมโปรเที่ยวราคาดี ดีลแรงคุ้มครบจบ | 445K | 11.8K | – |
   | 6 | สามสี่ย่าน | ค้นพบมุมมองใหม่ หลงใหลเสน่ห์เมืองเก่า | 360 | 24.6K | 52.6K |
   | 7 | เที่ยวง่ายใกล้กรุง by EventPass | พาหนีความวุ่นวายออกไปใช้ชีวิต กิน เที่ยว อีเว้นท์ใกล้กรุง | 73.2K | 936K | 2.48K |
   | 8 | Eventpass ticket | Best Online Event Ticketing Platform | 430K | 811 | 16.8K |
   | 9 | อีเว้นท์ไทย | พาคุณออกไปสัมผัสเสน่ห์ชุมชน | 575K | 43 | – |
   | 10 | E.V.P live | Entertainment - Vibe - People | 39 | 44 | 18 |
8. **Media highlight banner** [08] — พื้นครีม ภาพ collage โพสต์อีเว้นท์ไทย ("#recap๒๐๒๕ 10 ชุมชนทั่วไทย 'ที่เราไปแล้วชอบ'", "ตลาดน้ำขวัญเรีย", "ตลาดมัง… ถนนคนเดิน…", "ตำนานยุค 90s ย้อนวันวาน…", "…ข่อย …มาร์เก็ต") ภาพเต็มความกว้าง ไม่มีลิงก์
9. **Our Experiences** [09] — carousel การ์ด: โปสเตอร์ + โลโก้ + ชื่อ "บ้านถวาย" + แท็ก "Event & Lifestyle Platform" ×2 + "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966"; การ์ดขวาเป็น placeholder เทา; จุด pagination 4 จุด. Tablet เห็นแถวสถานที่/วันที่ "Loerem ipsum" และชื่อ "NAMENAME"
10. **Eventpass Support** [10] — "Eventpass Support" / "Questions? We are here to help you with all things Eventpass." ปุ่ม "Contact Us" (ไอคอนแชท)
11. **Get in Touch (form)** [11] — "A complete solution for your events" / "We bring together creativity, technology, media, and innovation to create meaningful experiences, connect people, and empower businesses through a complete ecosystem of solutions."; ฟอร์ม "Get in Touch": Name* (Your name), Company Email* (Your company email), Phone (+66 ▾ | Your phone), Your Interest* (Select an option ▾), Your Message (Your message...), ปุ่ม "SEND MESSAGE"
12. **Footer** [12] — โลโก้; "Eventthai Co., Ltd." "47/313 Popular Road, Ban Mai Subdistrict, Pak Kret District, Nonthaburi 11120"; Service: Eventpass Platform / Eventpass Service / Eventpass Media / Eventpass Tech; About: Eventpass Group / Leadership / Milestones; Company: Contact Us / Careers; "Cookies Policy | Term and Conditions | Privacy Policy"; "© 2026 Eventthai. All Rights Reserved."
13. **Floating Chat Button** [13] — ไอคอนแชทลอยมุมขวา (เริ่มเห็นข้าง Stats)

Anchor ที่ระบุ: `#leadership`, `#milestones` (หน้า About Us) — ไม่พบ anchor/id ของ section ในหน้านี้

## องค์ประกอบที่โต้ตอบได้
| องค์ประกอบ | การกระทำ → ผล (ตาม Dev Notes) |
|---|---|
| Logo / Home | → Desktop/ Homepage |
| Solution for Event | → เปิด Mega menu → EVP Platform / Service / Media / Tech |
| About Us / Contact Us (nav) | → หน้าของตัวเอง |
| EN \| TH | → สลับภาษาหน้าเดิม |
| Get in Touch (nav) | → เปิด Modal: Get in touch |
| ≡ (tablet/mobile) | → Tablet/Mobile Menu - Default |
| Customers ‹ › | → เลื่อนโลโก้; swipe บน mobile; โลโก้ไม่มีลิงก์ |
| การ์ดบริการ 3 ใบ | ไม่มีลิงก์ระบุ |
| การ์ดช่อง Our Media (ปุ่มแพลตฟอร์ม ↗) | → เปิดเพจโซเชียลของช่องนั้น (แท็บใหม่) — รอ URL |
| Our Media (mobile) | carousel 10 จุด pagination (เลื่อน/swipe) |
| การ์ด Our Experiences (แนะนำ) | → เปิดหน้า/ popup รายละเอียดงาน — TBD |
| จุด pagination (Experiences) | → เลื่อนไปการ์ดนั้น |
| Contact Us (Support) | → เปิด Modal: Get in touch |
| Your Interest | SINGLE select ป้าย "MEDIA FOR EVENT": Content Service ("Turn your event into engaging stories — photo, video & social content") · Influencer Connect ("Reach every target audience with matched influencers & KOLs") · Marketing Solution ("End-to-end campaigns that make your brand stand out") · (เส้นคั่น) Other Eventpass Solutions ("Platform, Service or Tech for Event") · General Inquiry ("Not sure yet? Tell us what you need") — dev note เขียน "Other" |
| Phone country code | dropdown ค่าเริ่ม +66 |
| SEND MESSAGE | → POST form (ส่ง source = หน้านี้) → สถานะส่งสำเร็จ; สถานะ Default → Filled → (Error / Loading) → Success |
| Footer links | Logo → Homepage; Eventpass Platform/Service/Media/Tech → EVP ของแต่ละตัว; Eventpass Group → About Us (บนสุด); Leadership/Milestones → About Us #leadership / #milestones; Contact Us → Contact Us; Careers → ยังไม่มีหน้า (TBD); Cookies/Terms/Privacy → หน้า policy แต่ละหน้า |
| Chat Button | กด → Desktop/Tablet: กล่องแชทเหนือปุ่ม · Mobile: แชทเต็มจอ; ✕ → ปิดแชท |

Validation: Required = Name, Company Email (validate อีเมล), Your Interest — ไม่มีข้อความ error/success ในดีไซน์; dropdown เปิดแล้วขอบช่องเป็นสีส้ม ลูกศร ▴, รายการ hover/selected พื้นเทาอ่อน

## ความต่างระหว่าง Desktop / Tablet / Mobile
- Navbar: Desktop เมนูเต็ม; Tablet = โลโก้ + EN|TH + Get in Touch + ≡; Mobile = โลโก้ + ≡
- Hero: ภาพแยกตามจอ (ไม่มีขนาดระบุใน dev note หน้านี้ ต่างจาก Tech)
- Stats: Desktop/Tablet 1 แถว 4 ช่อง; Mobile กริด 2×2 (note: "Tablet: แถวเดียว/2 แถว")
- Media Portal: Desktop/Tablet ข้อความซ้าย ภาพขวา; Mobile ข้อความบน ภาพล่าง; ห้าม hard line break
- Customers: Desktop มีลูกศร; Tablet 1 แถว 8 โลโก้ไม่มีลูกศร; Mobile กริด 4×2 ไม่มีลูกศร (note บอก swipe บน mobile — ขัดกัน)
- Services: Tablet/Mobile ข้อความด้านบน + ภาพด้านล่าง (การ์ดเต็มความกว้าง)
- Our Media: Desktop 5×2 · Tablet 3 คอลัมน์ (แถวสุดท้าย E.V.P live กลาง) · Mobile carousel การ์ดละ 1 ใบ (เห็นขอบใบถัดไป) + จุด 10 จุด (จุด active เป็นแถบไล่สี)
- Highlight banner: ย่อตามจอ
- Our Experiences: Tablet/Mobile การ์ดแนวตั้ง โลโก้เป็น badge บนโปสเตอร์ คำอธิบายตัด 2 บรรทัด (…) swipe ได้
- Form: Desktop ข้อความซ้าย ฟอร์มขวา คอลัมน์เดียว; Tablet ฟอร์ม 2 คอลัมน์ (Name|Company Email, Phone|Your Interest, Message เต็มแถว); Mobile คอลัมน์เดียว dropdown เป็น bottom sheet หัว "Your Interest / MEDIA FOR EVENT" มี ✕ (ไม่มีปุ่ม Done — เป็น single select)
- Footer: Desktop/Footer · Tablet/Footer (จัดกลาง ลิงก์ 3 คอลัมน์) · M/Footer (ซ้อนแนวตั้ง); **Tablet/Mobile ลำดับ Service เป็น Platform, Media, Service, Tech** ต่างจาก Desktop (Platform, Service, Media, Tech)

## Dev Notes / กติกาที่ระบุในดีไซน์
- 01 Navbar/ Desktop variant Active=Solution; Tablet/Mobile: Navbar/ Tablet, Navbar/ Mobile
- 02 ภาพเดียว ไม่มีลิงก์ · ใส่ alt text; ภาพแยกตามจอ: Desktop 1512×679 · Tablet 834×375 · Mobile 390×206
- 03 ตัวเลข + label ดึงจาก CMS · แนะนำ count-up ตอนเลื่อนมาถึง · Mobile: กริด 2 คอลัมน์ · Tablet: แถวเดียว/2 แถว
- 04 หัวข้อ + คำอธิบาย + ภาพประกอบ ไม่มีลิงก์ · Desktop/Tablet: ข้อความซ้าย ภาพขวา · Mobile: ข้อความบน ภาพล่าง · ลบ hard line break
- 05 Logo carousel มีลูกศร ‹ › · swipe บน mobile · โลโก้ไม่มีลิงก์ · Tablet/Mobile: กริดโลโก้ขึ้นแถวใหม่ ไม่มีลูกศร
- 06 การ์ดบริการ 3 ใบ: Content Service / Influencer Connect / Marketing Solution · Tablet/Mobile: ข้อความจริงด้านบน + ภาพประกอบด้านล่าง
- 07 การ์ดช่อง → เปิดเพจโซเชียลของช่องนั้น (แท็บใหม่) — รอ URL
- 08 ภาพเต็มความกว้าง 1:1
- 09 Carousel การ์ดงาน (โปสเตอร์ + โลโก้สปอนเซอร์ + ชื่อ + แท็ก + คำอธิบาย + สถานที่/วันที่); Mobile/Tablet การ์ดแนวตั้ง badge, ตัด 2 บรรทัด, swipe; จุด pagination = ตำแหน่งการ์ด
- 10 แถบ CTA พื้นสีไล่ระดับ; Contact Us → เปิด Modal: Get in touch
- 11 Required: Name, Company Email (validate อีเมล), Your Interest; Your Interest (single select, ป้าย MEDIA FOR EVENT): Content Service / Influencer Connect / Marketing Solution / Other / General Inquiry; Mobile: bottom sheet · Tablet: ฟอร์ม 2 คอลัมน์; สถานะ Default → Filled → (Error / Loading) → Success; Send Message → POST form (source = หน้านี้)
- 12 Footer component + ลิงก์ (ดูตาราง)
- 13 Component: Chat Button (Device × State)

## สิ่งที่ทดสอบได้
- [automate] Navbar sticky หลัง scroll ทั้ง 3 viewport (1512/834/390)
- [automate] "Solution for Event" อยู่สถานะ active; เปิด mega menu มี EVP Platform / Service / Media / Tech
- [automate] Logo → Homepage; About Us / Contact Us → หน้าที่ถูกต้อง
- [automate] EN/TH สลับภาษาโดยอยู่หน้าเดิม
- [automate] "Get in Touch" (nav) และ "Contact Us" (Support) เปิด modal Get in touch
- [automate] Tablet/Mobile: ไม่มีเมนูเต็ม, ≡ เปิด Tablet/Mobile Menu
- [automate] Hero image มี alt ไม่ว่าง ไม่เป็นลิงก์ และโหลดภาพตามขนาดจอ (1512×679 / 834×375 / 390×206)
- [automate] Stats แสดง 4 รายการ (10M+ Total Follower, 2.3B+ Total View, 497M+ Total Reach, 51M+ Total Engagement) ตรง CMS
- [manual] Count-up เมื่อเลื่อนมาถึง (ถ้าทำ)
- [visual] Stats 4 ช่อง (D/T) / 2×2 (M)
- [automate] Media Portal ข้อความตรงดีไซน์ ไม่มีลิงก์
- [automate] Customers: 8 โลโก้ตามลำดับ, ไม่มี href, คลิก › / ‹ เลื่อน (desktop); tablet/mobile ไม่มีลูกศร
- [manual] Swipe โลโก้บน mobile (ถ้ายืนยันว่ามี)
- [automate] Our Services มี 3 การ์ดตามลำดับ พร้อมหัวข้อ/หัวข้อรอง/คำอธิบายตรงดีไซน์
- [visual] Services layout ข้อความบน/ภาพล่าง บน tablet/mobile
- [automate] Our Media มี 10 การ์ดตามลำดับ ชื่อ/คำอธิบาย/ยอดแต่ละแพลตฟอร์มตรงตาราง; ช่อง 5 และ 9 ไม่มี TikTok
- [automate] ปุ่มแพลตฟอร์มทุกปุ่มมี href ไป FB/IG/TikTok ของช่องนั้น และ `target="_blank"` (+ rel="noopener")
- [automate] Mobile Our Media: จุด pagination 10 จุด; คลิก/เลื่อนแล้วจุด active เปลี่ยน
- [visual] Our Media กริด 5×2 / 3 คอลัมน์ / carousel
- [automate] ภาพทุกภาพมี alt และโหลดสำเร็จ (ไม่ 404) รวม highlight banner
- [automate] Our Experiences: จำนวนจุด = จำนวนการ์ด; คลิกจุดเลื่อนไปการ์ดนั้น; active เปลี่ยน
- [manual] Swipe การ์ด Experiences บน mobile/tablet
- [visual] คำอธิบายการ์ดตัด 2 บรรทัด "…" บน mobile/tablet
- [automate] ฟอร์ม: ส่งว่าง → error ที่ Name, Company Email, Your Interest; Phone/Message ไม่บังคับ
- [automate] Company Email รูปแบบผิด → error validation
- [automate] Country code ค่าเริ่ม +66 เปลี่ยนได้
- [automate] Your Interest มี 5 ตัวเลือกตามลำดับ (พร้อมคำอธิบาย) หัว "MEDIA FOR EVENT", เลือกได้ 1 ค่า ค่าแสดงในช่องถูกต้อง; ไม่มีตัวเลือก Tech/Platform เฉพาะ
- [automate] Mobile: เปิดเป็น bottom sheet, เลือกแล้วปิด/✕ ปิด
- [visual] Tablet ฟอร์ม 2 คอลัมน์; dropdown เปิดขอบส้ม
- [automate] Submit POST payload: interest เป็นค่าเดียว (string), source = หน้า EVP Media (ดักด้วย page.route)
- [automate] สถานะ Loading (ปุ่ม disable) → Success; จำลอง API error → แสดง Error
- [automate] Footer links ทุกตัวไปปลายทางถูกต้อง (Leadership → #leadership, Milestones → #milestones)
- [automate] Footer ข้อความที่อยู่ และ "© 2026 Eventthai. All Rights Reserved."
- [automate] ลำดับลิงก์ Service ใน footer ตามแต่ละ viewport (ยืนยันก่อน — ดูคำถาม)
- [automate] Chat button: เปิดกล่องแชท (D/T) / เต็มจอ (M); ✕ ปิด
- [visual] Visual regression ทั้งหน้า 3 viewport
- [manual] ตรวจข้อความ placeholder (Lorem Ipsum, Loerem ipsum, NAMENAME) ถูกแทนก่อน go-live

นับรวม: 37 checks

## คำถาม/จุดไม่ชัดเจน
1. URL โซเชียลของ 10 ช่อง Our Media "รอ URL" — ยอดผู้ติดตามดึงจาก CMS/API หรือ hardcode? อัปเดตบ่อยแค่ไหน?
2. Our Experiences ยังเป็น placeholder (Lorem Ipsum, "Loerem ipsum", "NAMENAME", การ์ดเทา, แท็กซ้ำ "Event & Lifestyle Platform" ×2) — เนื้อหาจริง? การ์ดคลิกไปไหน (TBD)?
3. Your Interest: dev note เขียน "Other" แต่ดีไซน์เป็น "Other Eventpass Solutions" — ใช้ label/ค่า value ใด? เลือก Other แล้วมีฟิลด์เพิ่มหรือไม่?
4. ลำดับลิงก์ Service ใน footer ต่างกัน (Desktop: Platform, Service, Media, Tech · Tablet/Mobile: Platform, Media, Service, Tech) — ตั้งใจหรือผิดพลาด?
5. Customers บน mobile: note บอกทั้ง "swipe บน mobile" และ "กริด ไม่มีลูกศร" — ดีไซน์เป็นกริด 4×2; ชื่อ section "Our Trust Partner" (note) vs "Our Trusted Customers" (UI)
6. Stats tablet: note "แถวเดียว/2 แถว" ไม่ชัด — ดีไซน์เป็นแถวเดียว 4 ช่อง
7. Dev note 08 "ภาพเต็มความกว้าง 1:1" — 1:1 หมายถึงอัตราส่วนภาพหรือสเกล? ภาพ banner ในดีไซน์ไม่ใช่สี่เหลี่ยมจัตุรัส
8. การ์ดบริการ 3 ใบ และ highlight banner ไม่มีลิงก์ — ต้องการ CTA (เช่น เปิดฟอร์มพร้อม preselect Interest) หรือไม่?
9. ข้อความ success/error ของฟอร์มและข้อความ validation ไม่มีในดีไซน์; ฉบับภาษาไทย (TH) ไม่มีในดีไซน์ (หน้านี้ผสมไทย/อังกฤษอยู่แล้ว)
10. "Term and Conditions" สะกดตามดีไซน์ — ควรเป็น "Terms and Conditions"?
