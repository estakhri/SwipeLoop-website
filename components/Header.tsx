import Link from "next/link";
import { Logo } from "@/components/Logo";
import { StoreLink } from "@/components/StoreLink";

const navigation = [
  { href: "/products/scamswipe", label: "ScamSwipe" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/topics", label: "Learn" },
  { href: "/responsible-use", label: "Safety" },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        <nav aria-label="Primary navigation">
          {navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
        </nav>
        <StoreLink className="button button-small button-dark" placement="header">Get ScamSwipe</StoreLink>
      </div>
    </header>
  );
}
