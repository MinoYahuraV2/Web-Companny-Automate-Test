# Chat AI

> ที่มา: `figma/chat-ai.png` (6231×12180 px) — ทำจากภาพดีไซน์เท่านั้น ยังไม่มี URL จริง

## ภาพรวม
- วิดเจ็ตแชท AI assistant ลอยบนหน้าเว็บ (ตัวอย่างวางบน Homepage "PASSION FOR EVENTS") ใช้ตอบคำถามเรื่องโซลูชันของ Eventpass Group และพาไปขอ demo / ติดต่อทีมขาย
- หัวข้อบอร์ดใน Figma: "Dev Notes · Chat AI" (การ์ด Dev Notes 5 ใบ ด้านซ้าย)
- มี 4 แถว (state) × 3 อุปกรณ์ = 12 frame
- ความกว้าง frame ในไฟล์ export (px ของภาพ ไม่ใช่ค่าใน Figma โดยตรง): Desktop ≈1516, Tablet ≈836, Mobile ≈396 — สเกล export ไม่ระบุ (อาจเป็น 1440/768/375 ×~1.05 — ต้องยืนยัน)
- ชื่อ frame ที่อ้างใน Dev Notes: "Desktop/ Homepage - Chat Open", "Tablet/ Modal Chat", "Mobile/ Modal Chat"
- Mobile mockup แสดง status bar 9:41 และ URL `eventthai.com`

| แถว | State |
|---|---|
| 1 | Welcome (เปิดแชทครั้งแรก) |
| 2 | Conversation + quick reply chips + typing indicator |
| 3 | Error – AI ตอบไม่ได้ |
| 4 | Offline / ข้อความส่งไม่สำเร็จ |

## โครงสร้างหน้า
1. **Floating Chat Button** มุมขวาล่าง (วงกลมไล่สีส้ม) — ขณะแชทเปิด ไอคอนเป็น "×"
2. **Chat panel / modal**
   - Header: โลโก้วงกลมดำ "EVENTPASS GROUP" + ชื่อ "Eventpass Group" + ปุ่มปิด X
   - พื้นที่ข้อความ (scroll ได้)
   - Input: placeholder "Typing your message..." + ปุ่มส่งวงกลม (ไอคอนเครื่องบินกระดาษ ไล่สี)
3. **ข้อความใน Welcome state (verbatim)**
   - "\"Welcome to Eventpass Group! How can we assist you in exploring our solutions today?\""
   - Bubble ส้ม: "To request a demo, please fill out the form at the link below: **Demo Form** Should you have any more queries, reach out to us at **info@eventpass.co**"
4. **ตัวอย่างบทสนทนา (verbatim)**
   - บอท: "Absolutely! Our Registration & Ticketing Solution covers online registration, e-tickets with QR check-in and on-site badge printing. How many attendees are you expecting?" (10:24)
   - ผู้ใช้: "Around 5,000 visitors and 200 exhibitors." (10:25)
   - บอท: "Great — for that scale we recommend pairing it with Business Matching, so visitors can book meetings with exhibitors before the show. Would you like a demo?" (10:25)
   - Chips: "Book a demo" · "Talk to sales" · "See pricing"
   - ผู้ใช้: "Book a demo, please." (10:26) → typing indicator (3 จุด)
5. **Error bubble (verbatim)**: "Sorry, I couldn't respond just now. Something went wrong on our side — please try again." + ปุ่ม "Try again" + ข้อความเล็กสีแดง "Failed to respond"
6. **Offline (verbatim)**: แบนเนอร์เหลือง ไอคอน wifi ขีดฆ่า "You're offline" / "Reconnecting… Your message will be sent when you're back online." ; bubble ผู้ใช้สีจาง + "Not sent · Tap to retry" ; input placeholder "Waiting for connection…" และปุ่มส่งจาง (disabled)

