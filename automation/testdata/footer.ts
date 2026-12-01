/**
 * ค่าคาดหวังของ Footer (ใช้ร่วมทุกหน้า)
 * ที่มา: figma (คอมโพเนนต์ Desktop/Footer, Tablet/Footer, M/Footer) และ testcases_home.csv
 */
export const FOOTER = {
  companyEn: 'Eventthai Co., Ltd.',
  addressEn: '47/313 Popular Road, Ban Mai Subdistrict, Pak Kret District, Nonthaburi 11120',
  companyTh: 'บริษัท อีเว้นท์ไทย จำกัด',
  addressTh: '47/313 อาคารไคตัค ชั้น 5 ถนนป๊อปปูล่า ต.บ้านใหม่ อ.ปากเกร็ด จ.นนทบุรี 11120',
  columns: ['Service', 'About', 'Company'],
  serviceDesktop: ['Eventpass Platform', 'Eventpass Service', 'Eventpass Media', 'Eventpass Tech'],
  /** Tablet / Mobile ลำดับต่างจาก Desktop ตามดีไซน์ (Q-014) */
  serviceCollapsed: ['Eventpass Platform', 'Eventpass Media', 'Eventpass Service', 'Eventpass Tech'],
  serviceLinks: [
    { label: 'Eventpass Platform', route: '/solutions/platform', caseId: 'HM115' },
    { label: 'Eventpass Service', route: '/solutions/service', caseId: 'HM116' },
    { label: 'Eventpass Media', route: '/solutions/media', caseId: 'HM117' },
    { label: 'Eventpass Tech', route: '/solutions/tech', caseId: 'HM118' },
  ],
  aboutLinksEn: ['Eventpass Group', 'Leadership', 'Milestones'],
  aboutLinksTh: ['Eventpass Group', 'ผู้บริหาร', 'เส้นทางความสำเร็จ'],
  companyLinksEn: ['Contact Us', 'Careers'],
  companyLinksTh: ['ติดต่อเรา', 'ร่วมงานกับเรา'],
  legalLinks: [
    { label: 'Cookies Policy', route: '/cookies-policy', caseId: 'HM130' },
    { label: 'Term and Conditions', route: '/terms-and-conditions', caseId: 'HM131' },
    { label: 'Privacy Policy', route: '/privacy-policy', caseId: 'HM132' },
  ],
  copyright: '© 2026 Eventthai. All Rights Reserved.',
} as const;
