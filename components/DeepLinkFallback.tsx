"use client";

import Link from "next/link";
import { StoreLink } from "@/components/StoreLink";

export function DeepLinkFallback({ destination }: { destination: string }) {
  return (
    <div className="fallback-card">
      <span className="status-dot" aria-hidden="true" />
      <p>If ScamSwipe is installed, this verified link opens the <strong>{destination.replaceAll("-", " ")}</strong> round automatically.</p>
      <StoreLink placement={`deep-link-${destination}`} campaign="deep-link">Get or open ScamSwipe</StoreLink>
      <Link className="text-link" href="/products/scamswipe">Continue on the website</Link>
    </div>
  );
}
