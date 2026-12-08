/**
 * ตรวจ infra ของโปรเจกต์เอง (ไม่เปิดเว็บจริง)
 */
import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '../../fixtures/base';
import { loadCases } from '../../utils/cases';
import { Tag } from '../../utils/tags';
import { isUnbuilt } from '../../testdata/unbuilt-routes';
import { localePath, routeOf } from '../../testdata/routes';
import { normalizePath, urlPattern } from '../../utils/navigation';

test.describe('Smoke: infra', { tag: Tag.smoke }, () => {
  test('network guard บล็อก POST ที่ไม่ได้ mock และ mock ด้วย page.route ได้', async ({ page, network }) => {
    await page.setContent('<p>guard</p>');
    const send = (url: string) =>
      page.evaluate((u) => fetch(u, { method: 'POST', mode: 'no-cors', body: 'x' }).then(() => 'sent', () => 'failed'), url);

    expect(await send('https://guard-test.invalid/submit')).toBe('failed');
    expect(network.blocked.map((b) => `${b.method} ${b.url}`)).toEqual(['POST https://guard-test.invalid/submit']);
    network.blocked.length = 0; // ล้างไว้ ไม่ให้ guard ทำให้เทสนี้ fail ตอนจบ

    await page.route('https://guard-test.invalid/mocked', (r) => r.fulfill({ status: 200, body: 'ok' }));
    expect(await send('https://guard-test.invalid/mocked')).toBe('sent');
    expect(network.blocked).toEqual([]);
  });

  test('analytics ถูกบล็อกและบันทึกไว้', async ({ page, network }) => {
    await page.setContent('<p>analytics</p>');
    await page.evaluate(() => fetch('https://www.google-analytics.com/g/collect?en=page_view', { mode: 'no-cors' }).catch(() => null));
    expect(network.analytics.map((a) => a.url)).toEqual(['https://www.google-analytics.com/g/collect?en=page_view']);
  });

  test('route ที่ยังไม่พัฒนา และการแปลง path', async () => {
    expect(isUnbuilt('/en/solutions/tech/#venue')).toBe(false); // 2026-12-08 ทุกหน้าพัฒนาแล้ว
    expect(isUnbuilt('/en/solutions/service/')).toBe(false);
    expect(localePath('/solutions/service#event-tools')).toBe('/en/solutions/service/#event-tools');
    expect(routeOf('https://x.test/th/about-us/#leadership')).toBe('/about-us');
    expect(normalizePath('/en/solutions/service/#a')).toBe(normalizePath('/en/solutions/service#a'));
    expect('https://h.test/en/solutions/service/#a').toMatch(urlPattern('/en/solutions/service#a'));
    expect('https://h.test/en/solutions/service#a').toMatch(urlPattern('/en/solutions/service/#a'));
  });

  test('ทุกเคส automate ใน CSV มีโค้ดเทส (หน้าที่เริ่มเขียนแล้ว)', async () => {
    const written: Record<string, string> = { menu: 'menu', '404': 'not-found', home: 'home', 'contact-us': 'contact-us', 'get-in-touch': 'get-in-touch' };
    const srcDirs = [path.resolve(__dirname, '..'), path.resolve(__dirname, '..', '..', 'testdata')];
    const files = srcDirs.flatMap((d) => listTs(d));
    const source = files.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
    const missing: string[] = [];
    for (const [csv, dir] of Object.entries(written)) {
      const specDir = path.resolve(__dirname, '..', dir);
      if (!fs.existsSync(specDir) || !listTs(specDir).some((f) => f.endsWith('.spec.ts'))) continue;
      for (const c of loadCases(csv).values()) {
        if (c.type === 'automate' && !source.includes(`'${c.id}'`)) missing.push(c.id);
      }
    }
    expect(missing, 'เคส automate ที่ยังไม่มีโค้ด').toEqual([]);
  });
});

function listTs(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? listTs(p) : p.endsWith('.ts') ? [p] : [];
  });
}
