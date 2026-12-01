# Home

## ภาพรวม
- หน้าแรก (Homepage) ของเว็บไซต์องค์กร EVENTPASS GROUP (โปรเจกต์ "Web Companny" / EVP Group Corporate Website) แนะนำกลุ่มบริษัท ตัวเลขผลงาน 4 BU (Platform / Service / Media / Tech) โซลูชัน ลูกค้า พาร์ทเนอร์ และฟอร์มติดต่อ
- ไฟล์ดีไซน์: `figma/home.png` (12474×9914 px) ประกอบด้วย
  - กล่อง **Dev Notes · Homepage** (ซ้ายสุด, 12 หัวข้อ)
  - **Desktop (EN)** กว้างประมาณ 1512 px (Dev Note ระบุภาพ hero Desktop 1512×679)
  - **Mobile (EN)** กว้างประมาณ 390 px (มี status bar 9:41, URL `eventthai.com`)
  - **Tablet (EN)** กว้างประมาณ 834 px (status bar iPad "9:41 AM Mon Jul 06", URL `eventthai.com`)
  - **Desktop (TH)** กว้างประมาณ 1512 px — เวอร์ชันภาษาไทยของหน้าเดียวกัน
- ความกว้างวัดจากภาพ export (อัตราส่วนตรงกับขนาดที่ Dev Note ระบุ: 1512 / 834 / 390)

## โครงสร้างหน้า (บน→ล่าง, อ้างอิง Desktop EN)
1. **Navbar (sticky top)**
   - โลโก้ "EVENTPASS GROUP" + tagline "PASSION FOR EVENTS" → Homepage
   - เมนู: `Home` (active, สีส้ม/ไล่สี) · `About Us` · `Solution for Event` (มีไอคอน ˅ dropdown) · `Contact Us`
   - สลับภาษา `EN | TH` (ภาษาปัจจุบันเป็นสีไล่)
   - ปุ่ม `Get in Touch` (pill ไล่สีส้ม→ฟ้า→เขียว)
   - TH: `หน้าแรก` · `เกี่ยวกับเรา` · `โซลูชันของเรา ˅` · `ติดต่อเรา` · ปุ่ม `ปรึกษาเรา`
2. **Hero banner** (ภาพเดียว ข้อความอยู่ในภาพ)
   - "PASSION FOR EVENTS"
   - "เบื้องหลังทุกความสำเร็จของงาน คือทีมงานที่ทุ่มเท ตั้งแต่ก่อนเริ่มงานจนจบงาน ด้วยความหลงใหลและใส่ใจในทุกรายละเอียด"
   - "Our people and technology power every moment — before, during, and after the event."
   - ภาพคนทำงาน + โลโก้ EVENTPASS GROUP และไอคอนแอป
3. **Stats (4 ช่อง)**: `15M+` Attendees Served · `12+` Years of Operations · `800+` Happy Clients · `10M+` Total Followers
   - TH: ผู้เข้าร่วมงาน · ปีแห่งการดำเนินงาน · ลูกค้าที่ไว้วางใจ · ผู้ติดตามทั้งหมด
4. **At EVENTPASS GROUP** (TH: "ที่ EVENTPASS GROUP")
   - "We provide everything your event needs—from technology to management, media to platforms. Our ecosystem-driven approach ensures seamless solutions tailored to every event and lifestyle."
   - ภาพ ecosystem วงกลม: ศูนย์กลาง EVENTPASS GROUP ล้อมด้วย PLATFORM / SERVICE / MEDIA / TECH + ไอคอนเล็ก
   - **BU cards 4 ใบ** แต่ละใบ: โลโก้ + คำอธิบาย + ปุ่ม `EXPLORE >`
     - EVENTPASS PLATFORM — "All in one Solution for all your Event Need" → EVP Platform
     - EVENTPASS SERVICE — "The Expert in Full Range of Event Service Technologies" → EVP Service
     - EVENTPASS MEDIA — "Media for every Event and Lifestyle" → EVP Media
     - EVENTPASS TECH — "One platform, Endless experiences" → EVP Tech
