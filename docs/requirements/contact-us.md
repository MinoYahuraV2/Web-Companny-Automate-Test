# Contact Us

## ภาพรวม
- วัตถุประสงค์: หน้าติดต่อบริษัท แสดงข้อมูลบริษัท (Eventthai Co., Ltd.) แผนที่ Google Maps และฟอร์ม "Get in Touch" สำหรับส่งข้อความ/ความสนใจ
- Frames ที่พบในไฟล์ `figma/contact-us.png`:
  - Desktop — 1512px (Navbar Desktop variant Active=Contact)
  - Mobile — 390px (มี status bar iOS + URL `eventthai.com`)
  - Tablet — 834px (มี browser bar iPad)
  - Dev Notes · Contact Us (การ์ด 01–07) ด้านซ้ายของ Desktop
  - ภาพ dropdown ตัวเลือก "Your Interest" (แยกใต้ Desktop frame)
- ความกว้างอ้างอิงจาก Dev Notes 02 (Desktop 1512 · Tablet 834 · Mobile 390)
- วิธีอ่าน: Desktop และ Dev Notes อ่านจาก tile ซูมทั้งหมด; ฟอร์มและ footer ของ Mobile และ Tablet อ่านซ้ำจาก tile ความละเอียดเต็ม (`tmp/contact-us/refine/`) เมื่อ 2026-12-01

## โครงสร้างหน้า
1. **Navbar (sticky top)** — โลโก้ `EVENTPASS GROUP` / `PASSION FOR EVENTS`; เมนู `Home`, `About Us`, `Solution for Event` (มี chevron ˅), `Contact Us` (active, สีไล่ระดับ); `EN | TH` (EN active สีไล่ระดับ); ปุ่ม `Get in Touch` (gradient ส้ม→เขียวมิ้นต์) ขอบล่าง navbar เป็นเส้นโค้งสีไล่ระดับ
2. **Hero banner** — ภาพเดียว (ล็อบบี้ออฟฟิศ ผนังโลโก้ EVENTPASS GROUP + โค้งสีไล่ระดับ) ไม่มีลิงก์ ต้องมี alt text; ภาพแยกตามจอ 1512×679 / 834×375 / 390×206
3. **Intro** — หัวข้อ H1 `Contact Us` (สีไล่ระดับ) + ย่อหน้า Lorem ipsum ("Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups." ×2) รอข้อความจริง; เส้นคั่นสีไล่ระดับ 120px ใต้ข้อความ
4. **Company info + Map** (พื้นหลังเทาอ่อน, คอลัมน์ซ้ายบน Desktop)
   - หัวข้อ `EVENTPASS GROUP` (สีไล่ระดับ)
   - Google Maps embed: หมุด `Eventpass (Thailand)`, ปุ่ม `เปิดใน Maps` (ไอคอน external) มุมซ้ายบน, ปุ่ม fullscreen, Google attribution (`แป้นพิมพ์ลัด`, `ข้อมูลแผนที่ ©2026 Google`, `ข้อกำหนด`, `รายงานข้อผิดพลาดของแผนที่`)
   - `Eventthai Co., Ltd.`
   - `47/313 Popular Road, Ban Mai Subdistrict, Pak Kret District, Nonthaburi 11120`
   - `Tel.02 115 4050` (เบอร์ตัวหนา) → `tel:021154050`
   - `Email contact: info@eventpass.co` → `mailto:info@eventpass.co`
5. **Get in Touch form** (การ์ดขาวมุมมน, คอลัมน์ขวาบน Desktop)
   - หัวข้อ `Get in Touch` + คำอธิบาย "We bring together creativity, technology, media, and innovation to create meaningful experiences, connect people, and empower businesses through a complete ecosystem of solutions."
   - ฟิลด์ (ดูหัวข้อถัดไป) + ปุ่ม `SEND MESSAGE` (gradient เต็มความกว้าง)
6. **Footer** — โลโก้; `Eventthai Co., Ltd.` + ที่อยู่; คอลัมน์ `Service`: Desktop เรียง Eventpass Platform / Eventpass Service / Eventpass Media / Eventpass Tech แต่ Tablet และ Mobile เรียง Eventpass Platform / Eventpass Media / Eventpass Service / Eventpass Tech; `About`: Eventpass Group / Leadership / Milestones; `Company`: Contact Us / Careers; หัวคอลัมน์เป็นสีไล่ระดับ; เส้นคั่นสีไล่ระดับ; `Cookies Policy | Term and Conditions | Privacy Policy`; `© 2026 Eventthai. All Rights Reserved.` (`Eventthai` ตัวหนา)
7. **Floating Chat Button** — ปุ่มกลมสีส้มไอคอนแชท ลอยมุมขวาล่าง (ในดีไซน์วางอยู่มุมขวาบนของส่วน Intro)

