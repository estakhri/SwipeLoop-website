import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";

export const CSRF_COOKIE = "sl_csrf";

function secret(): string {
  const value = process.env.CSRF_SECRET;
  if (value && value.length >= 32) return value;
  if (process.env.DEPLOY_ENV === "production") {
    throw new Error("CSRF_SECRET must contain at least 32 characters in production");
  }
  return "development-only-secret-change-before-deploy";
}

function sign(value: string): string {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}

export function createCsrfToken(): { token: string; cookieValue: string } {
  const token = randomBytes(24).toString("base64url");
  return { token, cookieValue: `${token}.${sign(token)}` };
}

export async function verifyCsrf(request: Request): Promise<boolean> {
  const supplied = request.headers.get("x-csrf-token") ?? "";
  const stored = (await cookies()).get(CSRF_COOKIE)?.value ?? "";
  const [token, signature] = stored.split(".");
  if (!supplied || !token || !signature || supplied !== token) return false;

  const expected = sign(token);
  if (expected.length !== signature.length) return false;
  return timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}

export async function hasValidOrigin(): Promise<boolean> {
  const requestHeaders = await headers();
  const origin = requestHeaders.get("origin");
  const host = requestHeaders.get("host");
  if (!origin || !host) return process.env.NODE_ENV !== "production";
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

export function rateLimit(key: string, limit = 5, windowMs = 15 * 60_000): boolean {
  const now = Date.now();
  const current = buckets.get(key);
  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (current.count >= limit) return false;
  current.count += 1;
  return true;
}

export function requestKey(request: Request, scope: string): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const address = forwarded ?? request.headers.get("x-real-ip") ?? "unknown";
  return `${scope}:${address}`;
}

export function makeCaseId(prefix: "SUP" | "DEL"): string {
  return `${prefix}-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${randomBytes(4).toString("hex").toUpperCase()}`;
}

export async function routeCase(payload: Record<string, unknown>): Promise<void> {
  const endpoint = process.env.SUPPORT_WEBHOOK_URL;
  if (!endpoint) {
    if (process.env.DEPLOY_ENV === "production") throw new Error("SUPPORT_WEBHOOK_URL is required in production");
    console.info("Support case (non-production)", payload);
    return;
  }
  const url = new URL(endpoint);
  if (url.protocol !== "https:") throw new Error("SUPPORT_WEBHOOK_URL must use HTTPS");

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...(process.env.SUPPORT_WEBHOOK_TOKEN
        ? { authorization: `Bearer ${process.env.SUPPORT_WEBHOOK_TOKEN}` }
        : {}),
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) throw new Error(`Support backend returned ${response.status}`);
}
