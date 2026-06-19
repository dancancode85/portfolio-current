import { NextResponse } from "next/server";
import { loginBodySchema } from "@/domain/admin/login-schema";
import { ADMIN_COOKIE, adminConfigured } from "@/domain/admin/session-core";
import { signSession, verifyPassword } from "@/domain/admin/session-node";

export async function POST(request: Request) {
  if (!adminConfigured()) {
    return NextResponse.json({ error: "Admin not configured" }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = loginBodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const expected = process.env.PORTFOLIO_ADMIN_PASSWORD ?? "";
  if (!verifyPassword(parsed.data.password, expected)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const secret = process.env.PORTFOLIO_ADMIN_SECRET ?? "";
  const token = signSession(secret);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
    secure: process.env.NODE_ENV === "production",
  });
  return response;
}
