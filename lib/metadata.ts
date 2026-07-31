import type { Metadata } from "next";
import { getSiteUrl, siteConfig } from "@/lib/site";

export function createMetadata({
  title,
  description,
  path = "/",
  noIndex = false,
}: {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
}): Metadata {
  const canonical = new URL(path, getSiteUrl());
  return {
    title,
    description,
    alternates: { canonical },
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      url: canonical,
      images: [{ url: new URL("/opengraph-image", getSiteUrl()), width: 1200, height: 630, alt: `${siteConfig.name} — ${title}` }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