## องค์ประกอบที่โต้ตอบได้
- **Launcher**: อยู่มุมขวาล่าง ลอยเหนือเนื้อหาทุกหน้า; z-index เหนือ content แต่อยู่ใต้ Cookie bar และ popup Get in Touch; Hover (Desktop) ขยายเล็กน้อย + เงา; แตะ (Tablet/Mobile) pressed state; คลิก → เปิดแชท
- **ปิด**: ปุ่ม X, กด Esc (Desktop); ปิดแล้วเก็บบทสนทนาไว้ใน session เปิดใหม่คุยต่อได้ (ในภาพ launcher เปลี่ยนเป็น × ขณะเปิด — น่าจะใช้ปิดได้ด้วย ยังไม่ระบุ)
- **Input**: Enter = ส่ง · Shift+Enter = ขึ้นบรรทัดใหม่ · ปุ่มส่ง disabled เมื่อช่องว่าง · จำกัด ~1,000 ตัวอักษร
- **Quick reply chips**: กด chip = ส่งข้อความนั้นทันทีเหมือนผู้ใช้พิมพ์เอง; กดแล้ว chips ชุดเก่าหายไป; chip "Book a demo" / "Talk to sales" เปิด popup Get in Touch โดยเลือก Your Interest ให้ตามบริบท
- **Typing indicator**: จุด 3 จุด ระหว่างรอคำตอบ
- **Auto-scroll**: ไปข้อความล่าสุด ยกเว้นผู้ใช้กำลังเลื่อนขึ้นอ่านข้อความเก่า
- **Timestamp**: HH:mm ใต้ bubble
- **Error**: trigger = API error หรือไม่มีคำตอบภายใน ~20 วินาที → bubble พื้นแดงอ่อน + "Failed to respond" + ปุ่ม Try again; Try again = ส่งคำถามเดิมซ้ำ (ไม่ต้องพิมพ์ใหม่); error ซ้ำตั้งแต่ 2 ครั้งขึ้นไป → แสดงตัวเลือก "Contact our team" เปิดฟอร์ม Get in Touch (ไม่มีภาพ state นี้)
- **Offline**: แบนเนอร์ + "Not sent · Tap to retry" + input disabled (ไม่มีใน Dev Notes — มีแต่ในภาพ)
- **ลิงก์**: "Demo Form", "info@eventpass.co" (ปลายทางไม่ระบุ)
- **Empty state**: ไม่พบ frame แยก — Welcome state ทำหน้าที่แทน

## ความต่างระหว่าง Desktop / Tablet / Mobile
- Desktop: panel ลอยมุมขวาล่าง ผู้ใช้ยังเลื่อนดูหน้าเว็บด้านหลังได้; ปิดด้วย Esc ได้; Hover state บน launcher
- Tablet / Mobile (Dev Notes): modal เต็มจอจากด้านล่าง · ล็อก scroll ของหน้าเว็บด้านหลัง; ใช้ pressed state แทน hover
- จากภาพ: Mobile เป็นเต็มจอจริง (header ต่อจาก URL bar) แต่ **Tablet ในภาพยังเป็น panel ลอยมีขอบมน ไม่เต็มจอ** + เห็น launcher × ด้านล่าง → ขัดกับ Dev Notes
- Mobile: ไม่เห็น launcher ขณะ modal เปิด

## Dev Notes / กติกาที่ระบุในดีไซน์
(ถอดความจากการ์ด Dev Notes — ข้อความเดิม)
**01 · Floating Chat Button** — อยู่มุมขวาล่าง ลอยเหนือเนื้อหาทุกหน้า (component: Chat Button) · ลำดับชั้น: อยู่เหนือ content แต่อยู่ใต้ Cookie bar และ popup Get in Touch · Hover (Desktop): ขยายเล็กน้อย + เงา · แตะ (Tablet/Mobile): pressed state · Click > ไปที่ Desktop > Desktop/ Homepage - Chat Open; Tablet > Tablet/ Modal Chat; Mobile > Mobile/ Modal Chat
**02 · เปิด / ปิดแชท** — Desktop: panel ลอยมุมขวาล่าง ผู้ใช้ยังเลื่อนดูหน้าเว็บด้านหลังได้ · Tablet / Mobile: modal เต็มจอจากด้านล่าง · ล็อก scroll ของหน้าเว็บด้านหลัง · ปิด: ปุ่ม X, กด Esc (Desktop) · ปิดแล้วเก็บบทสนทนาไว้ใน session เปิดใหม่คุยต่อได้
**03 · Welcome state** — ข้อความต้อนรับจากบอท + quick reply chips (คำถามแนะนำ) · กด chip = ส่งข้อความนั้นทันที เหมือนผู้ใช้พิมพ์เอง · แจ้งว่าเป็น AI assistant พร้อมลิงก์ Privacy Policy (PDPA)
**04 · Conversation** — Bubble ผู้ใช้ (ขวา · สีส้ม) / บอท (ซ้าย · สีเทา) + เวลา HH:mm ใต้ bubble · Typing indicator (จุด 3 จุด) ระหว่างรอคำตอบ · Auto-scroll ไปข้อความล่าสุด ยกเว้นผู้ใช้กำลังเลื่อนขึ้นอ่านข้อความเก่า · Quick reply ใต้คำตอบบอท: กดแล้วส่งข้อความ และ chips ชุดเก่าหายไป · Input: Enter = ส่ง · Shift+Enter = ขึ้นบรรทัดใหม่ · ปุ่มส่ง disabled เมื่อช่องว่าง · จำกัด ~1,000 ตัวอักษร · แนะนำ: chip "Book a demo" / "Talk to sales" เปิด popup Get in Touch โดยเลือก Your Interest ให้ตามบริบท
**05 · Error – AI ตอบไม่ได้** — Trigger: API error หรือไม่มีคำตอบภายใน ~20 วินาที · แสดง bubble พื้นแดงอ่อน + ข้อความ "Failed to respond" + ปุ่ม Try again · Try again = ส่งคำถามเดิมซ้ำ (ไม่ต้องพิมพ์ใหม่) · Error ซ้ำตั้งแต่ 2 ครั้งขึ้นไป: แสดงตัวเลือก "Contact our team" เปิดฟอร์ม Get in Touch · Click > ไปที่ Try again > Conversation (ตัวอย่างใน prototype)

