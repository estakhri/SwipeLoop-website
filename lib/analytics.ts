export type AnalyticsEventMap = {
  page_view: { path: string; campaign?: string };
  demo_started: { placement: string; variant: string };
  demo_answered: { placement: string; answer: "scam" | "safe"; correct: boolean; cardId: string };
  store_cta_clicked: { placement: string; campaign: string; destination: "google_play" };
  support_opened: { placement: string };
  deletion_started: { placement: string };
  campaign_landing_viewed: { campaign: string; source: string; content: string };
  experiment_exposure: { experiment: string; variant: string };
};

export type AnalyticsEventName = keyof AnalyticsEventMap;
export const CONSENT_STORAGE_KEY = "swipeloop-consent-v1";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    swipeloopEventQueue?: Array<[AnalyticsEventName, Record<string, unknown>]>;
  }
}

export function trackEvent<Name extends AnalyticsEventName>(
  name: Name,
  parameters: AnalyticsEventMap[Name],
): void {
  if (typeof window === "undefined" || !hasAnalyticsConsent()) return;
  if (process.env.NEXT_PUBLIC_DEPLOY_ENV && process.env.NEXT_PUBLIC_DEPLOY_ENV !== "production") return;
  if (window.gtag) window.gtag("event", name, parameters);
  else {
    window.swipeloopEventQueue ??= [];
    window.swipeloopEventQueue.push([name, parameters]);
  }
}

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY) === "granted";
  } catch {
    return false;
  }
}
