export const siteConfig = {
  name: "SwipeLoop",
  productName: "ScamSwipe",
  description:
    "Build scam awareness in quick, practical rounds. Swipe through realistic scenarios, spot the red flags, and learn the pattern.",
  supportEmail: "support@swipeloop.app",
  legalEmail: "privacy@swipeloop.app",
  updatedAt: "31 July 2026",
  effectiveDate: "31 July 2026",
} as const;

export function getSiteUrl(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  try {
    return new URL(configured);
  } catch {
    return new URL("http://localhost:3000");
  }
}

export function getStoreUrl(): string {
  return (
    process.env.NEXT_PUBLIC_ANDROID_STORE_URL ??
    "https://play.google.com/store/apps/details?id=com.swipeloop.scamswipe"
  );
}

export function isProduction(): boolean {
  return process.env.DEPLOY_ENV === "production";
}
