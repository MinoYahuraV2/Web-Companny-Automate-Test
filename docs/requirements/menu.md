# Menu / Navigation

> แหล่งข้อมูล: `figma/menu.png` (6552×7380 px) — ไม่มี URL จริง ข้อมูลทั้งหมดมาจากภาพดีไซน์

## ภาพรวม
เมนูนำทางหลักของเว็บไซต์ EVENTPASS GROUP ("PASSION FOR EVENTS") โดยเน้นเมนู **"Solution for Event"** ที่มีเมนูย่อย 4 หมวด (Platform / Service / Media / Tech) ซึ่งลิงก์ไปหน้า solution + anchor ของ section

Frames ที่พบในภาพ:
| Frame | ความกว้าง (ตาม Dev Notes) | รายละเอียด |
|---|---|---|
| Desktop · Mega menu (เปิดอยู่ บน hero) | 1512 px (panel กว้าง 1469, มุมโค้ง 24) | navbar + mega menu panel |
| Desktop · Mega menu panel (แยก component) | — | panel 4 คอลัมน์แบบเดี่ยว |
| Tablet / Menu - Default | 834 px | dropdown panel, พื้นหลังมืด 50% |
| Tablet / Menu - Solution for Event | 834 px | accordion กางเมนูย่อย กริด 2×2 |
| Mobile / Menu - Default | 390 px | เมนูเต็มจอ |
| Mobile / Menu - Solution for Event | 390 px | accordion กางเมนูย่อยเรียงทีละกลุ่ม |
| Component legend "Menu" / "Sub menu" | — | ตัวอย่างสไตล์รายการเมนูและเมนูย่อย |
| Dev Notes · Solution for Event menu | — | กติกาและ link map |

URL ที่ปรากฏใน browser bar ของ mockup: `eventthai.com`

## โครงสร้างหน้า

### Navbar (Desktop)
- โลโก้ "EVENTPASS GROUP" / "PASSION FOR EVENTS" (ปลายทางไม่ระบุ)
- เมนูหลัก: `Home` · `About Us` · `Solution for Event` (มีไอคอนลูกศร ▾) · `Contact Us`
- สลับภาษา: `EN` | `TH` (EN แสดงเป็นสี/active ในดีไซน์)
- ปุ่ม `Get in Touch` (gradient)
- เส้นโค้ง gradient ใต้ navbar
- ปุ่มแชทลอยมุมขวาล่าง (ไอคอนแชท) — อยู่ในเนื้อหาหน้า ไม่ใช่เมนู

### เมนูย่อย "Solution for Event" (เหมือนกันทุก viewport)
หัวข้อหมวดเป็นป้ายชื่อ (กดไม่ได้)

1. **Platform for Event**
   - Event & Lifestyle Platform
   - B2B Networking Platform
   - Event Management Platform
   - ปุ่ม `Explore Platform →`
2. **Service for Event**
   - Business Matching Solution
   - Register and Ticketing Solution
   - Event Tools & Interactions
   - Event Promotion
   - ปุ่ม `Explore Service →`
3. **Media for Event**
   - Content Service
   - Influencer Connect
   - Marketing Solution
   - ปุ่ม `Explore Media →`
4. **Tech for Event** (Desktop แบ่ง 2 คอลัมน์ย่อย: ซ้าย Visitor/Organizer/Venue/Government, ขวา Exhibitor/Commerce/Data intelligence)
   - Visitor Platform
   - Organizer Platform
   - Venue Platform
   - Government Platform
   - Exhibitor Platform
   - Commerce Platform
   - Data intelligence Platform
   - ปุ่ม `Explore Tech →`

รวมลิงก์ใน Solution for Event: รายการย่อย 17 + ปุ่ม Explore 4 = **21 ลิงก์** (ปลายทางดู link map)
ปลายทางของ Home / About Us / Contact Us / Get in Touch / โลโก้ / EN-TH **ไม่ได้ระบุในดีไซน์**

### Tablet / Mobile menu
- Header: โลโก้ + ปุ่ม X (ปิด); Tablet แสดง `EN | TH` และ `Get in Touch` ใน header ด้วย
- รายการ: `Home` · `About Us` · `Solution for Event` (chevron ˅ / ˄) · `Contact Us` คั่นด้วยเส้น
- Mobile: `EN | TH` และปุ่ม `Get in Touch` (เต็มความกว้าง) อยู่ด้านล่างเมนู

