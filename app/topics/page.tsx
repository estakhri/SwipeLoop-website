import Link from "next/link";
import { getArticles } from "@/lib/articles";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({ title: "Scam-awareness learning library", description: "Practical, source-led explainers about phishing pressure, fake job offers, unfamiliar shops and safer ways to verify online requests.", path: "/topics" });

export default async function TopicsPage() {
  const articles = await getArticles();
  return <><section className="page-hero"><div className="container"><span className="eyebrow">Safety library</span><h1>Recognise the move<br /><em>behind the message.</em></h1><p>Source-led, practical explainers for common scam-awareness questions. No public accusations, submitted messages or personal details.</p></div></section><section className="content-section"><div className="container"><div className="card-grid">{articles.map((article, index) => <article className="info-card article-card" key={article.slug}><div className="article-art" role="img" aria-label={article.altText}>{index === 0 ? "⌁" : index === 1 ? "◫" : "◇"}</div><span className="tag">{article.category} · {article.readingMinutes} min</span><h2>{article.title}</h2><p>{article.description}</p><Link href={`/topics/${article.slug}`}>Read the explainer →</Link></article>)}</div></div></section></>;
}
