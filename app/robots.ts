import type { MetadataRoute } from "next";
import { getSiteUrl, isProduction } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!isProduction()) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/go/"] }], sitemap: new URL("/sitemap.xml", getSiteUrl()).toString(), host: getSiteUrl().origin };
}
