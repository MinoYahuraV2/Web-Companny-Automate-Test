import { test, expect } from '../../fixtures/base';
import { caseMeta } from '../../fixtures/case-test';
import { Header } from '../../pages/components/Header';
import { SOLUTION_MENU } from '../../testdata/menu';
import { ROUTES, localePath } from '../../testdata/routes';
import { anchorTop } from '../../utils/scroll';
import { gotoRoute, normalizePath, skipIfUnbuilt, urlPattern } from '../../utils/navigation';
import { waitForScrollEnd } from '../../utils/scroll';

/**
 * Link map ของเมนู Solution for Event (MN061–MN081) ข้อมูลจาก testdata/menu.ts
 * ลิงก์ที่ไปหน้าที่ยังไม่พัฒนาจะ SKIP (testdata/unbuilt-routes.ts)
 * href เทียบแบบไม่สนใจ / ท้าย path
 */
const P = 'menu';
const tc = caseMeta(P);

for (const group of SOLUTION_MENU) {
  // ปุ่ม Explore: ไปหน้า solution ที่ด้านบนสุด
  test(...tc(group.explore.caseId), async ({ page }, testInfo) => {
    skipIfUnbuilt(testInfo, group.explore.href);
    await gotoRoute(page, testInfo, ROUTES.home);
    const h = new Header(page);
    const container = await h.openSolutions();
    const link = h.category(container, group.heading).getByRole('link', { name: group.explore.label, exact: true });
    const href = await link.getAttribute('href');
    expect(normalizePath(href!), `href ของ "${group.explore.label}"`).toBe(normalizePath(localePath(group.explore.href)));
    await link.click();
    await expect(page).toHaveURL(urlPattern(localePath(group.explore.href)));
    expect(await waitForScrollEnd(page), 'อยู่ด้านบนสุดของหน้า').toBe(0);
  });

  for (const item of group.items) {
    test(...tc(item.caseId), async ({ page }, testInfo) => {
      skipIfUnbuilt(testInfo, item.href);
      await gotoRoute(page, testInfo, ROUTES.home);
      const h = new Header(page);
      const container = await h.openSolutions();
      const link = h.submenuLink(container, item.label);
      const href = await link.getAttribute('href');
      expect(normalizePath(href!), `href ของ "${item.label}"`).toBe(normalizePath(localePath(item.href)));
      await link.click();
      await expect(page).toHaveURL(urlPattern(localePath(item.href)));
      await waitForScrollEnd(page);
      const id = item.href.split('#')[1];
      await expect(page.locator(`[id="${id}"]`), `section #${id}`).toBeInViewport();
      expect(await anchorTop(page, id), `#${id} มีอยู่ในหน้า`).not.toBeNull();
    });
  }
}