### ปลายทางลิงก์ (จาก Dev Notes)
| องค์ประกอบ | ปลายทาง |
|---|---|
| Logo / Home (navbar) | Homepage |
| Solution for Event | เปิด Mega menu → EVP Platform / Service / Media / Tech |
| About Us | About Us |
| Contact Us | หน้านี้ (active) |
| EN \| TH | สลับภาษาหน้าเดิม |
| Get in Touch (navbar) | เปิด Modal: Get in touch |
| ☰ (tablet/mobile) | Tablet/Mobile Menu - Default |
| แผนที่ / "Open in Maps" (`เปิดใน Maps`) | Google Maps ในแท็บใหม่ (พิกัดสำนักงาน) |
| Tel. 02 115 4050 | `tel:021154050` |
| info@eventpass.co | `mailto:info@eventpass.co` |
| Send Message | POST form → แสดงสถานะส่งสำเร็จ |
| Footer Logo | Homepage |
| Eventpass Platform / Service / Media / Tech | EVP Platform / Service / Media / Tech |
| Eventpass Group | About Us (บนสุด) |
| Leadership / Milestones | About Us → scroll ไป section นั้น |
| Contact Us (footer) | หน้านี้ |
| Careers | ยังไม่มีหน้า (TBD) |
| Cookies Policy / Term and Conditions / Privacy Policy | หน้า policy แต่ละหน้า |
| Chat button | Desktop/Tablet: กล่องแชทเหนือปุ่ม · Mobile: แชทเต็มจอ; ✕ (State=Open) → ปิดแชท |

## องค์ประกอบที่โต้ตอบได้
### ฟอร์ม Get in Touch
| Label | Required | Placeholder | ชนิด/หมายเหตุ |
|---|---|---|---|
| `Name` | * | `Your name` | text |
| `Company Email` | * | `Your company email` | email — validate รูปแบบอีเมล |
| `Phone` | – | `Your phone` | dropdown country code (ค่าเริ่มต้น `+66`) + ช่องเบอร์ |
| `Your Interest` | * | `Select an option` | select, ไม่ preselect; Mobile เปิดเป็น bottom sheet |
| `Your Message` | – | `Your message...` | textarea |

ทั้ง 3 breakpoint ใช้ label / placeholder / required mark (* สีแดง) ชุดเดียวกัน ไม่มี helper text หรือ error text ในดีไซน์ ปุ่ม `SEND MESSAGE` เป็นตัวพิมพ์ใหญ่ gradient ส้ม→ฟ้า→เขียวมิ้นต์ เต็มความกว้างของการ์ดทุก breakpoint
ตัวเลือก Your Interest (5 ตัว เหมือนหน้า Home; ชื่อ + คำอธิบาย):
1. `Platform for Event` — Eventpass App, eventmate, EventConnex
2. `Service for Event` — Business Matching, Registration & Ticketing, Event Tools, Event Promotion
3. `Media for Event` — Content, Influencer Connect, Marketing Solution
4. `Tech for Event` — Visitor, Organizer, Venue, Exhibitor Platform & more
5. `Other / General Inquiry` — Not sure yet? Tell us what you need

- สถานะฟอร์ม: Default → Filled → (Error / Loading) → Success — **ดีไซน์ไม่ได้แสดงภาพสถานะ Error/Loading/Success และไม่มีข้อความ validation**
- ปุ่ม `SEND MESSAGE` → POST form
- **ข้อกำหนดสำหรับการทดสอบ: การส่งจริง (real submission) ต้องปิดไว้เป็นค่าเริ่มต้น** — ใน Playwright ให้ intercept/mock request POST (`page.route`) และเปิดส่งจริงได้เฉพาะเมื่อกำหนด env flag ชัดเจน (เช่น `ALLOW_REAL_SUBMIT=1`) บน environment ที่อนุญาตเท่านั้น

### อื่น ๆ
- ลิงก์ navbar/footer, EN|TH, Get in Touch modal, ☰, `เปิดใน Maps`, tel:, mailto:, Chat button (ตามตารางข้างบน)
- Hover/focus state: ไม่ได้ระบุในดีไซน์

