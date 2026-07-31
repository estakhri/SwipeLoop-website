import { describe, expect, it } from "vitest";
import { articleSchema, getArticles } from "@/lib/articles";
import { allowedDestinations, isAllowedDestination } from "@/lib/campaigns";

describe("editorial content", () => {
  it("has complete, reviewed, unique published articles", async () => {
    const articles = await getArticles();
    expect(articles.length).toBeGreaterThanOrEqual(3);
    expect(new Set(articles.map((article) => article.slug)).size).toBe(articles.length);
    for (const article of articles) {
      expect(() => articleSchema.parse(article)).not.toThrow();
      expect(article.reviewer).not.toBe("");
      expect(article.status).toBe("published");
    }
  });
});

describe("deep-link destinations", () => {
  it("only permits explicit destination identifiers", () => {
    for (const destination of allowedDestinations) expect(isAllowedDestination(destination)).toBe(true);
    expect(isAllowedDestination("https://example.com")).toBe(false);
    expect(isAllowedDestination("../privacy")).toBe(false);
  });
});
