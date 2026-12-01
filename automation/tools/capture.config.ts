/**
 * config สำหรับ tools/capture-task-check.ts เท่านั้น (ไม่ใช่ชุดเทสหลัก)
 * รัน: npx.cmd playwright test -c tools/capture.config.ts
 */
import path from 'node:path';
import { defineConfig } from '@playwright/test';
import { env } from '../utils/env';
import { VIEWPORTS } from '../utils/viewports';

export default defineConfig({
  testDir: '.',
  testMatch: 'capture-task-check.ts',
  // แยก output ออกจาก reports/test-results ของชุดเทสหลัก
  outputDir: path.resolve(__dirname, '..', '..', 'reports', 'task-check', '_playwright'),
  reporter: [['list']],
  workers: Math.min(env.workers, 2),
  timeout: 120_000,
  use: {
    baseURL: env.baseURL,
    locale: 'en-US',
    timezoneId: 'Asia/Bangkok',
    serviceWorkers: 'block',
    navigationTimeout: 45_000,
    screenshot: 'off',
    trace: 'off',
  },
  projects: [
    { name: 'desktop', use: { browserName: 'chromium', viewport: VIEWPORTS.desktop } },
    { name: 'tablet-chromium', use: { browserName: 'chromium', viewport: VIEWPORTS.tablet, isMobile: true, hasTouch: true } },
    { name: 'mobile-chromium', use: { browserName: 'chromium', viewport: VIEWPORTS.mobile, isMobile: true, hasTouch: true } },
  ],
});
