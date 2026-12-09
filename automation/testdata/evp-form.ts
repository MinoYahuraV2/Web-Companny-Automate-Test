import { ROUTES } from './routes';

/**
 * ฟอร์ม Get in Touch ท้ายหน้า EVP (Platform / Service / Media / Tech) GT085–GT100
 * ที่มา: testcases/testcases_get-in-touch.csv (GT085–GT100), docs/requirements/solution-*.md
 * และคำตอบ Q-090 (หัวหน้า 2026-12-09): หน้า EVP ซ่อนปุ่ม Get in Touch บน Navbar ใช้ฟอร์มท้ายหน้าแทน
 * ป้ายฟิลด์ / placeholder / ปุ่ม ใช้ค่าเดียวกับ CONTACT_FORM (testdata/contact-form.ts)
 */
export interface EvpOption {
  label: string;
  /** คำอธิบายใต้ชื่อตัวเลือก (Tech ไม่มี) */
  desc?: string;
}

export interface EvpForm {
  key: 'platform' | 'service' | 'media' | 'tech';
  route: string;
  /** หัวกลุ่มเหนือรายการตามดีไซน์ (ตัวพิมพ์ใหญ่ตาม Figma) */
  groupHeading: string;
  /** ข้อความใต้หัวกลุ่ม (เฉพาะ Tech) */
  groupHint?: string;
  multi: boolean;
  options: EvpOption[];
  /** ตำแหน่ง index ของตัวเลือกแรกหลังเส้นคั่น (ไม่มีเส้นคั่น = undefined) */
  separatorBefore?: number;
  /** ค่าที่ต้องอยู่ใน field source ของ payload */
  source: RegExp;
}

const OTHER_GENERAL = (others: string): EvpOption[] => [
  { label: 'Other Eventpass Solutions', desc: others },
  { label: 'General Inquiry', desc: 'Not sure yet? Tell us what you need' },
];

export const EVP_FORMS: Record<EvpForm['key'], EvpForm> = {
  platform: {
    key: 'platform',
    route: ROUTES.solutionPlatform,
    groupHeading: 'PLATFORM FOR EVENT',
    multi: false,
    options: [
      { label: 'Event & Lifestyle Platform', desc: 'Eventpass App, Eventpass Ticket, Eventpass Pass' },
      { label: 'B2B Networking Platform', desc: 'eventmate — Exhibitor & Visitor app, Scan, Business Card' },
      { label: 'Event Management Platform', desc: 'EventConnex — Registration, Ticketing, Broadcast & Engagement' },
      ...OTHER_GENERAL('Service, Media or Tech for Event'),
    ],
    separatorBefore: 3,
    source: /platform/i,
  },
  service: {
    key: 'service',
    route: ROUTES.solutionService,
    groupHeading: 'SERVICE FOR EVENT',
    multi: false,
    options: [
      { label: 'Business Matching Solution', desc: 'Connect buyers & sellers with pre-scheduled business meetings' },
      { label: 'Registration & Ticketing Solution', desc: 'One-stop registration, e-tickets, QR check-in & badge printing' },
      { label: 'Event Tools & Interactions', desc: 'Live polls, Q&A, lucky draw and audience engagement' },
      { label: 'Event Promotion', desc: 'Online & offline campaigns to reach the right audience' },
      ...OTHER_GENERAL('Platform, Media or Tech for Event'),
    ],
    separatorBefore: 4,
    source: /service/i,
  },
  media: {
    key: 'media',
    route: ROUTES.solutionMedia,
    groupHeading: 'MEDIA FOR EVENT',
    multi: false,
    options: [
      { label: 'Content Service', desc: 'Turn your event into engaging stories — photo, video & social content' },
      { label: 'Influencer Connect', desc: 'Reach every target audience with matched influencers & KOLs' },
      { label: 'Marketing Solution', desc: 'End-to-end campaigns that make your brand stand out' },
      ...OTHER_GENERAL('Platform, Service or Tech for Event'),
    ],
    separatorBefore: 3,
    source: /media/i,
  },
  tech: {
    key: 'tech',
    route: ROUTES.solutionTech,
    groupHeading: 'TECH FOR EVENT',
    groupHint: 'Select all that apply',
    multi: true,
    options: [
      'Registration & Ticketing',
      'Attendee Management',
      'Exhibitor Management',
      'Business Matching',
      'Venue & Space Management',
      'Payment & Wallet',
      'Analytics & Reporting',
      'AI & Automation',
      'Mobile App & Engagement',
      'Not sure yet',
    ].map((label) => ({ label })),
    source: /tech/i,
  },
};

export const EVP_LIST: EvpForm[] = Object.values(EVP_FORMS);
export const EVP_SINGLE: EvpForm[] = EVP_LIST.filter((f) => !f.multi);

export const EVP_SECTION = {
  heading: 'A complete solution for your events',
  /** bottom sheet ของ Tech บน Mobile (solution-tech.md) */
  techSheet: { title: "I'm interested in", subtitle: ['Tech for Event', 'Select all that apply'], done: /^Done \((\d+) selected\)$/i },
  /** bottom sheet ของ Platform / Service / Media บน Mobile */
  sheetTitle: 'Your Interest',
} as const;
