"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { CONSENT_STORAGE_KEY, hasAnalyticsConsent, trackEvent } from "@/lib/analytics";

type Consent = "granted" | "denied" | null;

export function AnalyticsProvider() {
  const [consent, setConsent] = useState<Consent>(null);
  const measurementId = process.env.NEXT_PUBLIC_GA_ID;
  const production = process.env.NEXT_PUBLIC_DEPLOY_ENV === "production";

  useEffect(() => {
    let stored: Consent;
    try {
      stored = window.localStorage.getItem(CONSENT_STORAGE_KEY) as Consent;
    } catch {
      stored = "denied";
    }
    const update = window.setTimeout(() => setConsent(stored), 0);
    return () => window.clearTimeout(update);
  }, []);

  useEffect(() => {
    const openChoices = () => setConsent(null);
    window.addEventListener("swipeloop:privacy-choices", openChoices);
    return () => window.removeEventListener("swipeloop:privacy-choices", openChoices);
  }, []);

  function choose(value: Exclude<Consent, null>) {
    try { window.localStorage.setItem(CONSENT_STORAGE_KEY, value); } catch { /* storage can be unavailable */ }
    setConsent(value);
  }

  function initializeAnalytics() {
    if (!measurementId || !hasAnalyticsConsent()) return;
    window.dataLayer ??= [];
    window.gtag = (...args: unknown[]) => { window.dataLayer?.push(args); };
    window.gtag("js", new Date());
    window.gtag("config", measurementId, { send_page_view: false, anonymize_ip: true });
    for (const [name, parameters] of window.swipeloopEventQueue ?? []) window.gtag("event", name, parameters);
    window.swipeloopEventQueue = [];
    trackEvent("page_view", { path: window.location.pathname, campaign: new URLSearchParams(location.search).get("utm_campaign") ?? undefined });
  }

  return (
    <>
      {consent === "granted" && production && measurementId ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" onLoad={initializeAnalytics} />
        </>
      ) : null}
      {consent === null ? (
        <section className="consent-banner" aria-label="Privacy choices" aria-live="polite">
          <div>
            <strong>Your visit, your choice.</strong>
            <p>We use optional analytics to understand which lessons help. The site works without it.</p>
          </div>
          <div className="consent-actions">
            <button className="button button-ghost" onClick={() => choose("denied")}>Essential only</button>
            <button className="button button-primary" onClick={() => choose("granted")}>Allow analytics</button>
          </div>
        </section>
      ) : null}
    </>
  );
}
