import { Header } from "@/components/Header";
import { HeroWhisk } from "@/components/HeroWhisk";
import { Showcase } from "@/components/Showcase";
import { Portfolio } from "@/components/Portfolio";
import { Quote } from "@/components/Quote";
import { Platform, Numbers } from "@/components/Platform";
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
              <div className="grid-bg" aria-hidden="true" />
              <HeroWhisk />
              <div className="hero-in">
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

        <Portfolio />

        <Platform />

        <Numbers />

        <Quote />

        <Showcase />

        <section id="approach" className="approach">
          <div className="wrap approach-grid">
            <div className="approach-side">
              <h2 className="split-title">
                How we work.
                <span>Three rules every company in the group follows.</span>
              </h2>
              <a href="#contact" className="text-link">Work with us <Arrow /></a>
            </div>
            <ol className="rules">
              {principles.map((p, i) => (
                <li key={p.tag} className="rule">
                  <span className="rule-n">{String(i + 1).padStart(2, "0")}</span>
                  <div className="rule-body">
                    <p className="mono jade">{p.tag}</p>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </div>
                  <div className={`p-art p-art-${i}`} aria-hidden="true">
                    {i === 0 && <><b /><b /><b /><i /></>}
                    {i === 1 && <><b /><b /><b /></>}
                    {i === 2 && (
                      <svg viewBox="0 0 200 80" preserveAspectRatio="none"><path d="M0 70 C40 66 60 58 90 48 S150 20 200 8" fill="none" stroke="var(--jade)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" /><path d="M0 70 C40 66 60 58 90 48 S150 20 200 8 V80 H0Z" fill="url(#p-fill)" /><defs><linearGradient id="p-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(47,191,122,.35)" /><stop offset="1" stopColor="rgba(47,191,122,0)" /></linearGradient></defs></svg>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <div className="contact-card">
              <div className="contact-glow" aria-hidden="true" />
              <div className="contact-copy">
                <p className="mono jade">Contact</p>
                <h2>Building something focused?</h2>
                <p className="sub">Partnerships, acquisitions or a conversation about what we do next. We reply to every message.</p>
                <a href="mailto:hello@netwisk.com" className="btn btn-light btn-lg">hello@netwisk.com <Arrow /></a>
              </div>
              <ul className="contact-topics">
                {[
                  ["Acquisitions", "Selling a focused software business?", "Acquisition enquiry"],
                  ["Partnerships", "Integrations, resellers and joint work", "Partnership enquiry"],
                  ["Press", "Interviews, facts and brand assets", "Press enquiry"],
                ].map(([t, d, subj]) => (
                  <li key={t}>
                    <a href={`mailto:hello@netwisk.com?subject=${encodeURIComponent(subj)}`}>
                      <span><strong>{t}</strong><em>{d}</em></span>
                      <Arrow />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
