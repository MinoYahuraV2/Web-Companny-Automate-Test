/**
 * ค่าคาดหวังของหน้า Contact Us
 * ที่มา: figma/contact-us.png และ testcases/testcases_contact-us.csv
 */
export const CONTACT_PAGE = {
  h1: 'Contact Us',
  heroRatio: { desktop: 1512 / 679, tablet: 834 / 375, mobile: 390 / 206 },
  companyHeading: 'EVENTPASS GROUP',
  company: 'Eventthai Co., Ltd.',
  address: '47/313 Popular Road, Ban Mai Subdistrict, Pak Kret District, Nonthaburi 11120',
  tel: { text: 'Tel.02 115 4050', number: '02 115 4050', href: 'tel:021154050' },
  email: { text: 'Email contact: info@eventpass.co', address: 'info@eventpass.co', href: 'mailto:info@eventpass.co' },
  formDescription:
    'We bring together creativity, technology, media, and innovation to create meaningful experiences, connect people, and empower businesses through a complete ecosystem of solutions.',
  mapDomain: /^https:\/\/([a-z]+\.)?google\.com\/maps/,
} as const;
