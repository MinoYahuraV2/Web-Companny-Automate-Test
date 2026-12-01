import { test as base, expect, type ConsoleMessage, type Request, type Route } from '@playwright/test';
import { env, SKIP_NO_BASE_URL, SKIP_NO_SUBMIT } from '../utils/env';
import { Tag } from '../utils/tags';
import { viewportNameOf } from '../utils/viewports';
import { ALLOWED_UNSAFE_HOSTS, ANALYTICS_HOSTS, COOKIE_CONSENT_KEY, UNSAFE_METHODS, rejectAllConsent } from '../testdata/network';
import { CONSOLE_ALLOWLIST } from '../testdata/console-allowlist';

/**
 * ใช้ `test` จากไฟล์นี้แทน '@playwright/test' ทุกไฟล์เทส
 *
 * ตัวกันที่ทำงานเอง:
 * - @manual / @visual          → SKIP เสมอ
 * - @desktop / @tablet / @mobile → SKIP ถ้า project ไม่ใช่ขนาดจอนั้น (ไม่มี tag = ทุกขนาด)
 * - @submit                    → SKIP ถ้า ALLOW_SUBMIT ไม่ใช่ yes
 * - ใช้ fixture page            → SKIP ถ้าไม่ได้ตั้ง BASE_URL
 * - network guard: POST/PUT/PATCH/DELETE ที่ไม่ได้ mock ด้วย page.route จะถูกบล็อก และเทส FAIL
 *   (ยกเว้นเทส @submit ที่รันด้วย ALLOW_SUBMIT=yes)
 * - analytics ถูกบล็อกทุกเทส (ตอบ 204) ดูได้ที่ fixture `network.analytics`
 * - cookie consent: ค่าเริ่มต้นตั้ง "Reject all" ไว้ก่อนเปิดหน้า banner จะไม่ขึ้น
 *   เทสของ banner ให้ใช้ test.use({ cookieConsent: 'none' })
 * - console error เก็บไว้ที่ fixture `consoleErrors` (กรอง allowlist แล้ว) และแนบในรายงานถ้ามี
 */

export interface BlockedRequest {
  method: string;
  url: string;
  reason: 'unmocked-unsafe' | 'analytics';
}

export interface NetworkLog {
  /** request ที่ guard บล็อก (ไม่รวม request ที่ test mock เอง) */
  blocked: BlockedRequest[];
  /** request analytics ที่ถูกบล็อก (เก็บไว้ให้เคสที่ตรวจ event เช่น generate_lead) */
  analytics: { url: string; postData: string | null }[];
}

export interface ConsoleEntry {
  type: 'console' | 'pageerror';
  text: string;
  url?: string;
}

export interface ConsoleErrors {
  /** error ที่ไม่อยู่ใน allowlist */
  readonly items: ConsoleEntry[];
  /** error ที่ allowlist กรองออก */
  readonly allowed: ConsoleEntry[];
}

type Options = { cookieConsent: 'reject' | 'none' };
type Fixtures = {
  _tagGuards: void;
  network: NetworkLog;
  consoleErrors: ConsoleErrors;
};

function isAnalytics(url: string): boolean {
  try {
    const host = new URL(url).hostname;
    return ANALYTICS_HOSTS.some((re) => re.test(host));
  } catch {
    return false;
  }
}

function isAllowedThirdParty(url: string): boolean {
  try {
    const host = new URL(url).hostname;
    return ALLOWED_UNSAFE_HOSTS.some((a) => a.host.test(host));
  } catch {
    return false;
  }
}

function allowedConsole(entry: ConsoleEntry): boolean {
  return CONSOLE_ALLOWLIST.some((a) => a.pattern.test(entry.text) || (entry.url ? a.pattern.test(entry.url) : false));
}

