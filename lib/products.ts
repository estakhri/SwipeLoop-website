export type ProductTheme = {
  accent: string;
  accentStrong: string;
  surface: string;
};

export type Product = {
  slug: string;
  name: string;
  eyebrow: string;
  headline: string;
  summary: string;
  theme: ProductTheme;
  categories: string[];
};

export const products: Product[] = [
  {
    slug: "scamswipe",
    name: "ScamSwipe",
    eyebrow: "The first SwipeLoop experience",
    headline: "Train your scam radar, one quick swipe at a time.",
    summary:
      "Practice with short, realistic scenarios and get a clear explanation after every answer—without sharing personal data.",
    theme: {
      accent: "#e8ff65",
      accentStrong: "#b8e112",
      surface: "#1f2630",
    },
    categories: ["Phishing", "Fake jobs", "Shopping", "Impersonation"],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