5. **Our Solution for Event** (TH: "โซลูชันสำหรับงานอีเว้นท์")
   - Tabs: `Platform` (active) · `Media` · `Service` · `Tech`
   - Banner (Platform): โลโก้ EVENTPASS PLATFORM, "ยกระดับธุรกิจของคุณด้วยบริการจาก", "Eventpass Utility Lifestyle Platform", "ที่เชื่อมต่อประสบการณ์โลกออนไลน์ กับออฟไลน์แบบไม่สะดุด แอปพลิเคชันที่มีฟีเจอร์ครบครันที่ช่วยให้ธุรกิจอีเว้นท์ ร้านค้า สถานที่จัดงาน ปิดยอดขายและเพิ่มช่องทางการสื่อสาร การมองเห็นให้ธุรกิจได้อย่างมีประสิทธิภาพ"
   - Chips: Eventpass Application · Eventpass Ticket · Eventpass Passport · Eventpass Travel (ไม่ระบุว่าคลิกได้)
   - ปุ่ม `EXPLORE >` → หน้า EVP ของ tab ที่เลือก
   - ภาพประกอบ: ข้อความ "โหลดเลย! Eventpass" + badge "App Store" / "Google Play" (ไม่ระบุว่าเป็นลิงก์)
   - Pagination dots 4 จุด (carousel)
