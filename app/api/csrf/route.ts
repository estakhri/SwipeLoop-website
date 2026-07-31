import { NextResponse } from "next/server";
import { createCsrfToken, CSRF_COOKIE } from "@/lib/security";

export const dynamic = "force-dynamic";

export function GET() {
  const { token, cookieValue } = createCsrfToken();
  const response = NextResponse.json({ token }, { headers: { "cache-control": "no-store" } });
  response.cookies.set(CSRF_COOKIE, cookieValue, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 10 * 60,
  });
  return response;
}
