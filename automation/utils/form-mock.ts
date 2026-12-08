import type { Page, Request, Route } from '@playwright/test';
import { ALLOWED_UNSAFE_HOSTS, UNSAFE_METHODS } from '../testdata/network';

/** request ภายนอกที่ไม่ใช่ฟอร์ม (เช่น Google Maps) ไม่นับเป็นการส่งฟอร์ม */
function isAllowedHost(url: string): boolean {
  try {
    const host = new URL(url).hostname;
    return ALLOWED_UNSAFE_HOSTS.some((a) => a.host.test(host));
  } catch {
    return false;
  }
}

/** ข้อความมาตรฐานเมื่อฟอร์มไม่ส่ง request เลย (ยืนยันแล้ว 2026-12-01 ว่าเป็นที่เว็บ ไม่ใช่ guard) */
export const NO_REQUEST_MESSAGE =
  'ฟอร์มไม่ส่ง request ใดออกไปเลย (endpoint ยังไม่ต่อ Q-010 — บั๊กเดียวกับ HM100/HM101)';

export interface FormMockOptions {
  status?: number;
  body?: string;
  /** หน่วงคำตอบ (ms) */
  delayMs?: number;
  /** ค้างคำตอบไว้จนกว่าจะเรียก release() ใช้ตรวจสถานะ Loading */
  hold?: boolean;
  /** จำลองเน็ตหลุด */
  abort?: boolean;
}

export interface FormMock {
  readonly requests: { method: string; url: string; body: string | null; json: unknown }[];
  /** ปล่อยคำตอบที่ค้างไว้ (เมื่อ hold: true) */
  release(): void;
  /** เปลี่ยนคำตอบของ request ถัดไป */
  set(options: FormMockOptions): void;
  waitForRequest(timeoutMs?: number): Promise<Request>;
}

/**
 * mock การส่งฟอร์ม: ดัก POST/PUT/PATCH/DELETE ทุกตัวของหน้า (ยกเว้นโดเมนใน ALLOWED_UNSAFE_HOSTS) แล้วตอบแทน backend
 * (ยังไม่รู้ endpoint จริง Q-010 จึงดักทุก request ที่เปลี่ยนข้อมูล)
 * ไม่มี request ใดไปถึง server จริง เพราะ route.fulfill / route.abort ตอบแทนทั้งหมด
 */
export async function mockFormSubmit(page: Page, initial: FormMockOptions = {}): Promise<FormMock> {
  let opts: FormMockOptions = { status: 200, body: '{"ok":true}', ...initial };
  const requests: FormMock['requests'] = [];
  let releaseHeld: (() => void) | null = null;

  const handler = async (route: Route, request: Request) => {
    if (!UNSAFE_METHODS.has(request.method()) || isAllowedHost(request.url())) return route.fallback();
    const body = request.postData();
    let json: unknown = null;
    try {
      json = body ? JSON.parse(body) : null;
    } catch {
      json = null;
    }
    requests.push({ method: request.method(), url: request.url(), body, json });
    const current = { ...opts };
    if (current.hold) await new Promise<void>((r) => (releaseHeld = r));
    if (current.delayMs) await new Promise((r) => setTimeout(r, current.delayMs));
    if (current.abort) return route.abort('internetdisconnected');
    return route.fulfill({ status: current.status ?? 200, contentType: 'application/json', body: current.body ?? '{}' });
  };
  await page.route('**/*', handler);

  return {
    requests,
    release: () => {
      releaseHeld?.();
      releaseHeld = null;
    },
    set: (o) => {
      opts = { status: 200, body: '{"ok":true}', ...o };
    },
    waitForRequest: (timeoutMs = 5000) =>
      page.waitForRequest((r) => UNSAFE_METHODS.has(r.method()) && !isAllowedHost(r.url()), { timeout: timeoutMs }),
  };
}
