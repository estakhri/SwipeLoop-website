import Link from "next/link";

export default function NotFound() {
  return <section className="not-found"><span className="eyebrow">404 · Safe fallback</span><h1>That route didn’t check out.</h1><p>The content may have retired, or the destination was not recognised.</p><Link className="button button-primary" href="/">Return to SwipeLoop</Link></section>;
}
