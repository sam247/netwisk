const steps = ["Acquire", "Focus", "Build", "Grow"];

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/** Linear-style section: a connected flow, then three feature cards with small UI mocks. */
export function Platform() {
  return (
    <section id="platform" className="platform">
      <div className="wrap">
        <h2 className="split-title">
          One shared platform.
          <span>Every company runs on the same rails.</span>
        </h2>

        <div className="flow" aria-label="How a company joins the group">
          {steps.map((s, i) => (
            <div key={s} className="flow-step">
              <span className="flow-ix mono">{String(i + 1).padStart(2, "0")}</span>
              {s}
            </div>
          ))}
        </div>
        <div className="flow-wires" aria-hidden="true">
          <svg viewBox="0 0 1000 60" preserveAspectRatio="none">
            <path d="M125 0V30H875V0M500 30V60" fill="none" stroke="#2a2a2a" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <path className="flow-pulse" d="M125 0V30H875V0" fill="none" stroke="var(--jade)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" pathLength={1} />
          </svg>
        </div>

        <div className="feature-grid">
          <article className="feature">
            <div className="feature-art" aria-hidden="true">
              <div className="ui">
                <div className="ui-row"><span className="ui-ok" />Encryption at rest<em>On</em></div>
                <div className="ui-row"><span className="ui-ok" />SSO &amp; MFA<em>On</em></div>
                <div className="ui-row"><span className="ui-ok" />Audit log<em>On</em></div>
                <div className="ui-row dim"><span />Pen test<em>Scheduled</em></div>
              </div>
            </div>
            <p><b>Security.</b> One security model, reviewed once and applied to every product in the group.</p>
          </article>
          <article className="feature">
            <div className="feature-art" aria-hidden="true">
              <div className="ui">
                <div className="ui-head mono">BILLING</div>
                <div className="ui-row">Disclosurely<em className="pill-ok">Active</em></div>
                <div className="ui-row">The Beauty Network<em className="pill-ok">Active</em></div>
                <div className="ui-row dim">Appraisal Software<em>Soon</em></div>
              </div>
            </div>
            <p><b>Billing.</b> Shared subscriptions, invoicing and payments, so each team ships product instead.</p>
          </article>
          <article className="feature">
            <div className="feature-art" aria-hidden="true">
              <div className="ui">
                <div className="ui-head mono">INFRASTRUCTURE</div>
                <div className="bars">
                  {Array.from({ length: 28 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 60}ms` }} />)}
                </div>
                <div className="ui-row dim">All services<em className="pill-ok">Operational</em></div>
              </div>
            </div>
            <p><b>Infrastructure.</b> Hosting, monitoring and deploys run once, centrally, for every company.</p>
          </article>
        </div>
        <a href="#contact" className="text-link">Talk to us about the platform <Arrow /></a>
      </div>
    </section>
  );
}

/** Mintlify-style stats band with a glowing trend line. */
export function Numbers() {
  const stats = [
    ["3", "companies in the group"],
    ["100+", "Disclosurely customers"],
    ["1,000+", "UK beauticians on The Beauty Network"],
  ];
  return (
    <section className="numbers">
      <div className="wrap">
        <div className="numbers-head">
          <h2 className="split-title">
            Small companies.
            <span>Real customers, growing every month.</span>
          </h2>
        </div>
        <div className="trend" aria-hidden="true">
          <svg viewBox="0 0 1000 160" preserveAspectRatio="none">
            <defs>
              <linearGradient id="trend-fade" x1="0" x2="1">
                <stop offset="0" stopColor="var(--jade)" stopOpacity="0" />
                <stop offset=".5" stopColor="var(--jade)" stopOpacity=".6" />
                <stop offset="1" stopColor="#b8ffd9" />
              </linearGradient>
              <filter id="trend-glow" x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
            </defs>
            <path d="M0 150 C200 146 320 138 460 120 S720 70 1000 12" fill="none" stroke="url(#trend-fade)" strokeWidth="10" filter="url(#trend-glow)" opacity=".5" />
            <path d="M0 150 C200 146 320 138 460 120 S720 70 1000 12" fill="none" stroke="url(#trend-fade)" strokeWidth="2" vectorEffect="non-scaling-stroke" pathLength={1} />
          </svg>
        </div>
        <div className="stat-row">
          {stats.map(([n, l]) => (
            <div key={l}>
              <strong>{n}</strong>
              <span>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
