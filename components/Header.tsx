import { Logo } from "@/components/Logo";

const links = [
  { label: "Companies", href: "#companies" },
  { label: "Notes", href: "#notes" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  return (
    <header className="nav">
      <nav className="wrap nav-in" aria-label="Main">
        <a href="#top" className="brand"><Logo /></a>
        <div className="nav-links">
          {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </div>
        <a href="#contact" className="btn btn-light btn-sm">Talk to us</a>
      </nav>
    </header>
  );
}
