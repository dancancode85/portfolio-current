import {
  isSessionExpired,
  parseSessionToken,
  timingSafeEqualStr,
} from "./session-core";

function base64url(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export async function verifySessionEdge(
  token: string,
  secret: string,
): Promise<boolean> {
  if (!token || !secret) return false;
  const parsed = parseSessionToken(token);
  if (!parsed || isSessionExpired(parsed.exp)) return false;

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sigBuf = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(parsed.payload),
  );
  return timingSafeEqualStr(parsed.sig, base64url(sigBuf));
}