## ความต่างระหว่าง Desktop / Tablet / Mobile
| ส่วน | Desktop 1512 | Tablet 834 | Mobile 390 |
|---|---|---|---|
| Navbar | เมนูเต็ม + EN\|TH + Get in Touch | โลโก้ + EN\|TH + Get in Touch + ☰ | โลโก้ + ☰ เท่านั้น |
| Hero | 1512×679 | 834×375 | 390×206 |
| Company info + Map | 2 คอลัมน์: (หัวข้อ+แผนที่+ที่อยู่) ซ้าย / ฟอร์ม ขวา | แผนที่อยู่ข้างที่อยู่ ฟอร์มอยู่ด้านล่างเต็มความกว้าง | เรียงแนวตั้ง: หัวข้อ → แผนที่ → ที่อยู่ → ฟอร์ม |
| ฟอร์ม | 1 คอลัมน์ ลำดับ Name → Company Email → Phone → Your Interest → Your Message → SEND MESSAGE | grid 2 คอลัมน์: แถว 1 Name (ซ้าย) + Company Email (ขวา), แถว 2 Phone (ซ้าย) + Your Interest (ขวา), Your Message และปุ่มเต็มแถว — ลำดับ DOM/Tab ที่คาดไว้: Name → Company Email → Phone → Your Interest (ยืนยันกับ dev); คำอธิบายใต้หัวข้อยาว 3 บรรทัด | 1 คอลัมน์ ลำดับเดียวกับ Desktop; Your Interest เปิดเป็น bottom sheet; ชุดฟิลด์/label/placeholder เหมือนกันทุก breakpoint |
| Footer | โลโก้/บริษัท/ที่อยู่ชิดซ้าย + 3 คอลัมน์ลิงก์ (Service ลำดับ Platform/Service/Media/Tech) ด้านขวา; legal + © ชิดซ้าย | โลโก้ + `Eventthai Co., Ltd.` + ที่อยู่ (บรรทัดเดียว) กึ่งกลาง → 3 คอลัมน์ Service / About / Company (Service ลำดับ Platform/Media/Service/Tech) → เส้นคั่น → legal กึ่งกลาง → © กึ่งกลาง | โลโก้ → `Eventthai Co., Ltd.` → ที่อยู่ (2 บรรทัด) ชิดซ้าย → Service เต็มแถว (Platform/Media/Service/Tech) → About + Company 2 คอลัมน์ → เส้นคั่น → legal 1 แถวชิดซ้าย → © ชิดซ้าย |
| Chat | กล่องแชทเหนือปุ่ม | กล่องแชทเหนือปุ่ม | แชทเต็มจอ |

## Dev Notes / กติกาที่ระบุในดีไซน์
- **01 Navbar (sticky top)**: ใช้ Navbar/ Desktop variant Active=Contact (เมนู Contact Us เป็นสีไล่ระดับ); Tablet/Mobile: Navbar/ Tablet, Navbar/ Mobile; ลิงก์ตามตาราง
- **02 Hero banner**: ภาพเดียว ไม่มีลิงก์ · ใส่ alt text; ภาพแยกตามจอ Desktop 1512×679 · Tablet 834×375 · Mobile 390×206
- **03 Intro**: หัวข้อสีไล่ระดับ + ข้อความแนะนำ (ตอนนี้เป็น Lorem ipsum → รอข้อความจริง); เส้นคั่นสีไล่ระดับ 120px ใต้ข้อความ
- **04 Company info + Map**: ข้อมูลบริษัท ที่อยู่ เบอร์โทร อีเมล (config เดียวกับ footer); แผนที่ใช้ Google Maps embed; Tablet: แผนที่อยู่ข้างที่อยู่ · Mobile: เรียงแนวตั้ง; แผนที่/"Open in Maps" → Google Maps แท็บใหม่; Tel → `tel:021154050` (กดโทรบนมือถือ); อีเมล → `mailto:info@eventpass.co`
- **05 Get in Touch form**: Required: Name, Company Email (validate รูปแบบอีเมล), Your Interest; Phone: country code dropdown (+66 default) + เบอร์; Your Interest: 5 ตัวเลือกแบบหน้า Home ไม่ preselect · Mobile เปิดเป็น bottom sheet; Tablet: 2 คอลัมน์; สถานะ Default → Filled → (Error / Loading) → Success; Send Message → POST form → แสดงสถานะส่งสำเร็จ
- **06 Footer**: Component Desktop/Footer · Tablet/Footer · M/Footer; ลิงก์ตามตาราง (Careers TBD)
- **07 Floating Chat Button**: ลอยมุมขวาล่าง · Component Chat Button (Device × State); เปิด/ปิดตามตาราง

