/**
 * สคริปต์ใช้ครั้งเดียว: เก็บหลักฐานจาก UAT ว่า task ที่ dev แจ้งใน Lark ทำเสร็จจริงไหม (2026-12-01)
 * ไม่ใช่เทส ไม่อยู่ใน testDir ของ playwright.config.ts จึงไม่เข้า CI
 *
 * รัน (ใน automation/):
 *   npx.cmd playwright test -c tools/capture.config.ts
 *
 * ผลอยู่ที่ ../reports/task-check/2026-12-01/  (ไม่ commit)
 * กติกา: network guard จาก fixtures/base.ts เปิดอยู่ ไม่กดส่งฟอร์ม
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Locator, Page } from '@playwright/test';
import { test } from '../fixtures/base';
import { viewportNameOf } from '../utils/viewports';
import { COOKIE_BANNER } from '../utils/navigation';

const OUT = path.resolve(__dirname, '..', '..', 'reports', 'task-check', '2026-12-01');
const MAX_SHOT_HEIGHT = 15000;

const PAGES: { slug: string; lang: 'en' | 'th'; path: string }[] = [
  { slug: 'home', lang: 'en', path: '/en/' },
  { slug: 'home', lang: 'th', path: '/th/' },
  { slug: 'about-us', lang: 'en', path: '/en/about-us/' },
  { slug: 'about-us', lang: 'th', path: '/th/about-us/' },
  { slug: 'solutions-service', lang: 'en', path: '/en/solutions/service/' },
  { slug: 'solutions-service', lang: 'th', path: '/th/solutions/service/' },
  { slug: 'contact', lang: 'en', path: '/en/contact/' },
  { slug: 'cookies-policy', lang: 'en', path: '/en/cookies-policy/' },
  { slug: 'privacy-policy', lang: 'en', path: '/en/privacy-policy/' },
  { slug: 'terms-and-conditions', lang: 'en', path: '/en/terms-and-conditions/' },
  { slug: 'solutions-tech', lang: 'en', path: '/en/solutions/tech/' },
];

fs.mkdirSync(OUT, { recursive: true });

// เข้า context ใหม่โดยไม่ตั้ง consent ไว้ก่อน เพื่อปิด banner ด้วย "Reject all" เอง
test.use({ cookieConsent: 'none' });

function vp(): string {
  return viewportNameOf(test.info().project.name);
}

function write(name: string, data: unknown) {
  fs.writeFileSync(path.join(OUT, name), JSON.stringify(data, null, 2), 'utf8');
}

async function rejectCookies(page: Page): Promise<boolean> {
  const btn = page.getByRole('region', { name: COOKIE_BANNER.region.en }).getByRole('button', { name: COOKIE_BANNER.rejectAll.en, exact: true })
    .or(page.getByRole('button', { name: /^(Reject all|ปฏิเสธทั้งหมด)$/ }))
    .first();
  if (await btn.isVisible().catch(() => false)) {
    await btn.click();
    await btn.waitFor({ state: 'hidden' }).catch(() => {});
    return true;
  }
  return false;
}

/** เลื่อนลงจนสุดทีละช่วง ให้ lazy content โหลด แล้วรอ animation ตัวเลข */
async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.7);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 150));
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
  });
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(2500); // count-up ของ Stats
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
}

/** ภาพทั้งหน้า ถ้าสูงเกิน 15000px ตัดเป็นหลายไฟล์ */
async function fullPageShots(page: Page, base: string): Promise<string[]> {
  const { w, h } = await page.evaluate(() => ({ w: document.documentElement.clientWidth, h: document.documentElement.scrollHeight }));
  const files: string[] = [];
  if (h <= MAX_SHOT_HEIGHT) {
    const f = `${base}.png`;
    await page.screenshot({ path: path.join(OUT, f), fullPage: true });
    return [f];
  }
  for (let y = 0, i = 1; y < h; y += MAX_SHOT_HEIGHT, i++) {
    const f = `${base}_part${i}.png`;
    await page.screenshot({ path: path.join(OUT, f), fullPage: true, clip: { x: 0, y, width: w, height: Math.min(MAX_SHOT_HEIGHT, h - y) } });
    files.push(f);
  }
  return files;
}

