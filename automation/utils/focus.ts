import type { Locator, Page } from '@playwright/test';

/**
 * ตรวจ focus indicator แบบ heuristic (ต้องยืนยันด้วยคนอีกรอบ)
 * เทียบ style ของ element ที่ focus ด้วยคีย์บอร์ด กับตอนไม่ focus
 * นับว่ามี indicator ถ้า outline มองเห็นได้ หรือ box-shadow / border / background เปลี่ยน
 */
export interface FocusIndicator {
  visible: boolean;
  focused: Record<string, string>;
  unfocused: Record<string, string>;
}

const PROPS = ['outlineStyle', 'outlineWidth', 'outlineColor', 'boxShadow', 'borderColor', 'backgroundColor', 'textDecorationLine'] as const;

/** เรียกขณะ element ได้ focus จากคีย์บอร์ดอยู่ (เช่นหลังกด Tab) focus จะถูกคืนให้ element เดิม
 *  ตรวจ element เองและ ancestor 2 ชั้น เพราะบางช่อง (เช่น select + input เบอร์โทร) แสดงกรอบที่ wrapper ด้วย :focus-within */
export async function activeElementFocusIndicator(page: Page): Promise<FocusIndicator> {
  return page.evaluate((props) => {
    const el = document.activeElement as HTMLElement | null;
    const read = (e: HTMLElement) => {
      const s = getComputedStyle(e) as unknown as Record<string, string>;
      return Object.fromEntries(props.map((p) => [p, s[p]]));
    };
    if (!el || el === document.body) return { visible: false, focused: {}, unfocused: {} };
    const chain = [el, el.parentElement, el.parentElement?.parentElement].filter(Boolean) as HTMLElement[];
    const focusedAll = chain.map(read);
    el.blur();
    const unfocusedAll = chain.map(read);
    el.focus({ preventScroll: true });
    const outline = focusedAll[0].outlineStyle !== 'none' && parseFloat(focusedAll[0].outlineWidth) > 0;
    const changed = chain.some((_, i) =>
      ['outlineStyle', 'boxShadow', 'borderColor', 'backgroundColor', 'textDecorationLine'].some((p) => focusedAll[i][p] !== unfocusedAll[i][p]),
    );
    return { visible: outline || changed, focused: focusedAll[0], unfocused: unfocusedAll[0] };
  }, PROPS as unknown as string[]);
}

/**
 * element แสดงเป็นสถานะ active หรือไม่
 * นับว่า active ถ้ามี aria-current หรือข้อความเป็น gradient (background-clip: text)
 * ซึ่งเป็นวิธีที่เว็บใช้แสดงเมนู active (ตรวจจาก computed style ไม่ผูกกับชื่อ class)
 */
export async function isActiveStyled(locator: Locator): Promise<{ active: boolean; ariaCurrent: string | null; gradientText: boolean }> {
  return locator.evaluate((el) => {
    const ariaCurrent = el.getAttribute('aria-current');
    const nodes = [el, ...Array.from(el.querySelectorAll('*'))] as HTMLElement[];
    const gradientText = nodes.some((n) => {
      const s = getComputedStyle(n) as CSSStyleDeclaration & { webkitBackgroundClip?: string };
      return s.backgroundClip === 'text' || s.webkitBackgroundClip === 'text';
    });
    return { active: (ariaCurrent !== null && ariaCurrent !== 'false') || gradientText, ariaCurrent, gradientText };
  });
}
