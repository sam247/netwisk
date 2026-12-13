import { Logo } from "@/components/Logo";

const columns: { title: string; links: string[] }[] = [
  { title: "Companies", links: ["Disclosurely", "Appraisal Software", "Portfolio", "Acquisitions"] },
  { title: "Approach", links: ["Principles", "Shared platform", "Security", "Long-term ownership"] },
  { title: "Resources", links: ["Journal", "Press kit", "Brand assets", "Status"] },
  { title: "Company", links: ["About", "Careers", "Partners", "Contact"] },
  { title: "Legal", links: ["Privacy", "Terms", "Cookies", "Responsible disclosure"] },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <a href="#top" className="brand footer-brand" aria-label="Netwisk home">
            <Logo height={22} animate={false} />
          </a>
          <nav className="footer-cols" aria-label="Footer">
            {columns.map((col) => (
              <div key={col.title}>
                <h4>{col.title}</h4>
                <ul>
                  {col.links.map((l) => (
                    <li key={l}><a href="#">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <a href="#" className="status"><i aria-hidden="true" />All systems normal.</a>
          <span>© 2026 Netwisk Ltd. All rights reserved.</span>
          <span className="mono">United Kingdom</span>
        </div>
      </div>
    </footer>
  );
}
