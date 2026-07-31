import { z } from "zod";

export const articleSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(20).max(70),
  description: z.string().min(50).max(170),
  category: z.string().min(2),
  author: z.string().min(2),
  reviewer: z.string().min(2),
  publishedAt: z.string(),
  updatedAt: z.string(),
  status: z.enum(["draft", "review", "scheduled", "published", "unpublished"]),
  version: z.number().int().positive(),
  readingMinutes: z.number().int().positive(),
  intro: z.string().min(80),
  sections: z.array(
    z.object({
      heading: z.string().min(4),
      paragraphs: z.array(z.string().min(40)).min(1),
      bullets: z.array(z.string().min(12)).optional(),
    }),
  ).min(2),
  sources: z.array(z.object({ label: z.string(), url: z.string().url() })).min(1),
  related: z.array(z.string()).max(3),
  altText: z.string().min(10),
});

export type Article = z.infer<typeof articleSchema>;

const localArticles: Article[] = [
  {
    slug: "phishing-pressure-tactics",
    title: "How phishing messages manufacture pressure",
    description:
      "Learn how unexpected urgency, authority and fear are used in phishing messages—and the simple pause that helps you verify safely.",
    category: "Phishing",
    author: "SwipeLoop Editorial",
    reviewer: "Safety Review Team",
    publishedAt: "2026-07-20",
    updatedAt: "2026-07-30",
    status: "published",
    version: 2,
    readingMinutes: 4,
    intro:
      "Phishing messages often try to shrink the time between seeing a claim and acting on it. The message may look convincing, but pressure is a reason to slow down—not proof that the claim is genuine.",
    sections: [
      {
        heading: "Pressure is part of the technique",
        paragraphs: [
          "A message might claim an account will close, a payment has failed or a parcel is waiting. The goal is to make the consequence feel immediate so that checking the sender, link or request feels less important.",
          "Legitimate organisations can send time-sensitive notices, so urgency alone does not prove fraud. Treat it as a prompt to verify through a channel you already trust.",
        ],
        bullets: [
          "Unexpected deadlines or threats",
          "Requests to bypass normal approval steps",
          "Links that ask you to sign in or pay immediately",
        ],
      },
      {
        heading: "Use a separate route to verify",
        paragraphs: [
          "Do not reply, call a number in the message or use its link. Open the organisation's official app, type its known website address yourself, or use a number from a statement or payment card.",
          "If the request concerns work or family, confirm it with the person through a known contact method. A short pause breaks the pressure cycle and gives you better evidence.",
        ],
      },
    ],
    sources: [
      { label: "CISA — Recognize and Report Phishing", url: "https://www.cisa.gov/secure-our-world/recognize-and-report-phishing" },
      { label: "FTC — How to Recognize and Avoid Phishing Scams", url: "https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams" },
    ],
    related: ["fake-job-offer-red-flags", "shopping-scam-red-flags"],
    altText: "A message card with a timer and warning symbols illustrating artificial urgency",
  },
  {
    slug: "fake-job-offer-red-flags",
    title: "Five red flags in an unexpected job offer",
    description:
      "Review common warning signs in unsolicited job offers, from upfront payments to interviews that avoid ordinary company channels.",
    category: "Fake jobs",
    author: "SwipeLoop Editorial",
    reviewer: "Safety Review Team",
    publishedAt: "2026-07-22",
    updatedAt: "2026-07-30",
    status: "published",
    version: 1,
    readingMinutes: 5,
    intro:
      "An unexpected job message can be exciting, especially when it promises flexible work or unusually high pay. Before sharing documents or money, verify that the role, recruiter and process exist independently of the message.",
    sections: [
      {
        heading: "Watch the process, not just the logo",
        paragraphs: [
          "A logo, job description or professional profile can be copied. Look at the whole process: whether the role appears on an official careers page, whether email uses the company's real domain and whether interviews happen through normal channels.",
        ],
        bullets: [
          "Payment requested for equipment, training or access",
          "A cheque followed by instructions to send money elsewhere",
          "Pressure to move immediately to encrypted chat",
          "Requests for identity or banking data before verification",
          "Pay or responsibilities that do not match the screening process",
        ],
      },
      {
        heading: "Verify without using the supplied contact",
        paragraphs: [
          "Find the company's official site yourself and contact its listed recruitment team. Search for the exact role, but remember that a copied listing can exist alongside a fake approach.",
          "Never pay to get paid. If you already sent financial details or money, contact your bank or payment provider promptly and use the reporting options available in your country.",
        ],
      },
    ],
    sources: [
      { label: "FTC — Job Scams", url: "https://consumer.ftc.gov/articles/job-scams" },
      { label: "FBI IC3 — Employment Scams", url: "https://www.ic3.gov/PSA/2022/PSA220201" },
    ],
    related: ["phishing-pressure-tactics", "shopping-scam-red-flags"],
    altText: "An online job offer with highlighted warning signs beside a verification checklist",
  },
  {
    slug: "shopping-scam-red-flags",
    title: "Shopping online: pause at these red flags",
    description:
      "Use a practical checklist to assess unfamiliar shops, payment pressure and deals that seem designed to stop you comparing options.",
    category: "Shopping",
    author: "SwipeLoop Editorial",
    reviewer: "Safety Review Team",
    publishedAt: "2026-07-24",
    updatedAt: "2026-07-30",
    status: "published",
    version: 1,
    readingMinutes: 4,
    intro:
      "A polished storefront does not establish who operates it or whether an offer will be honoured. When a seller is unfamiliar, check the business and payment route before the countdown or discount influences the decision.",
    sections: [
      {
        heading: "Look beyond the storefront",
        paragraphs: [
          "Search for independent information about the seller, read the returns and contact pages, and inspect whether the details remain consistent. Reviews can be manipulated, so consider patterns across more than one source.",
        ],
        bullets: [
          "Prices far below comparable sellers",
          "Only irreversible or unusual payment methods",
          "Missing, copied or contradictory contact details",
          "A countdown that resets when the page reloads",
        ],
      },
      {
        heading: "Choose a payment route with protections",
        paragraphs: [
          "Where available, use payment methods that provide dispute rights and avoid moving a marketplace conversation or payment outside its official system.",
          "No single sign confirms a scam. Combine several signals, verify independently, and leave the purchase when you cannot get comfortable with who will receive your money.",
        ],
      },
    ],
    sources: [
      { label: "FTC — Online Shopping", url: "https://consumer.ftc.gov/articles/online-shopping" },
      { label: "NCSC UK — Shopping Online Securely", url: "https://www.ncsc.gov.uk/guidance/shopping-online-securely" },
    ],
    related: ["phishing-pressure-tactics", "fake-job-offer-red-flags"],
    altText: "A shopping basket next to a checklist for evaluating an unfamiliar online store",
  },
];

export async function getArticles(): Promise<Article[]> {
  const endpoint = process.env.CONTENT_API_URL;
  if (!endpoint) return localArticles.filter(isPublishable);

  try {
    const response = await fetch(endpoint, {
      headers: process.env.CONTENT_API_TOKEN
        ? { Authorization: `Bearer ${process.env.CONTENT_API_TOKEN}` }
        : undefined,
      next: { revalidate: 3600, tags: ["articles"] },
    });
    if (!response.ok) throw new Error(`CMS returned ${response.status}`);
    const parsed = z.array(articleSchema).parse(await response.json());
    return parsed.filter(isPublishable);
  } catch (error) {
    console.error("CMS content unavailable; serving last bundled content", error);
    return localArticles.filter(isPublishable);
  }
}

export async function getArticle(slug: string): Promise<Article | undefined> {
  return (await getArticles()).find((article) => article.slug === slug);
}

function isPublishable(article: Article): boolean {
  return article.status === "published" && Boolean(article.reviewer);
}