async function collect(page: Page) {
  return page.evaluate(() => {
    const txt = (e: Element | null) => ((e as HTMLElement | null)?.innerText ?? e?.textContent ?? '').replace(/\s+/g, ' ').trim();
    const meta = (sel: string) => document.querySelector(sel)?.getAttribute('content') ?? null;
    const labelOf = (el: Element) => {
      const id = el.getAttribute('id');
      const l = id ? document.querySelector(`label[for="${CSS.escape(id)}"]`) : el.closest('label');
      return l ? txt(l) : el.getAttribute('aria-label');
    };
    const og: Record<string, string | null> = {};
    document.querySelectorAll('meta[property^="og:"]').forEach((m) => (og[m.getAttribute('property')!] = m.getAttribute('content')));
    const images = Array.from(document.querySelectorAll('img, [role="img"]')).map((el) => {
      const r = el.getBoundingClientRect();
      return {
        tag: el.tagName.toLowerCase(),
        src: el.getAttribute('src'),
        currentSrc: el instanceof HTMLImageElement ? el.currentSrc : null,
        alt: el.getAttribute('alt'),
        ariaLabel: el.getAttribute('aria-label'),
        naturalWidth: el instanceof HTMLImageElement ? el.naturalWidth : null,
        backgroundImage: getComputedStyle(el).backgroundImage,
        width: Math.round(r.width),
        height: Math.round(r.height),
      };
    });
    const largeBackgrounds = Array.from(document.querySelectorAll('body *'))
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width * r.height >= 40000 && getComputedStyle(el).backgroundImage !== 'none';
      })
      .map((el) => ({ tag: el.tagName.toLowerCase(), id: el.id || null, backgroundImage: getComputedStyle(el).backgroundImage.slice(0, 300) }));
    const controls = Array.from(document.querySelectorAll('a, button, [role="button"], [role="tab"]')).map((el) => ({
      tag: el.tagName.toLowerCase(),
      role: el.getAttribute('role'),
      text: txt(el),
      ariaLabel: el.getAttribute('aria-label'),
      href: el.getAttribute('href'),
      target: el.getAttribute('target'),
      disabled: (el as HTMLButtonElement).disabled === true || el.getAttribute('aria-disabled') === 'true',
      inside: el.closest('header') ? 'header' : el.closest('footer') ? 'footer' : el.closest('main') ? 'main' : 'other',
    }));
    const forms = Array.from(document.querySelectorAll('form')).map((f, i) => ({
      index: i,
      inDialog: !!f.closest('[role="dialog"]'),
      fields: Array.from(f.querySelectorAll('input, select, textarea, [role="combobox"]')).map((el) => ({
        tag: el.tagName.toLowerCase(),
        type: el.getAttribute('type'),
        name: el.getAttribute('name'),
        label: labelOf(el),
        placeholder: el.getAttribute('placeholder'),
        required: el.hasAttribute('required') || el.getAttribute('aria-required') === 'true',
        hidden: !!el.closest('[aria-hidden="true"]') || (el as HTMLElement).offsetParent === null,
        options: el instanceof HTMLSelectElement ? Array.from(el.options).map((o) => o.text) : el.getAttribute('role') === 'combobox' ? txt(el) : null,
      })),
    }));
    const headings = Array.from(document.querySelectorAll('h1, h2, h3')).map((h) => ({
      level: h.tagName.toLowerCase(),
      text: txt(h),
      section: h.closest('section')?.id || null,
    }));
    return {
      title: document.title,
      lang: document.documentElement.lang,
      metaDescription: meta('meta[name="description"]'),
      robots: meta('meta[name="robots"]'),
      metaViewport: meta('meta[name="viewport"]'),
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? null,
      hreflang: Array.from(document.querySelectorAll('link[rel="alternate"][hreflang]')).map((l) => ({ hreflang: l.getAttribute('hreflang'), href: l.getAttribute('href') })),
      og,
      sections: Array.from(document.querySelectorAll('main section')).map((s) => ({ id: s.id || null, label: s.getAttribute('aria-label') ?? (s.getAttribute('aria-labelledby') ? txt(document.getElementById(s.getAttribute('aria-labelledby')!)) : null) })),
      headings,
      images,
      largeBackgrounds,
      controls,
      linksToHash: controls.filter((c) => c.href === '#' || c.href === ''),
      forms,
      horizontalScroll: { scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth, has: document.documentElement.scrollWidth > document.documentElement.clientWidth },
    };
  });
}

