# Web Companny – EVP Group Corporate Website (QA Automation)

โปรเจกต์ทดสอบเว็บไซต์องค์กรของ EVP Group ต่อยอดจากโปรเจกต์ `C:\Jobs` (Robot Framework) รอบนี้ใช้ **Playwright Test (TypeScript)**

## บทบาท

| บทบาท | ผู้รับผิดชอบ | งาน |
|---|---|---|
| QA + BA | AWS Quick | สรุป requirement รายหน้าจาก Figma, เขียน Test Case, Test Plan |
| Dev Automate | Kiro | เขียนโค้ดเทส, config, locator |

## โครงสร้าง

```
Web Companny/
├── docs/
│   ├── requirements/      สเปกรายหน้า (QA+BA)
│   ├── test-plan.md
│   └── questions.md       คำถามถึง dev / ทีม
├── figma/                 ภาพดีไซน์ 14 หน้า (ไม่อยู่ใน git ดูหัวข้อ "ภาพ Figma")
├── testcases/             CSV Test Case รายหน้า (ใช้หัวคอลัมน์ตาม _template.csv)
├── automation/            โปรเจกต์ Playwright
│   ├── playwright.config.ts
│   ├── tests/<หน้า>/      home, menu, about-us, get-in-touch, solutions,
│   │                      contact-us, chat-ai, legal, not-found, smoke
│   ├── pages/             Page Object (locator อยู่ในคลาสของหน้า)
│   ├── fixtures/base.ts   test ที่มีตัวกัน SKIP (manual / ไม่มี BASE_URL / ห้ามส่งฟอร์ม)
│   ├── utils/             env, tags, viewports
│   ├── testdata/          ค่าคาดหวังรายหน้า
│   └── .env.example
├── reports/               ผลรัน (html/ และ test-results/)
├── NOTES.md               สิ่งค้าง / บั๊ก
└── README.md
```

## ติดตั้ง

ต้องมี Node.js 20 ขึ้นไป บน PowerShell ของเครื่องนี้ให้ใช้ `npm.cmd` / `npx.cmd` (เครื่องปิดการรันสคริปต์ .ps1)

```powershell
cd "C:\Web Companny\automation"
npm.cmd install
npx.cmd playwright install chromium webkit
Copy-Item .env.example .env   # แล้วใส่ BASE_URL
```

## ภาพ Figma

