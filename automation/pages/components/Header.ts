import { expect, type Locator, type Page } from '@playwright/test';
import { NAV_LABELS } from '../../testdata/menu';

/**
 * Navbar + Mega menu (Desktop) + เมนู Hamburger (Tablet / Mobile)
 *
 * เว็บไม่มี data-testid: locator ใช้ role + ชื่อที่เห็นบนจอก่อน แล้วมีตัวสำรอง (.or) เป็น CSS ที่ไม่ผูกกับ class ของ Tailwind
 * เว็บใช้ breakpoint xl (1280px): ที่ 834 และ 390 Navbar ยุบเป็น Hamburger
 */
export class Header {
  constructor(private readonly page: Page) {}

  get banner(): Locator {
    return this.page.getByRole('banner').or(this.page.locator('header')).first();
  }

  get logo(): Locator {
    return this.banner
      .getByRole('link', { name: /eventpass group/i })
      .or(this.banner.locator('a:has(img)'))
      .first();
  }

  get logoImage(): Locator {
    return this.logo.locator('img').first();
  }

  /** ปุ่ม Hamburger / X (aria-label เปลี่ยนเป็น "Close menu" ตอนเปิด) */
  get burger(): Locator {
    return this.banner
      .getByRole('button', { name: /^(open|close) menu$/i })
      .or(this.banner.locator('button[aria-label][aria-controls][aria-expanded]'))
      .first();
  }

  /** nav หลักที่มองเห็นอยู่ (Desktop: ใน Navbar, Tablet/Mobile: ในเมนูที่เปิด) */
  get mainNav(): Locator {
    return this.page
      .getByRole('navigation', { name: 'EventPass Group' })
      .or(this.banner.locator('nav:not([aria-label="Language"])'))
      .filter({ visible: true })
      .first();
  }

  get langNav(): Locator {
    return this.page
      .getByRole('navigation', { name: 'Language' })
      .or(this.banner.locator('nav:has(a[hreflang])'))
      .filter({ visible: true })
      .first();
  }

  /** "EN" | "TH" ที่ใช้งานอยู่ไม่ใช่ลิงก์ จึงหาด้วยข้อความ */
  langItem(code: 'EN' | 'TH'): Locator {
    return this.langNav.getByText(code, { exact: true }).first();
  }

  get getInTouch(): Locator {
    return this.banner
      .getByRole('button', { name: NAV_LABELS.getInTouch, exact: true })
      .or(this.banner.locator('button[aria-haspopup="dialog"]'))
      .filter({ visible: true })
      .first();
  }

  navLink(name: string): Locator {
    return this.mainNav.getByRole('link', { name, exact: true });
  }

  /** ปุ่ม "Solution for Event" ที่มองเห็นอยู่ (Desktop: trigger mega menu, Tablet/Mobile: accordion) */
  get solutionTrigger(): Locator {
    return this.mainNav
      .getByRole('button', { name: NAV_LABELS.solutions, exact: true })
      .or(this.mainNav.locator('button[aria-controls]', { hasText: NAV_LABELS.solutions }))
      .first();
  }

  async isCollapsed(): Promise<boolean> {
    return this.burger.isVisible();
  }

  /** element ที่ปุ่ม aria-controls ชี้ไป */
  async controlled(button: Locator): Promise<Locator> {
    const id = await button.getAttribute('aria-controls');
    if (!id) throw new Error(`ปุ่มไม่มี aria-controls: ${button}`);
    return this.page.locator(`[id="${id}"]`);
  }

  /** เมนู Tablet / Mobile (element ที่ Hamburger ชี้ไป) */
  async mobileMenu(): Promise<Locator> {
    return this.controlled(this.burger);
  }

  async openMenu(): Promise<Locator> {
    if ((await this.burger.getAttribute('aria-expanded')) !== 'true') await this.burger.click();
    await expect(this.burger).toHaveAttribute('aria-expanded', 'true');
    const menu = await this.mobileMenu();
    await expect(menu).toBeVisible();
    return menu;
  }

  async closeMenuWithX(): Promise<void> {
    await this.burger.click();
    await expect(this.burger).toHaveAttribute('aria-expanded', 'false');
  }

  /** ทำให้ลิงก์หลักใน Navbar มองเห็น (Tablet/Mobile เปิดเมนูก่อน) */
  async ensureNavVisible(): Promise<void> {
    if (await this.isCollapsed()) await this.openMenu();
  }

  /** Desktop: mega menu panel ที่ trigger ชี้ไป (fallback: region ชื่อ Solution for Event) */
  async megaPanel(): Promise<Locator> {
    const byId = await this.controlled(this.solutionTrigger);
    return byId.or(this.page.getByRole('region', { name: NAV_LABELS.solutions, exact: true })).first();
  }

  /**
   * เปิดเมนูย่อย Solution for Event แล้วคืน container ของเมนูย่อย
   * Desktop: click trigger → panel; Tablet/Mobile: เปิด Hamburger แล้วกาง accordion
   */
  async openSolutions(): Promise<Locator> {
    await this.ensureNavVisible();
    const trigger = this.solutionTrigger;
    if ((await trigger.getAttribute('aria-expanded')) !== 'true') await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const container = (await this.isCollapsed()) ? await this.controlled(trigger) : await this.megaPanel();
    await expect(container).toBeVisible();
    return container;
  }

  /** หมวดในเมนูย่อย เช่น "Platform for Event" */
  category(container: Locator, heading: string): Locator {
    return container
      .getByRole('region', { name: heading, exact: true })
      .or(container.locator('section', { has: this.page.getByText(heading, { exact: true }) }))
      .first();
  }

  /** หัวข้อหมวด (ข้อความ ไม่ใช่ลิงก์) */
  categoryHeading(container: Locator, heading: string): Locator {
    return container.getByText(heading, { exact: true }).first();
  }

  /** ลิงก์ในเมนูย่อยตามชื่อ */
  submenuLink(container: Locator, label: string): Locator {
    return container.getByRole('link', { name: label, exact: true });
  }
}