// ---------- 1–2: ภาพทั้งหน้า + JSON ต่อหน้าต่อขนาดจอ ----------
for (const p of PAGES) {
  test(`capture ${p.slug} ${p.lang}`, async ({ page, consoleErrors, network }) => {
    test.setTimeout(180_000);
    const base = `${p.slug}_${p.lang}_${vp()}`;
    const response = await page.goto(p.path, { waitUntil: 'load' });
    const rejected = await rejectCookies(page);
    await scrollThrough(page);
    const shots = await fullPageShots(page, base);
    const data = await collect(page);
    write(`${base}.json`, {
      url: page.url(),
      requested: p.path,
      httpStatus: response?.status() ?? null,
      viewport: vp(),
      capturedAt: new Date().toISOString(),
      cookieBannerRejected: rejected,
      screenshots: shots,
      ...data,
      consoleErrors: consoleErrors.items,
      consoleErrorsAllowlisted: consoleErrors.allowed,
      blockedRequests: network.blocked,
    });
  });
}

// ---------- 3: Get in Touch popup + dropdown Your Interest ----------
async function interestOptions(combobox: Locator, page: Page) {
  await combobox.click();
  const id = await combobox.getAttribute('aria-controls');
  const lb = id ? page.locator(`[id="${id}"]`) : page.getByRole('listbox').first();
  await lb.waitFor({ state: 'visible' });
  const options = await lb.getByRole('option').evaluateAll((els) =>
    els.map((e) => ({ text: (e as HTMLElement).innerText.replace(/\s+/g, ' ').trim(), selected: e.getAttribute('aria-selected'), checked: e.getAttribute('aria-checked') })),
  );
  return { lb, options, multiselectable: await lb.getAttribute('aria-multiselectable') };
}

test('get-in-touch popup on /en/', async ({ page, network }) => {
  await page.goto('/en/');
  await rejectCookies(page);
  const burger = page.getByRole('banner').getByRole('button', { name: /^open menu$/i });
  if (await burger.isVisible()) {
    await burger.click();
    // เมนู Mobile อาจไม่อยู่ใน <header> จึงหาปุ่มที่มองเห็นทั้งหน้า
    await page.getByRole('button', { name: 'Get in Touch', exact: true }).filter({ visible: true }).first().click();
  } else {
    await page.getByRole('banner').getByRole('button', { name: 'Get in Touch', exact: true }).click();
  }
  const dialog = page.getByRole('dialog', { name: 'Get in Touch' });
  await dialog.waitFor({ state: 'visible' });
  await page.waitForTimeout(500);
  const base = `get-in-touch-popup_en_${vp()}`;
  await page.screenshot({ path: path.join(OUT, `${base}.png`) });
  const combobox = dialog.getByRole('combobox', { name: /your interest/i });
  const { options, multiselectable } = await interestOptions(combobox, page);
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, `${base}_interest-open.png`) });
  const form = await dialog.evaluate((d) => ({
    heading: d.querySelector('h2, h3')?.textContent?.trim(),
    fields: Array.from(d.querySelectorAll('input, select, textarea, [role="combobox"]')).map((el) => ({
      name: el.getAttribute('name'),
      placeholder: el.getAttribute('placeholder'),
      ariaLabel: el.getAttribute('aria-label'),
      hidden: !!el.closest('[aria-hidden="true"]'),
    })),
    submit: (d.querySelector('button[type="submit"]') as HTMLElement | null)?.innerText.trim(),
  }));
  write(`${base}.json`, { viewport: vp(), dialogBox: await dialog.boundingBox(), interestOptions: options, multiselectable, form, blockedRequests: network.blocked });
});

test('your-interest dropdown on /en/solutions/service/', async ({ page, network }) => {
  await page.goto('/en/solutions/service/');
  await rejectCookies(page);
  const combobox = page.locator('main form').getByRole('combobox', { name: /your interest/i }).first();
  await combobox.scrollIntoViewIfNeeded();
  const base = `solutions-service-interest_en_${vp()}`;
  const { options, multiselectable } = await interestOptions(combobox, page);
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, `${base}.png`) });
  write(`${base}.json`, { viewport: vp(), interestOptions: options, multiselectable, comboboxText: (await combobox.innerText()).trim(), blockedRequests: network.blocked });
});