export const test = base.extend<Options & Fixtures>({
  cookieConsent: ['reject', { option: true }],

  _tagGuards: [
    async ({}, use, testInfo) => {
      const tags = testInfo.tags;
      testInfo.skip(tags.includes(Tag.manual), 'เคส manual: ทดสอบด้วยมือตาม testcases/*.csv');
      testInfo.skip(tags.includes(Tag.visual), 'เคส visual: เทียบหน้าตากับ Figma ด้วยตา');
      const vpTags = [Tag.desktop, Tag.tablet, Tag.mobile].filter((t) => tags.includes(t));
      if (vpTags.length) {
        const current = `@${viewportNameOf(testInfo.project.name)}`;
        testInfo.skip(!vpTags.includes(current as (typeof vpTags)[number]), `เคสนี้ตรวจเฉพาะ ${vpTags.join(', ')}`);
      }
      testInfo.skip(tags.includes(Tag.submit) && !env.allowSubmit, SKIP_NO_SUBMIT);
      await use();
    },
    { auto: true },
  ],

  network: async ({}, use) => {
    await use({ blocked: [], analytics: [] });
  },

  context: async ({ context, network, cookieConsent }, use, testInfo) => {
    const realSubmitAllowed = env.allowSubmit && testInfo.tags.includes(Tag.submit);

    await context.route('**/*', async (route: Route, request: Request) => {
      const url = request.url();
      if (isAnalytics(url)) {
        network.analytics.push({ url, postData: request.postData() });
        network.blocked.push({ method: request.method(), url, reason: 'analytics' });
        return route.fulfill({ status: 204, body: '' });
      }
      if (UNSAFE_METHODS.has(request.method()) && !realSubmitAllowed && !isAllowedThirdParty(url)) {
        network.blocked.push({ method: request.method(), url, reason: 'unmocked-unsafe' });
        return route.abort('blockedbyclient');
      }
      return route.fallback();
    });

    if (cookieConsent === 'reject') {
      await context.addInitScript(
        ([key, value]) => {
          try {
            if (!window.localStorage.getItem(key)) window.localStorage.setItem(key, value);
          } catch {
            /* หน้า about:blank หรือ origin อื่น */
          }
        },
        [COOKIE_CONSENT_KEY, rejectAllConsent()] as const,
      );
    }

    await use(context);

    const leaked = network.blocked.filter((b) => b.reason === 'unmocked-unsafe');
    if (leaked.length) {
      await testInfo.attach('blocked-requests.json', {
        body: JSON.stringify(leaked, null, 2),
        contentType: 'application/json',
      });
      throw new Error(
        'network guard: มี request ที่เปลี่ยนข้อมูลฝั่ง server แต่ไม่ได้ mock (ถูกบล็อกไว้แล้ว ไม่ได้ส่งจริง)\n' +
          leaked.map((b) => `  ${b.method} ${b.url}`).join('\n') +
          '\nให้ mock ด้วย page.route ก่อน หรือถ้าตั้งใจส่งจริง ให้ติด @submit และรันด้วย ALLOW_SUBMIT=yes',
      );
    }
  },

  consoleErrors: async ({}, use) => {
    await use({ items: [], allowed: [] });
  },

  page: async ({ page, consoleErrors }, use, testInfo) => {
    testInfo.skip(!env.baseURL, SKIP_NO_BASE_URL);

    const push = (entry: ConsoleEntry) =>
      (allowedConsole(entry) ? consoleErrors.allowed : consoleErrors.items).push(entry);
    page.on('console', (msg: ConsoleMessage) => {
      if (msg.type() === 'error') push({ type: 'console', text: msg.text(), url: msg.location().url });
    });
    page.on('pageerror', (err) => push({ type: 'pageerror', text: `${err.name}: ${err.message}` }));

    await use(page);

    if (consoleErrors.items.length) {
      await testInfo.attach('console-errors.json', {
        body: JSON.stringify(consoleErrors.items, null, 2),
        contentType: 'application/json',
      });
    }
  },
});

export { expect };
