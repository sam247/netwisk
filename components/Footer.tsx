import { Logo } from "@/components/Logo";
import { LINKEDIN_URL } from "@/components/LinkedInReel";

const links = [
  { label: "Companies", href: "#companies" },
  { label: "Contact", href: "#contact" },
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "Disclosurely", href: "https://disclosurely.com" },
  { label: "The Beauty Network", href: "https://thebeautynetworkk.com" },
  { label: "Peony Community", href: "https://peonycommunity.com" },
  { label: "HeadLiceChecker", href: "https://headlicechecker.com" },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <a href="#top" className="brand" aria-label="Netwisk home"><Logo height={20} animate={false} /></a>
        <nav className="footer-links" aria-label="Footer">
          {links.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
        </nav>
        <span>© 2026 Netwisk Ltd. All rights reserved.</span>
      </div>
    </footer>
  );
}