## สิ่งที่ทดสอบได้
> คำตอบ AI เป็น non-deterministic — automation ให้ assert โครงสร้าง/สถานะ (มี bubble บอท, timestamp รูปแบบ, chips) ไม่ assert เนื้อความ; ใช้ `page.route()` mock API สำหรับ state ที่ต้องการแน่นอน (typing, error, timeout)

**Launcher / เปิด-ปิด**
- [automate] Launcher แสดงมุมขวาล่างทุกหน้า ทั้ง 3 viewport
- [automate] คลิก launcher → panel/modal เปิด, header "Eventpass Group" + ปุ่ม X มองเห็น
- [automate] ปิดด้วยปุ่ม X; Desktop ปิดด้วย Esc
- [automate] ปิดแล้วเปิดใหม่ บทสนทนาเดิมยังอยู่ (ภายใน session); session ใหม่ (context ใหม่) เริ่มใหม่
- [automate] Desktop: เลื่อนหน้าเว็บด้านหลังได้ขณะแชทเปิด; Tablet/Mobile: body scroll ถูกล็อก
- [automate] Cookie bar และ popup Get in Touch อยู่เหนือ launcher (z-index / elementFromPoint)
- [visual] Hover launcher (Desktop) ขยาย + เงา; pressed state บน touch
- [visual] Mobile/Tablet modal เต็มจอจากด้านล่าง (ตามที่ตกลงหลังตอบคำถาม)

**Welcome**
- [automate] ข้อความต้อนรับ "Welcome to Eventpass Group! How can we assist you in exploring our solutions today?" แสดงเมื่อเปิดครั้งแรก
- [automate] ลิงก์ "Demo Form" และ "info@eventpass.co" (mailto) มี href ถูกต้อง
- [automate] มีข้อความแจ้งว่าเป็น AI assistant + ลิงก์ Privacy Policy (ถ้า implement ตาม Dev Notes)
- [automate] Welcome chips (ถ้ามี) กดแล้วส่งข้อความเป็น bubble ผู้ใช้

**Input / ส่งข้อความ**
- [automate] Placeholder "Typing your message..."
- [automate] ปุ่มส่ง disabled เมื่อช่องว่าง / มีแต่ช่องว่าง (whitespace — ต้องยืนยัน)
- [automate] Enter ส่ง; Shift+Enter ขึ้นบรรทัดใหม่ไม่ส่ง
- [automate] จำกัด ~1,000 ตัวอักษร (พิมพ์/วาง 1,001 ตัว)
- [automate] ส่งแล้ว input ถูกล้าง; bubble ผู้ใช้ชิดขวา + timestamp รูปแบบ `^\d{2}:\d{2}$`
- [automate] Typing indicator ปรากฏระหว่างรอ และหายเมื่อได้คำตอบ (mock delay)
- [automate] ได้ bubble บอทชิดซ้ายพร้อม timestamp (ไม่ตรวจเนื้อความ)