## องค์ประกอบที่โต้ตอบได้
- **Desktop – เปิด:** hover หรือ click "Solution for Event" บน navbar · ลูกศรชี้ลงหมุนเป็นชี้ขึ้น และเมนูเป็นสี active
- **Desktop – ปิด:** mouse leave (delay ~200ms), กด Esc, click นอก panel หรือกดรายการใดรายการหนึ่ง
- **Tablet:** เปิดจากปุ่ม Hamburger → แผงเมนูลงจาก navbar พื้นหลังมืด 50%; กด "Solution for Event" = accordion กางเมนูย่อย (กริด 2×2); กดพื้นหลังมืด หรือปุ่ม X = ปิดเมนู
- **Mobile:** เปิดจากปุ่ม Hamburger → เมนูเต็มจอ · ไอคอนเปลี่ยนเป็นปุ่ม X (ปิด); กด "Solution for Event" = accordion กางเมนูย่อยเรียงทีละกลุ่ม · scroll ภายในเมนูได้; ล็อก scroll ของหน้าเว็บด้านหลังขณะเมนูเปิด (body scroll lock)
- **Active state:** "Solution for Event" เมื่อกางแสดงสี gradient/ส้ม และ chevron ชี้ขึ้น; ตาม Dev Notes เมนู "Solution for Event" เป็น Active ทุกหน้า EVP
- ปุ่ม Explore แต่ละหมวดมีขอบสีตามหมวด + ลูกศร →
- Hover state ของรายการย่อย/ปุ่ม: ไม่มีในดีไซน์

## ความต่างระหว่าง Desktop / Tablet / Mobile
| หัวข้อ | Desktop (1512) | Tablet (834) | Mobile (390) |
|---|---|---|---|
| Trigger | hover/click "Solution for Event" บน navbar | Hamburger → แผง dropdown | Hamburger → เต็มจอ |
| Layout เมนูย่อย | Mega menu 4 คอลัมน์ (Tech 2 คอลัมน์ย่อย) | accordion กริด 2×2 | accordion เรียงทีละกลุ่ม (1 คอลัมน์) |
| Overlay | ไม่ระบุ | พื้นหลังมืด 50% | เต็มจอ + body scroll lock |
| EN/TH + Get in Touch | navbar ขวา | header ของเมนู | ล่างสุดของเมนู |
| ปิด | mouse leave ~200ms / Esc / click นอก / กดรายการ | กดพื้นหลังมืด / X | X |
| scroll-margin-top | 96px | 80px | 80px |

## Dev Notes / กติกาที่ระบุในดีไซน์
**Dev Notes · Solution for Event menu**

หัวข้อหมวด = ป้ายชื่อ (กดไม่ได้) · รายการย่อย = ไปหน้า solution + scroll to section · ปุ่ม Explore = ไปหน้า solution ด้านบนสุด

**Desktop (1512) · Mega menu**
- เปิด: hover หรือ click "Solution for Event" บน navbar · ลูกศรชี้ลงหมุนเป็นชี้ขึ้น และเมนูเป็นสี active
- ปิด: mouse leave (delay ~200ms), กด Esc, click นอก panel หรือกดรายการใดรายการหนึ่ง
- Panel: กว้าง 1469 มุมโค้ง 24 ใต้ navbar · 4 คอลัมน์ Platform / Service / Media / Tech (Tech แบ่ง 2 คอลัมน์ย่อย)
- Explore buttons: อยู่ล่างสุดของแต่ละคอลัมน์ บรรทัดเดียวกันเสมอ (ใช้ flex column + margin-top:auto)

**Tablet (834) · Dropdown panel**
- เปิดจาก ปุ่ม Hamburger → แผงเมนูลงจาก navbar พื้นหลังมืด 50% (Tablet/ Menu - Default)
- กด "Solution for Event" = accordion กางเมนูย่อย (Tablet/ Menu - Solution for Event) · กริด 2×2
- กดพื้นหลังมืด หรือ ปุ่ม X (ปิด) = ปิดเมนู

