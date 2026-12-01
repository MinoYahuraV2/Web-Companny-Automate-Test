/**
 * ค่าคาดหวังของ Navbar และเมนู "Solution for Event"
 * ที่มา: figma/menu.png (Dev Notes + Link map) และ testcases/testcases_menu.csv
 * href ในตารางนี้เป็นแบบไม่มีภาษา ใช้ localePath() จาก routes.ts แปลงเป็น /en/...
 */
export interface MenuLink {
  label: string;
  href: string;
  /** รหัสเคส Link map ใน testcases_menu.csv */
  caseId: string;
}

export interface SolutionGroup {
  heading: string;
  explore: MenuLink;
  items: MenuLink[];
}

export const NAV_LABELS = {
  /** ลำดับซ้ายไปขวาบน Navbar Desktop (MN001) */
  desktopOrder: ['Home', 'About Us', 'Solution for Event', 'Contact Us', 'EN', 'TH', 'Get in Touch'],
  /** ลำดับรายการในเมนู Tablet / Mobile (MN040, MN051) */
  menuItems: ['Home', 'About Us', 'Solution for Event', 'Contact Us'],
  home: 'Home',
  aboutUs: 'About Us',
  solutions: 'Solution for Event',
  contactUs: 'Contact Us',
  getInTouch: 'Get in Touch',
  en: 'EN',
  th: 'TH',
} as const;

export const SOLUTION_MENU: SolutionGroup[] = [
  {
    heading: 'Platform for Event',
    explore: { label: 'Explore Platform', href: '/solutions/platform', caseId: 'MN061' },
    items: [
      { label: 'Event & Lifestyle Platform', href: '/solutions/platform#eventpass', caseId: 'MN062' },
      { label: 'B2B Networking Platform', href: '/solutions/platform#eventmate', caseId: 'MN063' },
      { label: 'Event Management Platform', href: '/solutions/platform#eventconnex', caseId: 'MN064' },
    ],
  },
  {
    heading: 'Service for Event',
    explore: { label: 'Explore Service', href: '/solutions/service', caseId: 'MN065' },
    items: [
      { label: 'Business Matching Solution', href: '/solutions/service#business-matching', caseId: 'MN066' },
      // Figma เขียน "Register and Ticketing Solution *" ดอกจันยังไม่รู้ความหมาย (Q-003)
      { label: 'Register and Ticketing Solution', href: '/solutions/service#registration-ticketing', caseId: 'MN067' },
      { label: 'Event Tools & Interactions', href: '/solutions/service#event-tools', caseId: 'MN068' },
      { label: 'Event Promotion', href: '/solutions/service#event-promotion', caseId: 'MN069' },
    ],
  },
  {
    heading: 'Media for Event',
    explore: { label: 'Explore Media', href: '/solutions/media', caseId: 'MN070' },
    items: [
      { label: 'Content Service', href: '/solutions/media#content-service', caseId: 'MN071' },
      { label: 'Influencer Connect', href: '/solutions/media#influencer-connect', caseId: 'MN072' },
      { label: 'Marketing Solution', href: '/solutions/media#marketing-solution', caseId: 'MN073' },
    ],
  },
  {
    heading: 'Tech for Event',
    explore: { label: 'Explore Tech', href: '/solutions/tech', caseId: 'MN074' },
    items: [
      { label: 'Visitor Platform', href: '/solutions/tech#visitor', caseId: 'MN075' },
      { label: 'Organizer Platform', href: '/solutions/tech#organizer', caseId: 'MN076' },
      { label: 'Venue Platform', href: '/solutions/tech#venue', caseId: 'MN077' },
      { label: 'Government Platform', href: '/solutions/tech#government', caseId: 'MN078' },
      { label: 'Exhibitor Platform', href: '/solutions/tech#exhibitor', caseId: 'MN079' },
      { label: 'Commerce Platform', href: '/solutions/tech#commerce', caseId: 'MN080' },
      { label: 'Data intelligence Platform', href: '/solutions/tech#data-intelligence', caseId: 'MN081' },
    ],
  },
];

/** หมวด Tech แบ่ง 2 คอลัมน์บน Desktop (MN035) */
export const TECH_COLUMNS = {
  left: ['Visitor Platform', 'Organizer Platform', 'Venue Platform', 'Government Platform'],
  right: ['Exhibitor Platform', 'Commerce Platform', 'Data intelligence Platform'],
};

/** ระยะเผื่อ navbar ของ section anchor (figma/menu.png Dev Notes: scroll-margin-top) */
export const ANCHOR_OFFSET = { desktop: 96, collapsed: 80, tolerance: 4 };

/** ขนาด mega menu panel ที่ viewport 1512 (figma/menu.png Dev Notes) */
export const MEGA_PANEL = { width: 1469, radius: 24 };

/** เวลาปิด mega menu หลัง mouse leave (CSV MN022: ปิดภายใน 1 วินาที) */
export const MOUSE_LEAVE_CLOSE_MS = 1000;
