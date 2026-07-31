"use client";

import type { MouseEvent, ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

type Props = {
  children: ReactNode;
  placement: string;
  campaign?: string;
  className?: string;
};

export function StoreLink({ children, placement, campaign = "organic", className = "button button-primary" }: Props) {
  const baseUrl = process.env.NEXT_PUBLIC_ANDROID_STORE_URL ?? "https://play.google.com/store/apps/details?id=com.swipeloop.scamswipe";

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const anchor = event.currentTarget;
    const url = new URL(anchor.href);
    url.searchParams.set("utm_source", new URLSearchParams(window.location.search).get("utm_source") ?? "website");
    url.searchParams.set("utm_campaign", campaign);
    url.searchParams.set("utm_content", placement);
    anchor.href = url.toString();
    trackEvent("store_cta_clicked", { placement, campaign, destination: "google_play" });
  }

  return <a className={className} href={baseUrl} onClick={handleClick} rel="noopener noreferrer">{children}</a>;
}
