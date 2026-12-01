import type { Locator, Page } from '@playwright/test';

/** Footer ที่ใช้ร่วมทุกหน้า */
export class Footer {
  constructor(private readonly page: Page) {}

  get root(): Locator {
    return this.page.getByRole('contentinfo').or(this.page.locator('footer')).first();
  }

  get logo(): Locator {
    return this.root.getByRole('img', { name: /eventpass group/i }).or(this.root.locator('img').first()).first();
  }

  /** ลิงก์ที่ห่อโลโก้ (ถ้ามี) */
  get logoLink(): Locator {
    return this.root.locator('a:has(img)').first();
  }

  column(name: string): Locator {
    return this.root.getByRole('navigation', { name, exact: true }).or(this.root.locator('nav', { has: this.page.getByRole('heading', { name, exact: true }) })).first();
  }

  columnHeading(name: string): Locator {
    return this.root.getByRole('heading', { name, exact: true }).first();
  }

  link(name: string): Locator {
    return this.root.getByRole('link', { name, exact: true }).first();
  }

  /** ลิงก์ legal แถบล่าง (list ที่ไม่อยู่ใน nav) */
  get legalList(): Locator {
    return this.root.locator('ul:not(nav ul)').last();
  }

  get copyright(): Locator {
    return this.root.getByText(/©/).first();
  }

  /** สรุป footer เป็นข้อความ + href ตามลำดับ (ใช้เทียบระหว่างหน้า) */
  async snapshot(): Promise<string[]> {
    return this.root.evaluate((el) => {
      const out: string[] = [];
      const walk = (n: Element) => {
        if (n.tagName === 'A') {
          const href = (n.getAttribute('href') ?? '').replace(/^\/(en|th)\//, '/{lang}/');
          out.push(`link:${(n as HTMLElement).innerText.trim()}→${href}`);
          return;
        }
        if (['H2', 'H3', 'P', 'LI'].includes(n.tagName) && !n.querySelector('a, h2, h3, p')) {
          const t = (n as HTMLElement).innerText.trim();
          if (t) out.push(`text:${t}`);
          return;
        }
        for (const c of Array.from(n.children)) walk(c);
      };
      walk(el);
      return out;
    });
  }
}