## สิ่งที่ทดสอบได้
- [automate] navbar sticky เมื่อ scroll ทั้ง 3 viewport
- [automate] เมนู `Contact Us` มีสถานะ active (เช่น `aria-current="page"`) บน Desktop
- [automate] Logo → Homepage; About Us → About Us; Solution for Event เปิด mega menu มี 4 รายการ EVP Platform / Service / Media / Tech
- [automate] EN|TH สลับภาษาโดยยังอยู่หน้า contact-us
- [automate] ปุ่ม `Get in Touch` (navbar) เปิด modal Get in touch
- [automate] Tablet/Mobile: ☰ เปิด Tablet/Mobile Menu; Mobile ไม่แสดงเมนูเต็ม/EN|TH/Get in Touch บน navbar
- [automate] Hero image แสดงและมี alt ไม่ว่าง; ไม่ห่อด้วยลิงก์
- [automate] H1 `Contact Us` แสดงหนึ่งเดียวบนหน้า
- [automate] ข้อความบริษัท `Eventthai Co., Ltd.` และที่อยู่ตรงตามดีไซน์ และตรงกับ footer
- [automate] ลิงก์เบอร์โทร `href="tel:021154050"` ข้อความ `02 115 4050`
- [automate] ลิงก์อีเมล `href="mailto:info@eventpass.co"`
- [automate] มี iframe Google Maps; ลิงก์ `เปิดใน Maps` เปิดแท็บใหม่ (`target="_blank"`, `rel="noopener"`) ไปโดเมน google.com/maps
- [automate] ฟอร์มมีฟิลด์ 5 ฟิลด์พร้อม label และ placeholder ตรงตามตาราง
- [automate] เครื่องหมาย required (*) ที่ Name, Company Email, Your Interest เท่านั้น
- [automate] Phone country code ค่าเริ่มต้น `+66`
- [automate] Your Interest ไม่มีค่า preselect; มี 5 ตัวเลือก ชื่อ+คำอธิบายตรงตามดีไซน์
- [automate] Mobile: Your Interest เปิดเป็น bottom sheet
- [automate] กด SEND MESSAGE ตอนว่าง → ไม่ส่ง request และแสดง error ที่ฟิลด์ required ทั้ง 3
- [automate] Company Email รูปแบบผิด (เช่น `abc`, `a@b`) → แสดง error ไม่ส่ง
- [automate] กรอกครบ (request ถูก mock) → แสดงสถานะ Loading แล้ว Success; ตรวจ payload ของ POST มีค่าครบ
- [automate] request ล้มเหลว (mock 500) → แสดงสถานะ Error และข้อมูลที่กรอกไม่หาย
- [automate] guard: ชุดทดสอบไม่ส่งฟอร์มจริงเว้นแต่เปิด flag
- [automate] Tablet: Name+Email และ Phone+Interest อยู่แถวเดียวกัน (เทียบ boundingBox y)
- [automate] Footer: ลิงก์ทุกตัวไปปลายทางตามตาราง; Leadership/Milestones ไปยัง anchor บน About Us; Careers ตามที่ตัดสินใจ (TBD)
- [automate] Chat button มองเห็นมุมขวาล่าง; เปิด/ปิดได้; Mobile เปิดเต็มจอ
- [automate] keyboard: Tab ผ่านฟิลด์ตามลำดับ, label ผูกกับ input (`getByLabel`)
- [automate] ฟอร์มทั้ง 3 viewport มี label/placeholder/required mark ชุดเดียวกัน (`Name *`/`Your name`, `Company Email *`/`Your company email`, `Phone`/`+66`+`Your phone`, `Your Interest *`/`Select an option`, `Your Message`/`Your message...`) และปุ่ม `SEND MESSAGE`
- [automate] Footer คอลัมน์ Service: Desktop เรียง Platform → Service → Media → Tech; Tablet/Mobile เรียง Platform → Media → Service → Tech (ตามดีไซน์ ปัจจุบัน — รอยืนยันคำถามข้อ 10)
- [manual] กด tel: บนมือถือจริงเปิดแอปโทร; mailto: เปิดแอปอีเมล
- [manual] หมุดแผนที่ชี้ตำแหน่งสำนักงานถูกต้อง
- [manual] การส่งจริงบน staging ถึงปลายทาง (อีเมล/CRM) — เฉพาะเมื่อได้รับอนุญาต
- [visual] หัวข้อ/เส้นคั่น 120px/ปุ่ม gradient ตรงดีไซน์; layout 3 breakpoint (screenshot comparison)
- [visual] Footer layout: Desktop ชิดซ้าย+3 คอลัมน์ขวา, Tablet กึ่งกลาง+3 คอลัมน์, Mobile ชิดซ้าย Service เต็มแถว + About/Company 2 คอลัมน์

