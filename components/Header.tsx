import Link from "next/link";
import { Logo } from "@/components/Logo";

const links = [
  { label: "Companies", href: "/#companies" },
  { label: "Built something?", href: "/built-something" },
  { label: "Notes", href: "/#notes" },
];

export function Header() {
  return (
    <header className="nav">
      <nav className="wrap nav-in" aria-label="Main">
        <Link href="/" className="brand" aria-label="Netwisk home"><Logo /></Link>
        <div className="nav-links">
          {links.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </div>
        <Link href="/#contact" className="btn btn-light btn-sm">Talk to us</Link>
      </nav>
    </header>
  );
}
