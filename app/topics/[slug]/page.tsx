import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Callout } from "@/components/Callout";
import { getArticle, getArticles } from "@/lib/articles";
import { createMetadata } from "@/lib/metadata";

export async function generateStaticParams() { return (await getArticles()).map(({ slug }) => ({ slug })); }
export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  if (!article) return {};
  return createMetadata({ title: article.title, description: article.description, path: `/topics/${article.slug}` });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();
  const articleSchema = { "@context": "https://schema.org", "@type": "Article", headline: article.title, description: article.description, datePublished: article.publishedAt, dateModified: article.updatedAt, author: { "@type": "Organization", name: article.author }, reviewedBy: { "@type": "Organization", name: article.reviewer } };
  const related = (await getArticles()).filter((item) => article.related.includes(item.slug));
  return <><section className="page-hero"><div className="container"><span className="eyebrow">{article.category} · {article.readingMinutes} minute read</span><h1>{article.title}</h1><p>{article.description}</p></div></section><article className="content-section"><div className="container prose"><div className="meta-row"><span>By {article.author}</span><span>Reviewed by {article.reviewer}</span><span>Updated <time dateTime={article.updatedAt}>{article.updatedAt}</time></span><span>Version {article.version}</span></div><p className="lede">{article.intro}</p>{article.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets ? <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul> : null}</section>)}<aside className="disclaimer"><strong>Educational information, not a verdict.</strong> These patterns can support a decision to pause and verify, but they cannot determine whether every message, person, seller or transaction is safe. If money or an account may be at risk, contact the relevant provider through a trusted channel.</aside><section className="source-list"><h2>Sources and further guidance</h2><ul>{article.sources.map((source) => <li key={source.url}><a href={source.url} rel="noopener noreferrer">{source.label}</a></li>)}</ul></section>{related.length ? <section><h2>Related explainers</h2><ul>{related.map((item) => <li key={item.slug}><Link href={`/topics/${item.slug}`}>{item.title}</Link></li>)}</ul></section> : null}</div><Callout title="Turn the idea into a quick choice." placement={`article-${article.slug}`}>Practise recognising this kind of pressure in short, fictional scenarios.</Callout><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replaceAll("<", "\\u003c") }} /></article></>;
}
