import path from 'node:path';
import { defineConfig } from '@playwright/test';
import { env } from './utils/env';
import { VIEWPORTS } from './utils/viewports';

const REPORTS_DIR = path.resolve(__dirname, '..', 'reports');

export default defineConfig({
  testDir: './tests',
  outputDir: path.join(REPORTS_DIR, 'test-results'),
  fullyParallel: true,
  workers: env.workers,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  timeout: 45_000,
  expect: { timeout: 10_000 },

  reporter: [
    ['list'],
    ['html', { outputFolder: path.join(REPORTS_DIR, 'html'), open: 'never' }],
  ],

  use: {
    // ไม่มีค่าเดา: ถ้าไม่ได้ตั้ง BASE_URL เทสที่ใช้ page จะ SKIP (ดู fixtures/base.ts)
    baseURL: env.baseURL,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'off',
    locale: 'en-US',
    timezoneId: 'Asia/Bangkok',
    // ให้ network guard (fixtures/base.ts) เห็นทุก request
    serviceWorkers: 'block',
    navigationTimeout: 30_000,
  },

  // ขนาดจอตาม Figma (utils/viewports.ts) ชื่อ project = "<ขนาดจอ>" หรือ "<ขนาดจอ>-<browser>"
  projects: [
    {
      name: 'desktop',
      use: { browserName: 'chromium', viewport: VIEWPORTS.desktop },
    },
    {
      name: 'tablet-chromium',
      use: { browserName: 'chromium', viewport: VIEWPORTS.tablet, isMobile: true, hasTouch: true },
    },
    {
      name: 'tablet-webkit',
      use: { browserName: 'webkit', viewport: VIEWPORTS.tablet, isMobile: true, hasTouch: true },
    },
    {
      name: 'mobile-chromium',
      use: { browserName: 'chromium', viewport: VIEWPORTS.mobile, isMobile: true, hasTouch: true },
    },
    {
      name: 'mobile-webkit',
      use: { browserName: 'webkit', viewport: VIEWPORTS.mobile, isMobile: true, hasTouch: true },
    },
  ],
});
