export type Campaign = {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  source: string;
  campaign: string;
  content: string;
  destination: string;
  expiresAt?: string;
};

export const campaigns: Campaign[] = [
  {
    slug: "pause-check-protect",
    name: "Pause. Check. Protect.",
    headline: "Make the pause your strongest move.",
    summary:
      "Try three short scam-awareness rounds, learn the clue behind each one, then keep practising in ScamSwipe.",
    source: "community",
    campaign: "pause-check-protect",
    content: "landing-hero",
    destination: "phishing",
  },
];

export const allowedDestinations = ["phishing", "fake-jobs", "shopping", "impersonation"] as const;

export function getCampaign(slug: string): Campaign | undefined {
  const campaign = campaigns.find((item) => item.slug === slug);
  if (!campaign) return undefined;
  if (campaign.expiresAt && Date.parse(campaign.expiresAt) < Date.now()) return undefined;
  return campaign;
}

export function isAllowedDestination(value: string): value is (typeof allowedDestinations)[number] {
  return allowedDestinations.includes(value as (typeof allowedDestinations)[number]);
}
