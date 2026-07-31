import Link from "next/link";
import { Logo } from "@/components/Logo";

const groups = [
  {
    title: "Explore",
    links: [
      ["ScamSwipe", "/products/scamswipe"],
      ["How it works", "/how-it-works"],
      ["Safety library", "/topics"],
      ["Responsible use", "/responsible-use"],
    ],
  },
  {
    title: "Help",
    links: [
      ["Support & contact", "/support"],
      ["Delete your data", "/data-deletion"],
      ["Privacy choices", "#privacy-choices"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Privacy policy", "/privacy"],
      ["Terms of use", "/terms"],
      ["Educational disclaimer", "/responsible-use#disclaimer"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>Small swipes. Sharper instincts.</p>
          <p className="fine-print">ScamSwipe is educational and does not guarantee scam detection or financial safety.</p>
        </div>
        {groups.map((group) => (
          <div key={group.title}>
            <h2>{group.title}</h2>
            <ul>
              {group.links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} SwipeLoop</span>
        <span>Made for curious, careful humans.</span>
      </div>
    </footer>
  );
}