**Mobile (390) · Full-screen menu**
- เปิดจาก ปุ่ม Hamburger → เมนูเต็มจอ (Mobile/ Menu - Default) · ไอคอนเปลี่ยนเป็นปุ่ม X (ปิด)
- กด "Solution for Event" = accordion กางเมนูย่อย เรียงทีละกลุ่ม · หน้าเลื่อนได้ (scroll ภายในเมนู)
- ล็อก scroll ของหน้าเว็บด้านหลังขณะเมนูเปิด (body scroll lock)

**Scroll to section**
- ถ้าอยู่หน้าเดียวกันแล้ว: smooth scroll ไป section โดยไม่โหลดหน้าใหม่
- ถ้าอยู่หน้าอื่น: เปิดหน้า solution แล้ว scroll ไป anchor หลังโหลด
- เผื่อระยะ navbar ติดด้านบน: scroll-margin-top 96px (desktop) / 80px (tablet, mobile)
- Mobile/Tablet: ปิดเมนูก่อน แล้วค่อย scroll
- Navbar: เมนู "Solution for Event" เป็น Active ทุกหน้า EVP

**Accessibility**
- Trigger: `<button aria-expanded aria-controls>` · panel `role="region"`
- Keyboard: Tab เข้าเมนูย่อยได้, Esc ปิดแล้ว focus กลับที่ trigger
- หัวข้อหมวดใช้ heading/ป้ายข้อความ ไม่ใช่ลิงก์

**Link map (URL + anchor)** — ถอดครบตามภาพ (21 แถว)

| เมนู | ปลายทาง |
|---|---|
| **Explore Platform** | /solutions/platform |
| Event & Lifestyle Platform | /solutions/platform#eventpass |
| B2B Networking Platform | /solutions/platform#eventmate |
| Event Management Platform | /solutions/platform#eventconnex |
| **Explore Service** | /solutions/service |
| Business Matching Solution | /solutions/service#business-matching |
| Register and Ticketing Solution * | /solutions/service#registration-ticketing |
| Event Tools & Interactions | /solutions/service#event-tools |
| Event Promotion | /solutions/service#event-promotion |
| **Explore Media** | /solutions/media |
| Content Service | /solutions/media#content-service |
| Influencer Connect | /solutions/media#influencer-connect |
| Marketing Solution | /solutions/media#marketing-solution |
| **Explore Tech** | /solutions/tech |
| Visitor Platform | /solutions/tech#visitor |
| Organizer Platform | /solutions/tech#organizer |
| Venue Platform | /solutions/tech#venue |
| Government Platform | /solutions/tech#government |
| Exhibitor Platform | /solutions/tech#exhibitor |
| Commerce Platform | /solutions/tech#commerce |
| Data intelligence Platform | /solutions/tech#data-intelligence |

