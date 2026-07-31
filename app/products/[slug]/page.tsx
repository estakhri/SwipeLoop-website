import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DemoCard } from "@/components/DemoCard";
import { StoreLink } from "@/components/StoreLink";
import { createMetadata } from "@/lib/metadata";
import { getProduct, products } from "@/lib/products";

export function generateStaticParams() { return products.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return createMetadata({ title: `${product.name}: quick scam-awareness practice`, description: product.summary, path: `/products/${slug}` });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">{product.eyebrow}</span><h1>{product.headline}</h1><p>{product.summary}</p><div className="hero-actions"><StoreLink placement="product-hero">Get {product.name}</StoreLink><Link className="button button-ghost-light" href="/how-it-works">How it works</Link></div></div></section>
      <section className="content-section"><div className="container pattern-grid"><div><span className="eyebrow">Try one now</span><h2>A choice, then the clue.</h2><p className="lede">ScamSwipe turns common pressure tactics into compact practice rounds. It never asks you to upload a private message to play this sample.</p><ul className="check-list"><li>No account required for the web demo</li><li>Feedback after every choice</li><li>Short sessions across practical categories</li></ul></div><DemoCard placement="product-page" /></div></section>
      <section className="content-section"><div className="container"><div className="section-heading"><span className="eyebrow">Practice categories</span><h2>Different stories.<br />Repeatable signals.</h2></div><div className="card-grid">{product.categories.map((category, index) => <article className="info-card" key={category}><span className="tag">Round {index + 1}</span><h3>{category}</h3><p>Notice the request, the pressure and the safest independent way to verify it.</p><Link className="text-link" href={`/go/${category.toLowerCase().replaceAll(" ", "-")}`}>Open category →</Link></article>)}</div></div></section>
      <section className="final-cta"><div className="container final-cta-inner"><div><span className="eyebrow">Practice, don’t predict</span><h2>Build the habit of a pause.</h2><p>ScamSwipe teaches patterns. It does not certify messages, people or transactions as safe.</p></div><StoreLink placement="product-footer">Get ScamSwipe</StoreLink></div></section>
    </>
  );
}
