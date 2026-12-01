/**
 * ค่าคาดหวังของเมนู "Solution for Event"
 * ที่มา: figma/menu.png กล่อง "Dev Notes · Solution for Event menu" ตาราง Link map (URL + anchor)
 * สถานะ: ตาม Figma ยังไม่ได้เทียบกับเว็บจริง (ยังไม่มี URL)
 */
export interface MenuLink {
  label: string;
  href: string;
}

export interface SolutionGroup {
  heading: string;
  explore: MenuLink;
  items: MenuLink[];
}

export const SOLUTION_MENU: SolutionGroup[] = [
  {
    heading: 'Platform for Event',
    explore: { label: 'Explore Platform', href: '/solutions/platform' },
    items: [
      { label: 'Event & Lifestyle Platform', href: '/solutions/platform#eventpass' },
      { label: 'B2B Networking Platform', href: '/solutions/platform#eventmate' },
      { label: 'Event Management Platform', href: '/solutions/platform#eventconnex' },
    ],
  },
  {
    heading: 'Service for Event',
    explore: { label: 'Explore Service', href: '/solutions/service' },
    items: [
      { label: 'Business Matching Solution', href: '/solutions/service#business-matching' },
      // Figma เขียน "Register and Ticketing Solution *" มีดอกจัน ยังไม่รู้ความหมาย (docs/questions.md)
      { label: 'Register and Ticketing Solution', href: '/solutions/service#registration-ticketing' },
      { label: 'Event Tools & Interactions', href: '/solutions/service#event-tools' },
      { label: 'Event Promotion', href: '/solutions/service#event-promotion' },
    ],
  },
  {
    heading: 'Media for Event',
    explore: { label: 'Explore Media', href: '/solutions/media' },
    items: [
      { label: 'Content Service', href: '/solutions/media#content-service' },
      { label: 'Influencer Connect', href: '/solutions/media#influencer-connect' },
      { label: 'Marketing Solution', href: '/solutions/media#marketing-solution' },
    ],
  },
  {
    heading: 'Tech for Event',
    explore: { label: 'Explore Tech', href: '/solutions/tech' },
    items: [
      { label: 'Visitor Platform', href: '/solutions/tech#visitor' },
      { label: 'Organizer Platform', href: '/solutions/tech#organizer' },
      { label: 'Venue Platform', href: '/solutions/tech#venue' },
      { label: 'Government Platform', href: '/solutions/tech#government' },
      { label: 'Exhibitor Platform', href: '/solutions/tech#exhibitor' },
      { label: 'Commerce Platform', href: '/solutions/tech#commerce' },
      { label: 'Data intelligence Platform', href: '/solutions/tech#data-intelligence' },
    ],
  },
];
