"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export function CampaignTracker({ campaign, source, content }: { campaign: string; source: string; content: string }) {
  useEffect(() => {
    trackEvent("campaign_landing_viewed", { campaign, source, content });
  }, [campaign, source, content]);
  return null;
}
