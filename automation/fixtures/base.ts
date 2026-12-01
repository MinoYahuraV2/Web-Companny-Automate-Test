import { test as base, expect } from '@playwright/test';
import { env, SKIP_NO_BASE_URL, SKIP_NO_SUBMIT } from '../utils/env';
import { Tag } from '../utils/tags';

/**
 * ใช้ `test` จากไฟล์นี้แทน '@playwright/test' ทุกไฟล์เทส
 * - @manual        → SKIP เสมอ
 * - @submit        → SKIP ถ้า ALLOW_SUBMIT ไม่ใช่ yes
 * - ใช้ fixture page → SKIP ถ้าไม่ได้ตั้ง BASE_URL
 */
export const test = base.extend<{ _tagGuards: void }>({
  _tagGuards: [
    async ({}, use, testInfo) => {
      testInfo.skip(testInfo.tags.includes(Tag.manual), 'เคส manual: ทดสอบด้วยมือตาม testcases/*.csv');
      testInfo.skip(testInfo.tags.includes(Tag.submit) && !env.allowSubmit, SKIP_NO_SUBMIT);
      await use();
    },
    { auto: true },
  ],

  page: async ({ page }, use, testInfo) => {
    testInfo.skip(!env.baseURL, SKIP_NO_BASE_URL);
    await use(page);
  },
});

export { expect };
