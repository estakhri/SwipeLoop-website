import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/articles";
import { campaigns } from "@/lib/campaigns";
import { products } from "@/lib/products";
import { getSiteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = getSiteUrl();
  const core = ["", "/how-it-works", "/topics", "/responsible-use", "/privacy", "/terms", "/support", "/data-deletion"];
  const articles = (await getArticles()).map((article) => `/topics/${article.slug}`);
  const productRoutes = products.map((product) => `/products/${product.slug}`);
  const campaignRoutes = campaigns.filter((campaign) => !campaign.expiresAt || Date.parse(campaign.expiresAt) > Date.now()).map((campaign) => `/campaign/${campaign.slug}`);
  return [...core, ...productRoutes, ...articles, ...campaignRoutes].map((path) => ({ url: new URL(path || "/", origin).toString(), lastModified: new Date("2026-07-31"), changeFrequency: path.startsWith("/topics/") ? "monthly" : "weekly", priority: path === "" ? 1 : path.startsWith("/products/") ? .9 : .7 }));
}
