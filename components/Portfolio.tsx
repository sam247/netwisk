const Chevron = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
    <path d="m9 6 6 6-6 6" />
  </svg>
);

const companies = [
  { name: "Disclosurely", tag: "Speak-up reporting", href: "https://disclosurely.com" },
  { name: "Appraisal Software", tag: "Performance reviews", href: "#companies" },
];
const OPEN_SLOTS = 5;

const stats = [
  ["Companies", "02"],
  ["Headquarters", "United Kingdom"],
  ["Ownership", "Long term"],
  ["Platform", "Shared"],
  ["Status", "Acquiring"],
];

export function Portfolio() {
  return (
    <section id="portfolio" className="portfolio">
      <div className="wrap portfolio-grid">
        <div className="portfolio-copy">
          <h2>
            Home to <b>focused software companies</b> for people work, compliance and trust.
          </h2>
          <a href="#contact" className="btn btn-light btn-sq">Talk to us about joining <Chevron /></a>
        </div>
        <div className="tiles">
          {companies.map((c) => (
            <a key={c.name} href={c.href} className="tile tile-live">
              <i className="tile-dot" aria-hidden="true" />
              <span className="tile-mark">{c.name}</span>
              <span className="mono">{c.tag}</span>
              <span className="tile-go"><Chevron /></span>
            </a>
          ))}
          {Array.from({ length: OPEN_SLOTS }, (_, i) => (
            <div key={i} className="tile tile-open" aria-hidden="true"><span>+</span></div>
          ))}
          <a href="#contact" className="tile tile-you">
            <span className="tile-mark">Your company?</span>
            <span className="mono">We&apos;re acquiring</span>
            <span className="tile-go"><Chevron /></span>
          </a>
        </div>
      </div>
      <div className="ticker">
        <div className="wrap ticker-in">
          <strong>The group today</strong>
          <div className="ticker-track">
            <div className="ticker-row">
              {[...stats, ...stats].map(([k, v], i) => (
                <span key={i} aria-hidden={i >= stats.length || undefined}>{k}<em>{v}</em></span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