## คำถาม/จุดไม่ชัดเจน
1. สถานะ Error / Loading / Success ไม่มีภาพในดีไซน์ — ข้อความ validation (เช่น required, email ผิดรูปแบบ) และหน้าตา Success (inline, toast, modal? reset ฟอร์มหรือไม่) คืออะไร?
2. Endpoint ของ POST form, payload, และ environment ที่อนุญาตให้ส่งจริงในการทดสอบ — มี sandbox/test mode หรือ header ที่ backend ใช้ข้ามการส่งจริงหรือไม่?
3. Phone: ไม่ required แต่มี validation รูปแบบ/ความยาวเบอร์หรือไม่? รายการ country code ใน dropdown มีอะไรบ้าง?
4. ความยาวสูงสุดของ Name/Message และมี anti-spam (reCAPTCHA/honeypot) หรือไม่ — กระทบ automation
5. Dev Note เรียกปุ่มแผนที่ว่า "Open in Maps" แต่ UI แสดง `เปิดใน Maps` (ภาษาไทยในหน้า EN) — ข้อความเป็นภาษาตาม Google embed หรือกำหนดเอง?
6. Intro ยังเป็น Lorem ipsum — รอข้อความจริงทั้ง EN/TH
7. Careers ยังไม่มีหน้า (TBD) — ระหว่างนี้ซ่อน/disable หรือลิงก์ `#`?
8. ฟอร์มบนหน้านี้กับ Modal "Get in touch" ใช้ component/endpoint เดียวกันหรือไม่?
9. ตำแหน่ง Chat button ในดีไซน์ Desktop อยู่ใต้ hero ด้านขวา แต่ Dev Note ระบุมุมขวาล่าง — ยึด Dev Note (fixed bottom-right) ใช่หรือไม่?
10. ลำดับลิงก์คอลัมน์ Service ใน footer ต่างกัน: Desktop = Eventpass Platform / Service / Media / Tech แต่ Tablet/Mobile = Platform / Media / Service / Tech — ตั้งใจหรือไม่ ควรใช้ลำดับใด?
11. Tablet ฟอร์ม 2 คอลัมน์ (Name | Company Email, Phone | Your Interest) — ลำดับ Tab/DOM ควรเป็นแถว (Name → Email → Phone → Interest) เหมือน Desktop/Mobile ใช่หรือไม่?


## บันทึกการปรับปรุง (2026-12-01)
- อ่านซ้ำที่ความละเอียดเต็ม: ฟอร์ม Get in Touch + footer ของ Mobile, ส่วนล่างของ Tablet (ฟอร์ม + footer), ฟอร์มและคอลัมน์ footer ของ Desktop (เทียบรายการฟิลด์) — tile อยู่ที่ `tmp/contact-us/refine/`
- ยืนยัน: ฟิลด์ 5 ตัว, label, placeholder, required mark (*) และปุ่ม `SEND MESSAGE` เหมือนกันทั้ง 3 breakpoint; ไม่มี helper/error text ในดีไซน์
- ยืนยัน Tablet grid 2 คอลัมน์ (Name|Company Email, Phone|Your Interest; Message + ปุ่มเต็มแถว)
- แก้ไข: ลำดับลิงก์คอลัมน์ Service ใน footer Tablet/Mobile เป็น Platform / Media / Service / Tech (ต่างจาก Desktop); ระบุ layout footer แต่ละ breakpoint ละเอียด (การจัดชิด, ที่อยู่ 1/2 บรรทัด, About+Company 2 คอลัมน์บน Mobile); ลบหมายเหตุ "(อ่านจาก overview)"
- คำถามที่ตอบแล้ว/ลบ: ข้อ 10 เดิม "รายละเอียดฟอร์ม/footer บน Mobile และส่วนล่าง Tablet อ่านจาก overview ความละเอียดต่ำ — ควรตรวจซ้ำกับ Figma ต้นฉบับ"
- คำถามใหม่: ข้อ 10 (ลำดับ Service ใน footer ต่างกันระหว่าง Desktop กับ Tablet/Mobile) และข้อ 11 (ลำดับ Tab/DOM ของฟอร์ม 2 คอลัมน์บน Tablet)
- เพิ่มเช็ก 3 ข้อ (2 automate, 1 visual) → รวม 33 ข้อ: [automate] 28 · [manual] 3 · [visual] 2
