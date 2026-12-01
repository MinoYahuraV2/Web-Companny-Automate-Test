import { test, expect } from '../../fixtures/base';
import { caseMeta } from '../../fixtures/case-test';
import { Header } from '../../pages/components/Header';
import { NAV_LABELS, SOLUTION_MENU } from '../../testdata/menu';
import { ROUTES } from '../../testdata/routes';
import { activeElementFocusIndicator } from '../../utils/focus';
import { focusedInfo, skipTabOrderOnWebKit, tabSequence, tabUntilFocused } from '../../utils/keyboard';
import { gotoRoute } from '../../utils/navigation';

/** Accessibility ของเมนู (MN091–MN096) */
const P = 'menu';
const tc = caseMeta(P);

test(...tc('MN091'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await h.ensureNavVisible();
  const trigger = h.solutionTrigger;
  expect(await trigger.evaluate((el) => el.tagName), 'เป็น <button>').toBe('BUTTON');
  await expect(trigger).toHaveAttribute('aria-expanded', /^(true|false)$/);
  await expect(trigger).toHaveAttribute('aria-controls', /\S/);
  const container = await h.openSolutions();
  await expect(container, 'aria-controls ชี้ไปที่ element ที่มีอยู่').toHaveCount(1);
  await expect(container, 'panel มี role="region"').toHaveAttribute('role', 'region');
});

test(...tc('MN092'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await tabUntilFocused(page, h.solutionTrigger);
  await page.keyboard.press('Enter');
  await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'true');
  await expect(await h.megaPanel()).toBeVisible();
});

test(...tc('MN093'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await tabUntilFocused(page, h.solutionTrigger);
  await page.keyboard.press('Enter');
  await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'true');
  const expected = SOLUTION_MENU.flatMap((g) => [...g.items.map((i) => i.label), g.explore.label]);
  const got = await tabSequence(page, expected.length);
  expect(got.map((g) => g.name)).toEqual(expected);
});

test(...tc('MN094'), async ({ page }, testInfo) => {
  skipTabOrderOnWebKit(testInfo);
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  if (await h.isCollapsed()) {
    await h.openMenu(); // focus อยู่ที่ปุ่ม X
  } else {
    await tabUntilFocused(page, h.logo);
  }
  const missing: string[] = [];
  const seen: string[] = [];
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press('Tab');
    const info = await focusedInfo(page, 'header');
    if (!info.insideSelector) break;
    // กางเมนูย่อยเมื่อถึงปุ่ม Solution for Event เพื่อให้ Tab ผ่านรายการย่อยด้วย
    if (info.name === NAV_LABELS.solutions && (await h.solutionTrigger.getAttribute('aria-expanded')) !== 'true') {
      await page.keyboard.press('Enter');
      await expect(h.solutionTrigger).toHaveAttribute('aria-expanded', 'true');
    }
    const ind = await activeElementFocusIndicator(page);
    seen.push(info.name);
    if (!ind.visible) missing.push(info.name);
  }
  expect(seen.length, `Tab ผ่าน element ในเมนู: ${seen.join(', ')}`).toBeGreaterThan(5);
  expect(missing, 'element ที่ไม่มี focus indicator').toEqual([]);
});

test(...tc('MN095'), async ({ page }, testInfo) => {
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await expect(h.burger).toHaveAttribute('aria-label', /\S/);
  await h.openMenu();
  await expect(h.burger, 'ปุ่ม X มี aria-label').toHaveAttribute('aria-label', /\S/);
});

test(...tc('MN096'), async ({ page }, testInfo) => {
  skipTabOrderOnWebKit(testInfo);
  await gotoRoute(page, testInfo, ROUTES.home);
  const h = new Header(page);
  await h.openMenu();
  const seq = await tabSequence(page, 25, 'header');
  const escaped = seq.filter((s) => !s.insideSelector).map((s) => `${s.tag} "${s.name}"`);
  expect(escaped, `focus ต้องวนอยู่ในเมนู (ลำดับที่ได้: ${seq.map((s) => s.name).join(' → ')})`).toEqual([]);
});