// ---------- 4: Cookie banner + Cookie Settings + analytics หลัง Reject all ----------
test('cookie banner first visit', async ({ page, network, context }) => {
  const thirdParty: string[] = [];
  page.on('request', (r) => {
    const host = new URL(r.url()).hostname;
    if (!host.endsWith('eventpass.biz')) thirdParty.push(`${r.method()} ${r.url()}`);
  });
  await page.goto('/en/');
  const region = page.getByRole('region', { name: COOKIE_BANNER.region.en });
  await region.waitFor({ state: 'visible' });
  await page.waitForTimeout(500);
  const base = `cookie-banner_en_${vp()}`;
  await page.screenshot({ path: path.join(OUT, `${base}.png`) });
  const banner = { text: (await region.innerText()).replace(/\s+/g, ' ').trim(), box: await region.boundingBox(), buttons: await region.getByRole('button').allInnerTexts(), links: await region.getByRole('link').evaluateAll((ls) => ls.map((l) => ({ text: (l as HTMLElement).innerText.trim(), href: l.getAttribute('href') }))) };
  const before = { analytics: network.analytics.length, thirdParty: thirdParty.length };
  await region.getByRole('button', { name: COOKIE_BANNER.rejectAll.en, exact: true }).click();
  await page.reload();
  await scrollThrough(page);
  write(`${base}.json`, {
    viewport: vp(),
    banner,
    beforeReject: before,
    afterReject: {
      analyticsRequests: network.analytics.slice(before.analytics),
      thirdPartyRequests: thirdParty.slice(before.thirdParty),
      cookies: (await context.cookies()).map((c) => ({ name: c.name, domain: c.domain })),
      localStorage: await page.evaluate(() => Object.fromEntries(Object.entries(localStorage))),
    },
  });
});

test('cookie settings popup from section 6', async ({ page }) => {
  await page.goto('/en/cookies-policy/');
  await rejectCookies(page);
  const section6 = page.getByRole('heading', { name: /^6\./ });
  await section6.scrollIntoViewIfNeeded();
  await page.locator('main').getByRole('button', { name: 'Cookie Settings', exact: true }).click();
  const dlg = page.getByRole('dialog').first();
  await dlg.waitFor({ state: 'visible' });
  await page.waitForTimeout(500);
  const base = `cookie-settings-popup_en_${vp()}`;
  await page.screenshot({ path: path.join(OUT, `${base}.png`) });
  write(`${base}.json`, {
    viewport: vp(),
    name: await dlg.getAttribute('aria-label'),
    text: (await dlg.innerText()).replace(/\s+/g, ' ').trim(),
    switches: await dlg.locator('input[type="checkbox"], [role="switch"]').evaluateAll((els) =>
      els.map((e) => ({ id: e.id, checked: (e as HTMLInputElement).checked ?? e.getAttribute('aria-checked'), disabled: (e as HTMLInputElement).disabled })),
    ),
    buttons: await dlg.getByRole('button').allInnerTexts(),
  });
});

// ---------- 5–6: แท็บ About Us และ Home ----------
async function clickTabsAndShoot(page: Page, region: Locator, prefix: string) {
  await region.scrollIntoViewIfNeeded();
  const tabs = region.getByRole('tab');
  const names = await tabs.allInnerTexts();
  const result: { tab: string; file: string; panelText: string; images: string[] }[] = [];
  for (const [i, raw] of names.entries()) {
    const name = raw.replace(/\s+/g, ' ').trim();
    const t = tabs.nth(i);
    await t.scrollIntoViewIfNeeded();
    await t.click();
    await page.waitForTimeout(600);
    const file = `${prefix}_${String(i + 1).padStart(2, '0')}-${name.replace(/[^\p{L}\p{N}]+/gu, '-')}_${vp()}.png`;
    await region.screenshot({ path: path.join(OUT, file) });
    const panel = region.getByRole('tabpanel').first();
    result.push({
      tab: name,
      file,
      panelText: ((await panel.innerText().catch(() => '')) || '').replace(/\s+/g, ' ').trim().slice(0, 2000),
      images: await panel.locator('img, [role="img"]').evaluateAll((els) => els.map((e) => e.getAttribute('alt') ?? e.getAttribute('aria-label') ?? '')).catch(() => []),
    });
  }
  return result;
}

test('about-us tabs', async ({ page }) => {
  test.setTimeout(180_000);
  await page.goto('/en/about-us/');
  await rejectCookies(page);
  const milestones = await clickTabsAndShoot(page, page.getByRole('region', { name: /milestones/i }).first(), 'about-us_milestones');
  const customers = await clickTabsAndShoot(page, page.getByRole('region', { name: 'Our Trust Customer', exact: true }), 'about-us_customers');
  write(`about-us-tabs_en_${vp()}.json`, { viewport: vp(), milestones, customers });
});

test('home tabs', async ({ page }) => {
  test.setTimeout(180_000);
  await page.goto('/en/');
  await rejectCookies(page);
  const solutions = await clickTabsAndShoot(page, page.getByRole('region', { name: 'Our Solution for Event', exact: true }), 'home_solutions');
  const customers = await clickTabsAndShoot(page, page.getByRole('region', { name: 'Our Trust Customer', exact: true }), 'home_customers');
  write(`home-tabs_en_${vp()}.json`, { viewport: vp(), solutions, customers });
});
