/**
 * ค่าคาดหวังของหน้า Home
 * ที่มา: figma/home.png และ testcases/testcases_home.csv
 */
export const HOME = {
  stats: {
    values: ['15M+', '12+', '800+', '10M+'],
    labelsEn: ['Attendees Served', 'Years of Operations', 'Happy Clients', 'Total Followers'],
    labelsTh: ['ผู้เข้าร่วมงาน', 'ปีแห่งการดำเนินงาน', 'ลูกค้าที่ไว้วางใจ', 'ผู้ติดตามทั้งหมด'],
  },
  about: {
    headingEn: 'At EVENTPASS GROUP',
    textEn:
      'We provide everything your event needs—from technology to management, media to platforms. Our ecosystem-driven approach ensures seamless solutions tailored to every event and lifestyle.',
    headingTh: 'ที่ EVENTPASS GROUP',
    textTh:
      'เราดูแลทุกสิ่งที่งานอีเว้นท์ของคุณต้องการ ตั้งแต่เทคโนโลยี การบริหารจัดการ สื่อ ไปจนถึงแพลตฟอร์ม ด้วยแนวคิดแบบอีโคซิสเต็ม เราจึงมอบโซลูชันที่ลงตัวให้กับทุกงานและทุกไลฟ์สไตล์',
  },
  businessUnits: [
    { key: 'platform', name: 'EVENTPASS PLATFORM', word: 'Platform', descEn: 'All in one Solution for all your Event Need', route: '/solutions/platform', caseId: 'HM020' },
    { key: 'service', name: 'EVENTPASS SERVICE', word: 'Service', descEn: 'The Expert in Full Range of Event Service Technologies', route: '/solutions/service', caseId: 'HM021' },
    { key: 'media', name: 'EVENTPASS MEDIA', word: 'Media', descEn: 'Media for every Event and Lifestyle', route: '/solutions/media', caseId: 'HM022' },
    { key: 'tech', name: 'EVENTPASS TECH', word: 'Tech', descEn: 'One platform, Endless experiences', route: '/solutions/tech', caseId: 'HM023' },
  ],
  buTh: { desc: 'ผู้เชี่ยวชาญด้านเทคโนโลยีและบริการอีเว้นท์ครบวงจร', button: 'ดูเพิ่มเติม' },
  buExploreLabel: 'EXPLORE',
  solutions: {
    headingEn: 'Our Solution for Event',
    tabsEn: ['Platform', 'Media', 'Service', 'Tech'],
    headingTh: 'โซลูชันสำหรับงานอีเว้นท์',
    tabsTh: ['แพลตฟอร์ม', 'มีเดีย', 'บริการ', 'เทคโนโลยี'],
    /** banner ของ tab Platform (Desktop/Tablet) */
    platformBanner: {
      lead: 'ยกระดับธุรกิจของคุณด้วยบริการจาก',
      title: 'Eventpass Utility Lifestyle Platform',
      desc: 'ที่เชื่อมต่อประสบการณ์โลกออนไลน์ กับออฟไลน์แบบไม่สะดุด แอปพลิเคชันที่มีฟีเจอร์ครบครันที่ช่วยให้ธุรกิจอีเว้นท์ ร้านค้า สถานที่จัดงาน ปิดยอดขายและเพิ่มช่องทางการสื่อสาร การมองเห็นให้ธุรกิจได้อย่างมีประสิทธิภาพ',
      descMobile: 'ที่เชื่อมต่อโลกออนไลน์และออฟไลน์แบบไม่สะดุด แอปพลิเคชันที่ช่วยให้การบริหารจัดการธุรกิจและไลฟ์สไตล์ เป็นเรื่องง่าย ด้วยฟีเจอร์ที่ครบวงจร',
      chips: ['Eventpass Application', 'Eventpass Ticket', 'Eventpass Passport', 'Eventpass Travel'],
    },
    explore: [
      { tab: 'Platform', route: '/solutions/platform', caseId: 'HM041' },
      { tab: 'Media', route: '/solutions/media', caseId: 'HM042' },
      { tab: 'Service', route: '/solutions/service', caseId: 'HM043' },
      { tab: 'Tech', route: '/solutions/tech', caseId: 'HM044' },
    ],
  },
  customers: {
    headingEn: 'Our Trust Customer',
    tabsEn: ['Government and NPO', 'Corporate', 'Brands', 'Organizer'],
    defaultTab: 'Government and NPO',
    headingTh: 'ลูกค้าที่ไว้วางใจเรา',
    tabsTh: ['ภาครัฐและองค์กรไม่แสวงหากำไร', 'องค์กรเอกชน', 'แบรนด์', 'ผู้จัดงาน'],
    brands: [
      'UNIQLO', 'EMPORIUM', 'SIAM CENTER', 'Fashion Island', 'ไทวัสดุ', 'IKEA', 'SIAM DISCOVERY', 'Shopee', 'ICONSIAM',
      'ROBINSON', 'the nine', 'dtac 5G', 'on the table', "SWENSEN'S", 'watsons', 'AIS', 'PARAGON', 'eatigo',
      'PARADISE PARK', 'THE MALL', 'KARMART', 'KFC', 'ETUDE', 'Café Amazon', 'CPN Life', 'Lazada', "L'ORÉAL",
      'cute press', 'BEAUTRIUM', 'MAYBELLINE', 'Big C', 'AKA', 'cmg', 'NIVEA', 'fitflop', 'Pepper Lunch',
    ],
    tabletColumns: 6,
    mobileColumns: 3,
  },
  support: {
    heading: 'Eventpass Support',
    textEn: 'Questions? We are here to help you with all things Eventpass.',
    buttonEn: 'Contact Us',
    textTh: 'มีคำถาม? เราพร้อมช่วยเหลือคุณในทุกเรื่องของ Eventpass',
    buttonTh: 'ติดต่อเรา',
  },
  partners: {
    headingEn: 'Our Trust Partner',
    subEn: 'THE TRUST OF OUR PARTNERS IS KEY',
    textEn: 'This is the network where we grow together.',
    headingTh: 'พันธมิตรที่ไว้วางใจเรา',
    subTh: 'ความไว้วางใจจากพันธมิตรคือหัวใจสำคัญ',
    textTh: 'เครือข่ายที่เราเติบโตไปด้วยกัน',
    desktop: ['ตราหน่วยงาน', 'DITP', 'Grab Food', 'AIS', 'TEA', 'POP MART', 'House of EMILY', 'SWATCAT'],
    tabletPerPage: 6,
  },
  contact: {
    headingEn: 'A complete solution for your events',
    textEn:
      'We bring together creativity, technology, media, and innovation to create meaningful experiences, connect people, and empower businesses through a complete ecosystem of solutions.',
    headingTh: 'โซลูชันครบวงจร สำหรับงานอีเว้นท์ของคุณ',
    textTh: 'ทีมงานของเราพร้อมให้คำปรึกษาตั้งแต่การวางแผน การลงทะเบียน ไปจนถึงการวัดผลหลังจบงาน กรอกข้อมูลแล้วเราจะติดต่อกลับโดยเร็วที่สุด',
  },
} as const;
