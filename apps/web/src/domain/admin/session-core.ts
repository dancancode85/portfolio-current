export const ADMIN_COOKIE = "portfolio_admin_session";

export function adminConfigured(): boolean {
  return Boolean(
    process.env.PORTFOLIO_ADMIN_PASSWORD?.length &&
      process.env.PORTFOLIO_ADMIN_SECRET?.length,
  );
}

export function parseSessionToken(
  token: string,
): { payload: string; sig: string; exp: number } | null {
  const dot = token.lastIndexOf(".");
  if (dot <= 0) return null;
  const payload = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const exp = Number(payload);
  if (!Number.isFinite(exp)) return null;
  return { payload, sig, exp };
}

export function isSessionExpired(exp: number): boolean {
  return exp < Math.floor(Date.now() / 1000);
}

export function timingSafeEqualStr(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