โฟลเดอร์ `figma/` ไม่อยู่ใน git (อยู่ใน `.gitignore` และไม่ใช้ Git LFS) เพราะภาพ 14 ไฟล์รวมราว 150 MB และมีต้นฉบับอยู่แล้ว 2 ที่
- ไฟล์ Figma ของทีม (ต้นฉบับจริง)
- `C:\Users\Asus\Documents\Web Companny Figma\` (ภาพ export ชื่อไฟล์มี ✅ / ⏰ นำหน้า ซึ่งไม่มีความหมาย)

ถ้า clone ใหม่ ให้คัดลอกจากโฟลเดอร์ข้างบนมาไว้ที่ `figma/` แล้วเปลี่ยนชื่อตามตารางนี้

| ชื่อใน `figma/` | ไฟล์ต้นฉบับ |
|---|---|
| home.png | Home.png |
| menu.png | Menu.png |
| about-us.png | About Us.png |
| get-in-touch.png | Get in Touch.png |
| solution-platform.png | Our Solution __ EVP Platform.png |
| solution-service.png | Our Solution __ EVP Service.png |
| solution-media.png | Our Solution __ EVP Media.png |
| solution-tech.png | Our Solution __ EVP Tech.png |
| chat-ai.png | Chat AI.png |
| contact-us.png | Contact Us.png |
| 404.png | 404 __ Page Not Found.png |
| cookies-policy.png | Footer Menu __ Cookies Policy.png |
| privacy-policy.png | Footer Menu __ Privacy Policy.png |
| terms-and-conditions.png | Footer Menu __ Term and Conditions.png |

## Project (ขนาดจอ × browser)

| project | browser | ขนาด | หมายเหตุ |
|---|---|---|---|
| `desktop` | Chromium | 1512×982 | |
| `tablet-chromium` | Chromium | 834×1194 | isMobile, hasTouch |
| `tablet-webkit` | WebKit (Safari) | 834×1194 | isMobile, hasTouch |
| `mobile-chromium` | Chromium | 390×844 | isMobile, hasTouch |
| `mobile-webkit` | WebKit (Safari) | 390×844 | isMobile, hasTouch |

## ตัวแปร env (`automation/.env`)

| ตัวแปร | ความหมาย |
|---|---|
| `BASE_URL` | URL เว็บที่ทดสอบ ถ้าไม่ตั้ง เทสที่เปิดเว็บจะ SKIP พร้อมบอกเหตุผล ถ้าตั้งผิดรูปแบบ จะหยุดพร้อมข้อความ error |
| `ALLOW_SUBMIT` | `yes` = ให้เคส `@submit` กดส่งฟอร์มจริง ค่าอื่น = SKIP (ดีฟอลต์ไม่ส่ง) request ที่เปลี่ยนข้อมูลและไม่ได้ mock จะถูกบล็อกเสมอ |
| `WORKERS` | จำนวน worker ค่าเริ่มต้น 2 (UAT ใช้ร่วมกับทีม อย่าตั้งสูง) |

ตั้งชั่วคราวใน PowerShell ได้ เช่น `$env:BASE_URL = "https://..."`

## วิธีรัน (ใน `automation/`)

```powershell
npx.cmd playwright test                          # ทุกเทส ทุกขนาดจอ
npx.cmd playwright test --list                   # ดูรายการเทส ไม่รันจริง
npx.cmd playwright test tests/menu               # รายหน้า
npx.cmd playwright test --project=mobile-webkit  # ราย project (ดูตารางข้างบน)
npx.cmd playwright test --project="tablet-*"     # รายขนาดจอ ทุก browser
npx.cmd playwright test --project="*-webkit"     # ราย browser: WebKit ทุกขนาดจอ
npx.cmd playwright test --project=desktop --project=mobile-chromium   # หลาย project
npx.cmd playwright test --grep "@MN001"          # รายเคส
npx.cmd playwright test --grep "@desktop"        # เคสที่ CSV ระบุว่าเฉพาะ Desktop
npx.cmd playwright test --grep "@automate" --grep-invert "@assumption"   # ตาม tag
npx.cmd playwright show-report ../reports/html   # เปิดรายงาน
npm.cmd run typecheck                            # ตรวจ TypeScript
```

## Tag

| Tag | ความหมาย |
|---|---|
| `@automate` | เคสอัตโนมัติ |
| `@manual` | เคส manual มีไว้ให้ตรง CSV จะ SKIP เสมอ |
| `@visual` | เคส visual (เทียบ Figma ด้วยตา) จะ SKIP เสมอ |
| `@desktop` `@tablet` `@mobile` | ขนาดจอตามคอลัมน์ Viewport ใน CSV ไม่มี tag = ทุกขนาด project อื่น SKIP |
| `@assumption` | ค่าคาดหวังยังรอทีมยืนยัน |
| `@needs-data` | ต้องมีข้อมูลเฉพาะบนเว็บ |
| `@submit` | กดส่งฟอร์มจริง รันเมื่อ `ALLOW_SUBMIT=yes` |
| `@HM001` ฯลฯ | รหัสเคส ตรงกับ `Check list ID` ใน CSV |

ชื่อเทสและ tag ทั้งหมดอ่านจาก `testcases/testcases_<page>.csv` ตอนรัน (ไม่ต้องพิมพ์เอง)

ตัวอย่างการเขียนเทส:

```ts
import { test, expect } from '../../fixtures/base';
import { caseMeta } from '../../fixtures/case-test';
import { gotoRoute } from '../../utils/navigation';

const tc = caseMeta('home'); // อ่าน testcases/testcases_home.csv

test(...tc('HM001'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, '/'); // เปิด /en/ ปิด cookie banner และ SKIP ถ้าหน้ายังไม่พัฒนา
});
```

## ความปลอดภัย
- ห้ามใส่รหัสผ่าน / ข้อมูลลับในโค้ด ใช้ `.env` เท่านั้น (ไฟล์ `.env` ไม่ขึ้น git)
- เทสฟอร์มไม่กดส่งจริงโดยดีฟอลต์ ต้องตั้ง `ALLOW_SUBMIT=yes`
- git เป็น local เท่านั้น ยังไม่ตั้ง remote
