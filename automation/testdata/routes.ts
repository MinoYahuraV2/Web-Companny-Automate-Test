/**
 * Route ของเว็บ
 * ที่มา: QA+BA ตรวจบน UAT 2026-12-01 เว็บแยกภาษาด้วย prefix /en/ และ /th/ และทุก path ลงท้ายด้วย /
 * ค่าคาดหวังใน Figma เขียนแบบไม่มีภาษา เช่น /solutions/platform#eventpass
 * ใช้ localePath() แปลงเป็น URL จริง เช่น /en/solutions/platform/#eventpass
 */
export type Lang = 'en' | 'th';

export const ROUTES = {
  home: '/',
  aboutUs: '/about-us',
  contact: '/contact',
  solutionPlatform: '/solutions/platform',
  solutionService: '/solutions/service',
  solutionMedia: '/solutions/media',
  solutionTech: '/solutions/tech',
  privacyPolicy: '/privacy-policy',
  cookiesPolicy: '/cookies-policy',
  termsAndConditions: '/terms-and-conditions',
} as const;

export const SOLUTION_ROUTES = [
  ROUTES.solutionPlatform,
  ROUTES.solutionService,
  ROUTES.solutionMedia,
  ROUTES.solutionTech,
] as const;

/** '/solutions/platform#eventpass' → '/en/solutions/platform/#eventpass' */
export function localePath(path: string, lang: Lang = 'en'): string {
  const [rawPath, hash] = path.split('#');
  const clean = rawPath.replace(/^\/+|\/+$/g, '');
  const localized = clean ? `/${lang}/${clean}/` : `/${lang}/`;
  return hash !== undefined ? `${localized}#${hash}` : localized;
}

/** ตัด prefix ภาษา, / ท้าย และ hash ออก เพื่อเทียบกับรายการ route */
export function routeOf(pathOrUrl: string): string {
  const pathname = new URL(pathOrUrl, 'http://x').pathname;
  const clean = pathname.replace(/^\/(en|th)(?=\/|$)/, '').replace(/\/+$/, '');
  return clean || '/';
}
