import { SecureForm } from "@/components/SecureForm";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = createMetadata({ title: "Support and contact", description: "Get help with ScamSwipe, accessibility, privacy or educational content through SwipeLoop's secure support form.", path: "/support" });

export default function SupportPage() {
  return <><section className="page-hero"><div className="container"><span className="eyebrow">Support</span><h1>How can we help?</h1><p>Tell us about app help, accessibility, privacy or content feedback without sharing sensitive details.</p></div></section><section className="content-section"><div className="container"><div className="split-heading"><div><span className="eyebrow">Contact the team</span><h2>Send a support request.</h2></div><p>We route requests by category and provide a case reference. Typical response target: three business days. This form is not an emergency or crime-reporting service.</p></div><SecureForm kind="support" /><p className="legal-note">Prefer email? Write to <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>. Do not include passwords, payment data or identity documents.</p></div></section></>;
}