## สิ่งที่ทดสอบได้
**Navbar / ทั่วไป**
- [automate] Desktop navbar แสดง Home, About Us, Solution for Event, Contact Us, EN, TH, Get in Touch ตามลำดับ
- [automate] Label ทุกรายการตรงตามดีไซน์ (ตัวสะกด เช่น "Data intelligence Platform", "Event & Lifestyle Platform")
- [automate] "Solution for Event" อยู่ในสถานะ active บนทุกหน้า /solutions/*
- [visual] โลโก้, เส้นโค้ง gradient ใต้ navbar, ปุ่ม Get in Touch gradient

**Desktop mega menu**
- [automate] hover "Solution for Event" → panel แสดง, `aria-expanded="true"`
- [automate] click "Solution for Event" → panel แสดง/toggle
- [automate] mouse leave → panel ปิดหลัง ~200ms (ไม่ปิดทันที)
- [automate] กด Esc → ปิด และ focus กลับที่ trigger
- [automate] click นอก panel → ปิด
- [automate] กดรายการใดรายการหนึ่ง → ปิด panel และนำทาง
- [automate] panel มี 4 หมวด, หัวข้อหมวดไม่เป็นลิงก์ (ไม่มี `<a>`)
- [automate] จำนวนลิงก์: Platform 3, Service 4, Media 3, Tech 7, Explore 4 (รวม 21)
- [automate] ปุ่ม Explore ทั้ง 4 อยู่ระดับ y เดียวกัน (boundingBox)
- [automate] panel กว้าง 1469px, border-radius 24px ที่ viewport 1512
- [visual] ลูกศรหมุนเป็นชี้ขึ้น + สี active; สีหัวข้อ/ขอบปุ่มแต่ละหมวด; Tech แบ่ง 2 คอลัมน์ย่อย

**Tablet (834)**
- [automate] กด Hamburger → แผงเมนูแสดง พร้อม overlay; ไอคอนเป็น X
- [automate] กด "Solution for Event" → accordion กาง/หุบ, `aria-expanded` เปลี่ยน
- [automate] กด overlay → ปิด; กด X → ปิด
- [visual] overlay มืด 50%, กริด 2×2

**Mobile (390)**
- [automate] กด Hamburger → เมนูเต็มจอ, ไอคอนเปลี่ยนเป็น X
- [automate] accordion กาง/หุบ, เรียงกลุ่ม Platform → Service → Media → Tech
- [automate] body scroll lock ขณะเมนูเปิด (scrollY ของหน้าไม่เปลี่ยน / overflow hidden) และปลดล็อกหลังปิด
- [automate] scroll ภายในเมนูได้เมื่อกางทั้งหมด
- [visual] EN|TH + ปุ่ม Get in Touch เต็มความกว้างด้านล่าง

**Link map & Scroll to section**
- [automate] ทุกลิงก์ทั้ง 21 รายการมี href ตาม link map (data-driven test)
- [automate] กดรายการย่อยจากหน้าอื่น → URL = path#anchor และ element anchor อยู่ใน viewport
- [automate] กดรายการย่อยขณะอยู่หน้า solution เดียวกัน → ไม่ reload (ไม่มี navigation event) + smooth scroll
- [automate] ปุ่ม Explore → ไปหน้า solution และอยู่บนสุด (scrollY = 0)
- [automate] section ที่ scroll ไปไม่ถูก navbar บัง: top ≈ 96px (desktop) / 80px (tablet, mobile)
- [automate] Tablet/Mobile: เมนูปิดก่อน scroll
- [manual] ความลื่นของ smooth scroll

**Accessibility**
- [automate] trigger เป็น `<button>` มี `aria-expanded` และ `aria-controls` ชี้ไป id ของ panel ที่มี `role="region"`
- [automate] Tab เข้าถึงลิงก์ในเมนูย่อยได้ตามลำดับ
- [automate] Esc ปิดแล้ว focus กลับ trigger
- [manual] ทดสอบด้วย screen reader

## คำถาม/จุดไม่ชัดเจน
1. "Register and Ticketing Solution *" ในตาราง link map มีเครื่องหมาย `*` — หมายถึงอะไร? (ไม่พบคำอธิบาย) และ label ในเมนูคือ "Register" ขณะ anchor คือ `#registration-ticketing`
2. ปลายทางของ Home, About Us, Contact Us, Get in Touch, โลโก้ และพฤติกรรมสลับภาษา EN/TH (URL prefix? เช่น /th/) ไม่ระบุ
3. "Solution for Event เป็น Active ทุกหน้า EVP" — "หน้า EVP" ครอบคลุม URL ใดบ้าง (เฉพาะ /solutions/* หรือทั้งเว็บ)?
4. Desktop: hover และ click ใช้ร่วมกันอย่างไร (click ซ้ำเพื่อปิดได้หรือไม่, บนอุปกรณ์ touch ขนาด desktop ทำอย่างไร)?
5. Breakpoint ระหว่าง Desktop/Tablet/Mobile (ช่วง px) ไม่ระบุ — มีเพียงความกว้างของ frame 1512/834/390
6. Tablet: มีพฤติกรรม body scroll lock เหมือน Mobile หรือไม่? กด Esc ปิดได้บน Tablet/Mobile หรือไม่?
7. ไม่มี hover/focus state ของรายการย่อยและปุ่ม Explore ในดีไซน์
8. ปุ่ม Hamburger (สถานะปิดเมนู) ไม่ปรากฏในภาพ — มีเฉพาะสถานะเปิด (X)
9. Accordion บน Tablet/Mobile เริ่มต้นหุบเสมอหรือไม่ และกางได้ครั้งละหนึ่งเท่านั้น?
