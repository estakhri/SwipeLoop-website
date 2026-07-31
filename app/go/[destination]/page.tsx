import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { DeepLinkFallback } from "@/components/DeepLinkFallback";
import { allowedDestinations, isAllowedDestination } from "@/lib/campaigns";
import { createMetadata } from "@/lib/metadata";

export function generateStaticParams() { return allowedDestinations.map((destination) => ({ destination })); }
export const metadata: Metadata = createMetadata({ title: "Open a ScamSwipe practice round", description: "Open a supported ScamSwipe category in the app or use the safe web and store fallback.", path: "/products/scamswipe", noIndex: true });

export default async function DestinationPage({ params }: { params: Promise<{ destination: string }> }) {
  const destination = (await params).destination;
  if (!isAllowedDestination(destination)) redirect("/products/scamswipe");
  if (!destination) notFound();
  return <><section className="page-hero"><div className="container"><span className="eyebrow">Verified app link</span><h1>Continue to<br /><em>{destination.replaceAll("-", " ")}.</em></h1><p>This route accepts only a fixed list of ScamSwipe destinations and never redirects to a supplied external URL.</p></div></section><section className="content-section"><div className="container"><DeepLinkFallback destination={destination} /></div></section></>;
}
