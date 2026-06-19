import { createHmac, timingSafeEqual } from "node:crypto";
import {
  isSessionExpired,
  parseSessionToken,
  timingSafeEqualStr,
} from "./session-core";

const MAX_AGE_SEC = 60 * 60 * 24 * 7;

export function signSession(secret: string, maxAgeSec = MAX_AGE_SEC): string {
  const exp = Math.floor(Date.now() / 1000) + maxAgeSec;
  const payload = String(exp);
  const sig = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyPassword(input: string, expected: string): boolean {
  if (!input || !expected) return false;
  const a = Buffer.from(input, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function verifySession(token: string, secret: string): boolean {
  if (!token || !secret) return false;
  const parsed = parseSessionToken(token);
  if (!parsed || isSessionExpired(parsed.exp)) return false;
  const expected = createHmac("sha256", secret)
    .update(parsed.payload)
    .digest("base64url");
  return timingSafeEqualStr(parsed.sig, expected);
}
