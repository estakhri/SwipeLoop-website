import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { CampaignTracker } from "@/components/CampaignTracker";
import { DemoCard } from "@/components/DemoCard";
import { StoreLink } from "@/components/StoreLink";
import { campaigns, getCampaign } from "@/lib/campaigns";
import { createMetadata } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/site";

export function generateStaticParams() { return campaigns.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const campaign = getCampaign((await params).slug);
  if (!campaign) return {};
  return createMetadata({ title: campaign.headline, description: campaign.summary, path: `/campaign/${campaign.slug}` });
}

export default async function CampaignPage({ params }: { params: Promise<{ slug: string }> }) {
  const campaign = getCampaign((await params).slug);
  if (!campaign) notFound();
  const destinationUrl = new URL(`/go/${campaign.destination}`, getSiteUrl());
  destinationUrl.searchParams.set("utm_source", campaign.source);
  destinationUrl.searchParams.set("utm_campaign", campaign.campaign);
  destinationUrl.searchParams.set("utm_content", "qr");
  const qr = await QRCode.toDataURL(destinationUrl.toString(), { width: 460, margin: 2, color: { dark: "#11151A", light: "#FFFFFF" }, errorCorrectionLevel: "M" });
  return <><CampaignTracker campaign={campaign.campaign} source={campaign.source} content={campaign.content} /><section className="campaign-hero section-dark"><div className="container campaign-layout"><div><span className="pill"><span /> {campaign.name}</span><h1>{campaign.headline}</h1><p>{campaign.summary}</p><div className="hero-actions"><StoreLink placement={campaign.content} campaign={campaign.campaign}>Get ScamSwipe</StoreLink></div></div><div className="qr-card"><Image unoptimized src={qr} width="230" height="230" alt={`QR code opening the ${campaign.destination} ScamSwipe round from swipeloop.app`} /><strong>Continue on your phone</strong><p>Controlled link: {destinationUrl.host}</p></div></div></section><section className="content-section"><div className="container pattern-grid"><div><span className="eyebrow">Campaign preview</span><h2>Try the first pattern here.</h2><p>When you are ready, the controlled link opens the intended category in the installed app or leads safely to the store fallback.</p></div><DemoCard placement={`campaign-${campaign.slug}`} /></div></section></>;
}
