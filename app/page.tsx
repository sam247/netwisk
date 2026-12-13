import { Header } from "@/components/Header";
import { HeroWhisk } from "@/components/HeroWhisk";
import { WhiskTilt } from "@/components/WhiskTilt";
import { Footer } from "@/components/Footer";

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const principles = [
  { tag: "Focus", title: "One problem per company", body: "Narrow products, solved deeply, for customers who need them every week." },
  { tag: "Shared platform", title: "Built on common rails", body: "Security, billing and infrastructure are built once and shared across the group." },
  { tag: "Long term", title: "Owned, not flipped", body: "We hold what we build and keep improving it for the people who rely on it." },
];

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <section id="top" className="hero">
          <WhiskTilt />
          <div className="wrap">
            <div className="hero-frame">
              <span className="plus tl" aria-hidden="true" /><span className="plus tr" aria-hidden="true" />
              <span className="plus bl" aria-hidden="true" /><span className="plus br" aria-hidden="true" />
              <div className="grid-bg" aria-hidden="true" />
              <HeroWhisk />
              <div className="hero-in">
                <p className="pill"><span>Holding company</span><em>Disclosurely · Appraisal Software</em></p>
                <h1>Software that does one job brilliantly.</h1>
                <p className="lead">Netwisk builds, owns and runs focused software companies for people work, compliance and trust.</p>
                <div className="actions">
                  <a href="#companies" className="btn btn-light btn-lg">See our companies <Arrow /></a>
                  <a href="#contact" className="btn btn-ghost btn-lg">Talk to us</a>
                </div>
              </div>
            </div>
            <div className="hero-strip">
              <a href="https://disclosurely.com"><strong>Disclosurely</strong><span className="mono">Speak-up reporting</span></a>
              <a href="#companies"><strong>Appraisal Software</strong><span className="mono">Performance reviews</span></a>
              <a href="#contact"><strong>Your company?</strong><span className="mono">We&apos;re acquiring</span></a>
            </div>
          </div>
        </section>

        <section id="companies" className="wrap section">
          <h2>Our companies</h2>
          <p className="sub">Each one is independent and built around a single problem its customers care about.</p>
          <div className="cards">
            <a href="https://disclosurely.com" className="card">
              <div className="card-art" aria-hidden="true">
                <div className="mock">
                  <div className="mock-top"><span>REPORT #A-1042</span><span className="ok">● Encrypted</span></div>
                  <strong>Concern raised anonymously</strong>
                  <i style={{ width: "85%" }} /><i style={{ width: "60%" }} />
                  <div className="tags"><span>Triage</span><span>Two-way chat</span></div>
                </div>
              </div>
              <div className="card-body">
                <div className="card-head"><h3>Disclosurely</h3><Arrow /></div>
                <p>Secure, anonymous whistleblowing and speak-up reporting for organisations.</p>
                <span className="mono">disclosurely.com</span>
              </div>
            </a>
            <a href="#" className="card">
              <div className="card-art right" aria-hidden="true">
                <div className="mock">
                  <div className="mock-top"><span>REVIEW CYCLE</span></div>
                  {[["Goals", 80], ["Feedback", 62], ["Sign-off", 35]].map(([k, v]) => (
                    <div className="bar" key={k}><span>{k}</span><b><em style={{ width: `${v}%` }} /></b></div>
                  ))}
                </div>
              </div>
              <div className="card-body">
                <div className="card-head"><h3>Appraisal Software</h3><Arrow /></div>
                <p>Performance reviews and appraisals that managers actually finish.</p>
                <span className="mono">appraisalsoftware</span>
              </div>
            </a>
          </div>
        </section>

        <section id="approach" className="approach">
          <div className="wrap principles">
            {principles.map((p) => (
              <div key={p.tag}>
                <p className="mono jade">{p.tag}</p>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="contact-glow" aria-hidden="true" />
          <div className="wrap contact-in">
            <h2>Building something focused?</h2>
            <p className="sub">Partnerships, acquisitions or a conversation about what we do next.</p>
            <a href="mailto:hello@netwisk.com" className="btn btn-light btn-xl">hello@netwisk.com <Arrow /></a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
