import Link from "next/link";
import { DemoCard } from "@/components/DemoCard";
import { ExperimentExposure } from "@/components/ExperimentExposure";
import { StoreLink } from "@/components/StoreLink";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Scam awareness in quick, practical rounds",
  description: "Build scam awareness with short, realistic ScamSwipe scenarios and instant explanations—without sharing personal data or creating an account.",
  path: "/",
});

const benefits = [
  { number: "01", title: "Instant feedback", text: "See the clue behind every answer while the scenario is still fresh." },
  { number: "02", title: "Real-world patterns", text: "Practise pressure, impersonation and payment tactics—not trivia." },
  { number: "03", title: "Short daily sessions", text: "Build a useful habit in a spare minute, with no account required to start." },
];

const faqs = [
  ["What data does ScamSwipe collect?", "The demo on this website does not collect personal data. App data practices are described in our Privacy Policy and may vary by features you choose to use."],
  ["Does ScamSwipe contain ads?", "The initial experience is designed without behavioural advertising. If this changes, we will update our disclosures and provide the choices required in your region."],
  ["Is it suitable for children?", "ScamSwipe is written for a general audience, but it is not directed to children under 13. Younger users should explore online-safety topics with a parent, guardian or educator."],
  ["Can I use it offline?", "Downloaded practice rounds may remain available offline. Store access, content updates and some support features require a connection."],
  ["Can it tell me whether any message is definitely a scam?", "No. ScamSwipe is an educational tool. Scenarios illustrate common patterns but cannot assess every message, seller, person or financial risk."],
];

export default function HomePage() {
  const heroVariant = process.env.NEXT_PUBLIC_HERO_VARIANT === "benefit" ? "benefit" : "control";
  return (
    <>
      <ExperimentExposure experiment="home-hero-2026-07" variant={heroVariant} />
      <section className="hero section-dark">
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="pill"><span /> Scam awareness that sticks</span>
            <h1>{heroVariant === "benefit" ? <>A sharper scam radar.<br /><em>One swipe at a time.</em></> : <>Spot the pressure.<br /><em>Swipe with confidence.</em></>}</h1>
            <p>Train your scam radar with quick, realistic scenarios and a clear explanation after every choice.</p>
            <div className="hero-actions">
              <StoreLink placement="hero">Get ScamSwipe <span aria-hidden="true">↗</span></StoreLink>
              <Link className="button button-ghost-light" href="/how-it-works">See how it works</Link>
            </div>
            <p className="hero-note"><span aria-hidden="true">✓</span> No account needed to try · Educational, not a guarantee</p>
          </div>
          <div className="hero-demo"><DemoCard /></div>
        </div>
      </section>

      <section className="benefits section-light">
        <div className="container">
          <div className="section-heading split-heading">
            <div><span className="eyebrow">A better way to learn</span><h2>Learn the pattern,<br />not just the answer.</h2></div>
            <p>Scams change their clothes. The pressure tactics underneath repeat. ScamSwipe helps you notice those signals sooner.</p>
          </div>
          <div className="benefit-grid">
            {benefits.map((benefit) => (
              <article className="benefit-card" key={benefit.number}>
                <span>{benefit.number}</span><div className="benefit-icon" aria-hidden="true">{benefit.number === "01" ? "↯" : benefit.number === "02" ? "◎" : "◴"}</div>
                <h3>{benefit.title}</h3><p>{benefit.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pattern-section">
        <div className="container pattern-grid">
          <div className="phone-stack" aria-label="Illustration of ScamSwipe lesson screens">
            <div className="phone-card phone-back"><span>Pattern spotted</span><strong>Urgency</strong><p>Pressure tries to shorten your decision.</p></div>
            <div className="phone-card phone-front"><span>Why it matters</span><strong>Pause first.</strong><p>Use the official app or a known number to verify.</p><div className="progress"><i /></div></div>
          </div>
          <div>
            <span className="eyebrow">From guess to useful instinct</span>
            <h2>Every swipe comes with a “why.”</h2>
            <p>Getting the answer is only the beginning. Each round explains the signal, shows a safer next step, and connects it to similar tactics.</p>
            <ul className="check-list"><li>Clear, jargon-free explanations</li><li>Examples built around common tactics</li><li>Content reviewed before publication</li></ul>
            <Link className="text-link" href="/how-it-works">Explore the learning loop <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="trust-section section-dark">
        <div className="container">
          <div className="section-heading centered"><span className="eyebrow">Built with care</span><h2>Useful learning. Honest limits.</h2><p>Trust starts with being clear about what an educational app can—and cannot—do.</p></div>
          <div className="trust-grid">
            <article><span aria-hidden="true">⌕</span><h3>Source-led</h3><p>Lessons begin with established consumer-safety guidance and list their sources.</p></article>
            <article><span aria-hidden="true">◒</span><h3>Privacy-minded</h3><p>The web demo needs no account and optional analytics waits for your choice.</p></article>
            <article><span aria-hidden="true">≠</span><h3>Independent</h3><p>SwipeLoop is not affiliated with the organisations or platforms represented in fictional examples.</p></article>
          </div>
        </div>
      </section>

      <section className="faq-section section-light">
        <div className="container narrow">
          <div className="section-heading centered"><span className="eyebrow">Good questions</span><h2>Before you swipe.</h2></div>
          <div className="faq-list">
            {faqs.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="container final-cta-inner"><div><span className="eyebrow">Your next spare minute</span><h2>Make it a sharper one.</h2><p>Start with a few quick rounds. Keep the pause when it matters.</p></div><StoreLink placement="footer-cta">Get ScamSwipe <span aria-hidden="true">↗</span></StoreLink></div>
      </section>
    </>
  );
}
