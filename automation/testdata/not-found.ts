/**
 * ค่าคาดหวังของหน้า 404
 * ที่มา: figma/404.png และ testcases/testcases_404.csv
 */
export const NOT_FOUND = {
  /** path ที่ไม่มีอยู่จริงที่ใช้ทดสอบ */
  missingPath: '/en/this-page-does-not-exist',
  nestedMissingPath: '/en/solutions/unknown/deep',
  code: '404',
  heading: 'Page not found',
  description: "Sorry, the page you're looking for doesn't exist or may have been moved. Let's get you back on track.",
  chipsIntro: 'Or explore our solutions',
  backToHome: 'BACK TO HOME',
  contactUs: 'CONTACT US',
  titlePattern: /page not found|404/i,
  chips: [
    { label: 'EVP Platform', route: '/solutions/platform', caseId: 'NF022' },
    { label: 'EVP Service', route: '/solutions/service', caseId: 'NF023' },
    { label: 'EVP Media', route: '/solutions/media', caseId: 'NF024' },
    { label: 'EVP Tech', route: '/solutions/tech', caseId: 'NF025' },
  ],
  footer: {
    company: 'Eventthai Co., Ltd.',
    columns: ['Service', 'About', 'Company'],
    policyLinks: ['Cookies Policy', 'Term and Conditions', 'Privacy Policy'],
  },
} as const;