**Quick reply**
- [automate] กด chip "See pricing" → ส่งข้อความเท่ากับ label chip; chips ชุดเก่าหายไป
- [automate] กด "Book a demo"/"Talk to sales" → popup Get in Touch เปิด และ Your Interest ถูกเลือกไว้
- [automate] Auto-scroll ไปข้อความล่าสุดเมื่อมีข้อความใหม่; ไม่ scroll ถ้าผู้ใช้เลื่อนขึ้นอยู่

**Error**
- [automate] Mock API 500 → bubble "Sorry, I couldn't respond just now. Something went wrong on our side — please try again." + "Try again" + "Failed to respond"
- [automate] Mock ไม่ตอบ >20 วินาที → error state (ใช้ fake clock)
- [automate] Try again ส่ง request คำถามเดิมซ้ำ (ตรวจ payload) โดยไม่ต้องพิมพ์
- [automate] Error ครั้งที่ 2 → ตัวเลือก "Contact our team" → ฟอร์ม Get in Touch
- [visual] Bubble error พื้นแดงอ่อน

**Offline**
- [automate] `context.setOffline(true)` → แบนเนอร์ "You're offline" + "Reconnecting… Your message will be sent when you're back online."
- [automate] Input placeholder "Waiting for connection…" และปุ่มส่ง disabled
- [automate] ข้อความที่ส่งไม่ได้แสดง "Not sent · Tap to retry"; แตะแล้ว retry; online กลับมา → ส่งอัตโนมัติ
- [visual] bubble ผู้ใช้สีจาง, แบนเนอร์เหลือง

**ทั่วไป / Responsive**
- [visual] Screenshot เทียบดีไซน์ ทุก state × 3 viewport (mask timestamp และคำตอบ AI)
- [manual] คุณภาพ/ความถูกต้องของคำตอบ AI, การจัดการภาษาไทย, tone
- [manual] Accessibility: focus trap ใน modal, focus กลับ launcher หลังปิด, aria-label ปุ่ม X/ส่ง, screen reader อ่านข้อความใหม่ (aria-live)
- [manual] ทดสอบบนอุปกรณ์จริง (virtual keyboard บัง input บน Mobile)

รวม 37 รายการ

## คำถาม/จุดไม่ชัดเจน
1. Tablet: Dev Notes บอก modal เต็มจอจากด้านล่าง แต่ภาพ Tablet เป็น panel ลอย — ยึดอะไร?
2. Welcome state ใน Dev Notes มี quick reply chips + ข้อความแจ้ง AI + ลิงก์ Privacy Policy (PDPA) แต่ภาพไม่มี — ข้อความ/chips จริงคืออะไร?
3. Offline state มีแค่ในภาพ ไม่มีกติกาใน Dev Notes — ส่งอัตโนมัติเมื่อกลับมา online หรือต้อง Tap to retry? เก็บคิวกี่ข้อความ?
4. ไม่มีภาพ state "Contact our team" (error ≥2 ครั้ง) — นับต่อข้อความหรือต่อ session? หน้าตาเป็นอย่างไร?
5. ข้อความต้อนรับมีเครื่องหมายคำพูด "..." ครอบ — ตั้งใจหรือไม่?
6. "Demo Form" ลิงก์ไปไหน (popup Get in Touch หรือหน้าอื่น)? info@eventpass.co เป็น mailto?
7. ~1,000 ตัวอักษร / ~20 วินาที — ค่าแน่นอนคือเท่าไร? เกินแล้วตัดหรือแสดงตัวนับ/ข้อความเตือน?
8. Launcher ขณะเปิดแสดง × — กดแล้วปิดแชทหรือไม่? Mobile ซ่อน launcher ขณะเปิดใช่หรือไม่?
9. บทสนทนาเก็บใน sessionStorage หรือ server? หมดอายุเมื่อไร? รองรับภาษาไทย/สลับภาษา TH/EN ไหม?
10. ความกว้าง frame จริงใน Figma (ภาพ export ≈1516/836/396 px) และขนาด panel Desktop
11. "Your Interest" ใน Get in Touch มีค่าอะไรบ้าง และ map กับ chip อย่างไร? "See pricing" ทำอะไร?
12. มี test hook / mock endpoint ของ AI API สำหรับ automation หรือไม่?
