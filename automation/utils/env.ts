import path from 'node:path';
import dotenv from 'dotenv';

// โหลด automation/.env (ถ้ามี) ค่าใน environment ของเครื่องมีสิทธิ์เหนือกว่าไฟล์
dotenv.config({ path: path.resolve(__dirname, '..', '.env'), quiet: true });

function readBaseUrl(): string | undefined {
  const raw = (process.env.BASE_URL ?? '').trim();
  if (!raw) return undefined;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new Error(`BASE_URL ไม่ใช่ URL ที่ถูกต้อง: "${raw}" (ตัวอย่าง: https://example.com)`);
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error(`BASE_URL ต้องขึ้นต้นด้วย http:// หรือ https:// (ได้ "${raw}")`);
  }
  return raw.replace(/\/+$/, '');
}

function readWorkers(): number {
  const raw = (process.env.WORKERS ?? '').trim();
  if (!raw) return 2;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 1) {
    throw new Error(`WORKERS ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป (ได้ "${raw}")`);
  }
  return n;
}

export const env = {
  baseURL: readBaseUrl(),
  /** กดส่งฟอร์มจริงได้เฉพาะเมื่อ ALLOW_SUBMIT=yes */
  allowSubmit: (process.env.ALLOW_SUBMIT ?? '').trim().toLowerCase() === 'yes',
  /** จำนวน worker ค่าเริ่มต้น 2 เพราะ UAT ใช้ร่วมกับทีม */
  workers: readWorkers(),
};

export const SKIP_NO_BASE_URL =
  'ยังไม่ได้ตั้ง BASE_URL (รอ URL จาก dev) ใส่ค่าใน automation/.env หรือ $env:BASE_URL แล้วรันใหม่';

export const SKIP_NO_SUBMIT =
  'เคสนี้กดส่งฟอร์มจริง จะรันเมื่อ ALLOW_SUBMIT=yes เท่านั้น';