6. **Our Trust Customer** (TH: "ลูกค้าที่ไว้วางใจเรา")
   - Tabs: `Government and NPO` · `Corporate` · `Brands` (active ในดีไซน์) · `Organizer`
   - กริดโลโก้ 9×4 (เช่น UNIQLO, EMPORIUM, SIAM CENTER, IKEA, Shopee, ICONSIAM, ROBINSON, dtac 5G, KFC, Lazada, L'ORÉAL, NIVEA, Big C ฯลฯ)
7. **Eventpass Support** (แถบไล่สี)
   - "Eventpass Support" / "Questions? We are here to help you with all things Eventpass."
   - ปุ่ม `Contact Us` (ไอคอนแชท) → เปิด Modal: Get in touch
8. **Our Trust Partner** (TH: "พันธมิตรที่ไว้วางใจเรา")
   - "THE TRUST OF OUR PARTNERS IS KEY" / "This is the network where we grow together."
   - Logo carousel 8 โลโก้ (ตราหน่วยงาน, DITP, Grab Food, AIS, TEA, POP MART, House of EMILY, SWATCAT) + ลูกศร `<` `>`
9. **A complete solution for your events + Get in Touch form**
   - ซ้าย: "A complete solution for your events" / "We bring together creativity, technology, media, and innovation to create meaningful experiences, connect people, and empower businesses through a complete ecosystem of solutions."
   - TH ซ้าย: "โซลูชันครบวงจร สำหรับงานอีเว้นท์ของคุณ" / "ทีมงานของเราพร้อมให้คำปรึกษาตั้งแต่การวางแผน การลงทะเบียน ไปจนถึงการวัดผลหลังจบงาน กรอกข้อมูลแล้วเราจะติดต่อกลับโดยเร็วที่สุด"
   - ขวา: ฟอร์ม "Get in Touch" (ดูหัวข้อถัดไป)
10. **Footer**
    - โลโก้ EVENTPASS GROUP / PASSION FOR EVENTS
    - "Eventthai Co., Ltd." / "47/313 Popular Road, Ban Mai Subdistrict, Pak Kret District, Nonthaburi 11120"
    - TH: "บริษัท อีเว้นท์ไทย จำกัด" / "47/313 อาคารไคตัค ชั้น 5 ถนนป๊อปปูล่า ต.บ้านใหม่ อ.ปากเกร็ด จ.นนทบุรี 11120"
    - คอลัมน์ **Service**: Eventpass Platform · Eventpass Service · Eventpass Media · Eventpass Tech
    - คอลัมน์ **About**: Eventpass Group · Leadership · Milestones (TH: Eventpass Group · ผู้บริหาร · เส้นทางความสำเร็จ)
    - คอลัมน์ **Company**: Contact Us · Careers (TH: ติดต่อเรา · ร่วมงานกับเรา)
    - แถบล่าง: `Cookies Policy | Term and Conditions | Privacy Policy` · "© 2026 Eventthai. All Rights Reserved." (บน Desktop ถูก cookie bar บัง อ่านจาก Mobile)
11. **Floating Chat Button** — วงกลมส้มไอคอนแชท มุมขวา
12. **Floating Cookie Bar** (first visit)
    - EN: "We value your privacy" / "We use cookies to keep our website working, remember your language and, with your permission, understand how our website is used and show you relevant Eventpass content." / ลิงก์ `Read our Cookies Policy` / ปุ่ม `Cookie Settings` · `Reject all` · `Accept all`
    - TH: "เว็บไซต์นี้ใช้คุกกี้เพื่อปรับปรุงประสบการณ์การใช้งานให้ดียิ่งขึ้น การใช้งานเว็บไซต์ต่อถือว่าคุณรับทราบ อ่านเพิ่มเติมได้ที่ นโยบายความเป็นส่วนตัว และ นโยบายคุกกี้" / ปุ่ม `ยอมรับ` เท่านั้น

## องค์ประกอบที่โต้ตอบได้
| องค์ประกอบ | การทำงาน/ปลายทาง |
|---|---|
| Logo (navbar/footer) | → Homepage |
| `Home` | หน้าปัจจุบัน (active state) |
| `Solution for Event ˅` | เปิด Mega menu (Desktop/ Homepage - Sub Menu) → EVP Platform / Service / Media / Tech |
| `About Us` | → หน้า About Us |
| `Contact Us` (nav) | → หน้า Contact Us |
| `EN \| TH` | สลับภาษาหน้าเดิม (Homepage ↔ Homepage (TH)) |
| `Get in Touch` (nav) | เปิด Modal: Get in touch |
| ☰ (tablet/mobile) | เปิด Tablet/Mobile Menu - Default |
| `EXPLORE` ×4 (BU cards) | → EVP Platform / EVP Service / EVP Media / EVP Tech |
| Solution tabs Platform/Media/Service/Tech | เปลี่ยน banner ในสไลด์ (ไม่เปลี่ยนหน้า) |
| Pagination dots (Solution) | carousel, swipe ได้บน mobile |
| `EXPLORE` ใน banner | → หน้า EVP ของ tab ที่เลือก |
| Customer tabs | filter กริดโลโก้ (โลโก้ไม่มีลิงก์) |
| `Contact Us` (Support) | เปิด Modal: Get in touch |
| Partner `<` `>` | เลื่อนทีละชุด, swipe บน mobile (โลโก้ไม่มีลิงก์) |
| Footer Service links | → EVP Platform / Service / Media / Tech |
| Footer Eventpass Group | → About Us (บนสุด) |
| Footer Leadership / Milestones | → About Us → scroll ไป section นั้น |
| Footer Contact Us | → หน้า Contact Us |
| Footer Careers | ยังไม่มีหน้า (TBD) |
| Cookies Policy / Term and Conditions / Privacy Policy | → หน้า policy แต่ละหน้า |
| Chat button | Desktop/Tablet: เปิดกล่องแชทเหนือปุ่ม · Mobile: แชทเต็มจอ · `X` (State=Open) → ปิดแชท |
| `Read our Cookies Policy` | → หน้า Cookies Policy |
| `Cookie Settings` | → Cookie Settings - Popup |
| `Reject all` / `Accept all` | บันทึก consent แล้วปิด bar |

**ฟอร์ม Get in Touch** (TH: ปรึกษาเรา)
| Field | Required | Placeholder EN | Label/Placeholder TH |
|---|---|---|---|
| Name | * | Your name | ชื่อ * / กรอกชื่อของคุณ |
| Company Email | * (validate รูปแบบอีเมล) | Your company email | อีเมลบริษัท * / กรอกอีเมลบริษัท |
| Phone | – | ตัวเลือกรหัส `+66 ˅` + "Your phone" | เบอร์โทรศัพท์ / กรอกเบอร์โทรศัพท์ |
| Your Interest | * (dropdown 5 ตัวเลือก, ไม่ preselect) | Select an option | สิ่งที่คุณสนใจ * / เลือกหัวข้อที่สนใจ |
| Your Message | – (textarea) | Your message... | ข้อความ / พิมพ์ข้อความของคุณ... |
- ปุ่ม `SEND MESSAGE` (TH: `ส่งข้อความ`) → POST form → แสดงสถานะส่งสำเร็จ
- สถานะ: Default → Filled → (Error / Loading) → Success — ในภาพนี้เห็นเฉพาะ Default; ข้อความ error/success ไม่ปรากฏในดีไซน์
- รายการ 5 ตัวเลือกของ Your Interest ไม่แสดงในภาพนี้ (อ้างถึง "Get in Touch" อีกหน้า)

## ความต่างระหว่าง Desktop / Tablet / Mobile
- **Navbar**: Desktop มีเมนูครบ + EN|TH + Get in Touch · Tablet: โลโก้ + EN|TH + Get in Touch + ☰ (ซ่อนเมนูหลัก) · Mobile: โลโก้ + ☰ เท่านั้น
- **Hero**: ภาพแยกตามจอ Desktop 1512×679 · Tablet 834×375 · Mobile 390×206
- **Stats**: Desktop 4 คอลัมน์แถวเดียว · Tablet 1–2–1 (15M+ / 12+ & 800+ / 10M+) · Mobile กริด 2×2 (label ขึ้นบรรทัดใหม่ เช่น "Attendees / Served")
- **BU cards**: Desktop 4 ใบแถวเดียว · Tablet 2×2 · Mobile เรียงซ้อน 1 คอลัมน์
- **Solution banner**: Mobile เรียงข้อความ+ปุ่ม EXPLORE อยู่บน ภาพอยู่ล่าง; คำบรรยายภาษาไทยบน Mobile ต่างจาก Desktop ("ที่เชื่อมต่อโลกออนไลน์และออฟไลน์แบบไม่สะดุด แอปพลิเคชันที่ช่วยให้การบริหารจัดการธุรกิจและไลฟ์สไตล์ เป็นเรื่องง่าย ด้วยฟีเจอร์ที่ครบวงจร") และไม่เห็น chips 4 อัน
- **Customer tabs**: Mobile tabs เลื่อนแนวนอน (ข้อความ "Government and NPO" ถูกตัด) กริดโลโก้ 6 คอลัมน์ และมีโลโก้ซ้ำ (เช่น KFC, ETUDE, SWENSEN'S)
- **Partner**: Desktop/Tablet เป็น carousel มีลูกศร · Mobile แสดงกริด 4×2 ไม่มีลูกศร
- **ฟอร์ม**: Desktop 2 คอลัมน์ (ข้อความซ้าย/ฟอร์มขวา) · Tablet/Mobile ซ้อนกัน · Mobile dropdown เปิดเป็น bottom sheet
- **Footer**: Mobile เรียง Service เป็น Platform, Media, Service, Tech (ต่างจาก Desktop: Platform, Service, Media, Tech); About/Company วาง 2 คอลัมน์
- **Chat**: Mobile เปิดแชทเต็มจอ, Desktop/Tablet กล่องเหนือปุ่ม
- **Cookie bar**: เห็นใน Desktop EN และ Desktop TH; บน Mobile/Tablet ไม่ปรากฏในภาพ

## Dev Notes / กติกาที่ระบุในดีไซน์
- 01 Navbar: sticky top ติดด้านบนตลอดเมื่อ scroll, พื้นขาวโปร่ง 90%, BG Effect Blur; Component Navbar/ Desktop (Lang × Active), Navbar/ Tablet, Navbar/ Mobile
- 02 Hero: ภาพเดียว ไม่มีลิงก์ ใส่ alt text; ภาพแยกตามจอ (ขนาดข้างต้น)
- 03 Stats (TotalQTY × 4): ตัวเลข + label (คำว่า "ดึงจาก CMS" ถูกขีดฆ่า), แนะนำ count-up ตอนเลื่อนมาถึง; Tablet/Mobile แสดงเป็นกริดหลายแถว
- 04 At EVENTPASS GROUP + BU cards: ข้อความแนะนำ + ภาพ ecosystem; การ์ด 4 BU
- 05 Our Solution for Event: Tabs เปลี่ยน banner ไม่เปลี่ยนหน้า; จุด pagination = carousel swipe ได้บน mobile
- 06 Our Trust Customer: Tabs filter กริดโลโก้; โลโก้ไม่มีลิงก์ · ดึงรายการโลโก้จาก CMS
- 07 Eventpass Support: แถบ CTA พื้นสีไล่ระดับ
- 08 Our Trust Partner: logo carousel ลูกศร ‹ › เลื่อนทีละชุด, swipe บน mobile; โลโก้ไม่มีลิงก์
- 09 Get in Touch: required Name, Company Email (validate), Your Interest; 5 ตัวเลือกไม่ preselect; Mobile dropdown = bottom sheet; สถานะ Default→Filled→(Error/Loading)→Success
- 10 Footer: Component Desktop/Footer · Tablet/Footer · M/Footer + ลิงก์ตามตาราง
- 11 Chat Button: ลอยมุมขวาล่าง ทุกหน้า · Component Chat Button (Device × State)
- 12 Cookie Bar: แสดงครั้งแรกจนกว่าจะเลือก · บล็อกคุกกี้ที่ไม่จำเป็นก่อนยินยอม (PDPA)

## สิ่งที่ทดสอบได้
- [automate] Navbar ยังมองเห็นที่ top หลัง scroll ลงล่าง (sticky) ทั้ง 3 viewport
- [visual] Navbar พื้นขาวโปร่ง 90% + blur
- [automate] คลิกโลโก้ → Homepage; `About Us` → About Us; `Contact Us` → Contact Us
- [automate] `Home` มี active state บน Homepage
- [automate] Hover/คลิก `Solution for Event` เปิด mega menu มี 4 รายการ EVP Platform/Service/Media/Tech และแต่ละรายการนำไปหน้าถูกต้อง
- [automate] `EN | TH` สลับภาษาบนหน้าเดิม และข้อความเมนูเปลี่ยน (Home↔หน้าแรก, Get in Touch↔ปรึกษาเรา ฯลฯ)
- [automate] ปุ่ม `Get in Touch` เปิด Modal Get in touch
- [automate] Tablet/Mobile: เมนูหลักซ่อน, ☰ แสดงและเปิด Mobile Menu; Mobile ไม่มีปุ่ม Get in Touch/EN|TH ใน header
- [automate] Hero image มี alt ไม่ว่าง และไม่เป็นลิงก์
- [automate] Hero ใช้รูปตามจอ (natural size 1512×679 / 834×375 / 390×206 หรือ srcset)
- [automate] Stats แสดง 4 ค่า `15M+`,`12+`,`800+`,`10M+` และ label ตรง (EN/TH)
- [manual] ตัวเลข count-up เมื่อเลื่อนมาถึง
- [visual] Stats layout: Desktop 1 แถว, Tablet 1-2-1, Mobile 2×2
- [automate] BU cards 4 ใบ ชื่อ/คำอธิบายตรงดีไซน์ และ `EXPLORE` แต่ละใบไปหน้า EVP ที่ถูกต้อง
- [automate] Solution tabs: คลิกแต่ละ tab เปลี่ยน banner, URL ไม่เปลี่ยน, tab active ถูกต้อง
- [automate] `EXPLORE` ใน banner ไปหน้า EVP ตาม tab ที่เลือก
- [automate] Pagination dots 4 จุด คลิกแล้วเปลี่ยนสไลด์; [manual] swipe บน mobile
- [automate] Customer tabs 4 อัน filter กริดโลโก้ (ชุดโลโก้เปลี่ยน) และโลโก้ไม่มี `<a>`
- [automate] Support `Contact Us` เปิด Modal Get in touch
- [automate] Partner carousel ลูกศร `<` `>` เลื่อนทีละชุด; โลโก้ไม่มีลิงก์; [manual] swipe บน mobile
- [automate] ฟอร์ม: submit ว่าง → error ที่ Name, Company Email, Your Interest; Phone/Message ไม่บังคับ
- [automate] Company Email รูปแบบผิด (เช่น `abc`, `a@b`) → error; ถูกต้องผ่าน
- [automate] Your Interest มี 5 ตัวเลือก และค่าเริ่มต้นเป็น placeholder "Select an option"
- [automate] Placeholder ทุกช่องตรงดีไซน์ (EN/TH), Phone prefix ค่าเริ่มต้น `+66`
- [automate] Submit ข้อมูลถูกต้อง → ส่ง POST (ตรวจด้วย `page.waitForRequest`) → แสดง Loading แล้ว Success
- [automate] จำลอง API error (route mock) → แสดงสถานะ Error
- [manual] Mobile: dropdown Your Interest เปิดเป็น bottom sheet
- [automate] Footer links ทุกตัวไปปลายทางถูกต้อง; Leadership/Milestones ไป About Us พร้อม scroll ไป section (ตรวจ anchor/ตำแหน่ง)
- [automate] Footer แสดงชื่อบริษัท ที่อยู่ และ "© 2026 Eventthai. All Rights Reserved."
- [automate] Chat button แสดงมุมขวาล่าง ทุก viewport; คลิกเปิดแชท (Desktop/Tablet กล่องเหนือปุ่ม, Mobile เต็มจอ); `X` ปิด
- [automate] Cookie bar แสดงเมื่อเข้าครั้งแรก (context ใหม่) และไม่แสดงหลังเลือก Accept/Reject (reload)
- [automate] ก่อนยินยอม ไม่มีคุกกี้ non-essential (ตรวจ `context.cookies()`); หลัง Accept all มี; หลัง Reject all ไม่มี
- [automate] `Read our Cookies Policy` → หน้า Cookies Policy; `Cookie Settings` เปิด popup
- [visual] Screenshot comparison แต่ละ section ทั้ง 3 viewport และทั้ง EN/TH (gradient heading, ปุ่ม pill, การ์ด)
- [manual] ตรวจคุณภาพรูป/โลโก้ไม่แตก และ alt ของโลโก้

## คำถาม/จุดไม่ชัดเจน
1. Cookie bar ภาษา TH มีแค่ปุ่ม `ยอมรับ` และข้อความต่างจาก EN (ไม่มี Reject all / Cookie Settings) — ยึดแบบไหนตาม PDPA?
2. รายการ 5 ตัวเลือกของ Your Interest, ข้อความ validation error และข้อความ Success คืออะไร? (ไม่มีในภาพนี้) และ Phone มี validation/รายการรหัสประเทศอะไรบ้าง?
3. Mega menu, Mobile Menu, Modal Get in touch, Cookie Settings popup, กล่องแชท ไม่มีในไฟล์นี้ — ขอดีไซน์/URL ปลายทางจริงของ EVP Platform/Service/Media/Tech และ policy pages
4. Stats: label "ดึงจาก CMS" ถูกขีดฆ่า — ตัวเลข hardcode หรือมาจาก CMS?
5. Chips (Eventpass Application/Ticket/Passport/Travel) และ badge App Store / Google Play ในแบนเนอร์ คลิกได้หรือไม่? เป็นส่วนของภาพหรือ HTML?
6. ลำดับ Service ใน footer Mobile (Platform, Media, Service, Tech) ต่างจาก Desktop — ตั้งใจหรือไม่?
7. Mobile Partner เป็นกริด 4×2 ไม่มีลูกศร ขัดกับ Dev Note ที่ว่า carousel swipe บน mobile — ยึดแบบไหน?
8. Mobile โลโก้ลูกค้ามีซ้ำ — placeholder หรือจริง? จำนวนโลโก้ต่อ tab?
9. Tab ที่ active ค่าเริ่มต้นของ Our Trust Customer คืออะไร (ดีไซน์แสดง Brands)?
10. Careers = TBD: ควรซ่อนหรือแสดงเป็นลิงก์ disabled?
11. Mobile Solution banner ไม่มี chips และคำบรรยายต่างจาก Desktop — ตั้งใจหรือไม่?
12. Get in Touch บน nav เปิด Modal แต่บนหน้าก็มีฟอร์ม inline — เป็นฟอร์มเดียวกัน/API เดียวกันหรือไม่?
