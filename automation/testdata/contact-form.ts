/**
 * ค่าคาดหวังของฟอร์มติดต่อ (ใช้ร่วมกัน: Home, Contact Us, popup Get in Touch)
 * ที่มา: figma/get-in-touch.png, figma/contact-us.png และ testcases_*.csv
 */
export const CONTACT_FORM = {
  heading: 'Get in Touch',
  labels: { name: 'Name', email: 'Company Email', phone: 'Phone', interest: 'Your Interest', message: 'Your Message' },
  placeholders: {
    name: 'Your name',
    email: 'Your company email',
    phone: 'Your phone',
    interest: 'Select an option',
    message: 'Your message...',
  },
  labelsTh: {
    name: { label: 'ชื่อ *', placeholder: 'กรอกชื่อของคุณ' },
    email: { label: 'อีเมลบริษัท *', placeholder: 'กรอกอีเมลบริษัท' },
    phone: { label: 'เบอร์โทรศัพท์', placeholder: 'กรอกเบอร์โทรศัพท์' },
    interest: { label: 'สิ่งที่คุณสนใจ *', placeholder: 'เลือกหัวข้อที่สนใจ' },
    message: { label: 'ข้อความ', placeholder: 'พิมพ์ข้อความของคุณ...' },
    submit: 'ส่งข้อความ',
  },
  submit: 'SEND MESSAGE',
  defaultCountryCode: '+66',
  interestOptions: [
    { label: 'Platform for Event', desc: 'Eventpass App, eventmate, EventConnex' },
    { label: 'Service for Event', desc: 'Business Matching, Registration & Ticketing, Event Tools, Event Promotion' },
    { label: 'Media for Event', desc: 'Content, Influencer Connect, Marketing Solution' },
    { label: 'Tech for Event', desc: 'Visitor, Organizer, Venue, Exhibitor Platform & more' },
    { label: 'Other / General Inquiry', desc: 'Not sure yet? Tell us what you need' },
  ],
  /** ข้อมูลทดสอบ (ไม่ใช่ข้อมูลจริง ใช้กับ mock เท่านั้น) */
  valid: { name: '[QA TEST] Nattaya Srisuk', email: 'qa.test@example.com', phone: '812345678', message: '[QA TEST] mock submission' },
} as const;
