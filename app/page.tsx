import Link from "next/link";
import { Header } from "@/components/Header";
import { HeroOrbit, MiniWhisk } from "@/components/HeroOrbit";
import { Showcase } from "@/components/Showcase";
import { Quote } from "@/components/Quote";
import { LinkedInReel } from "@/components/LinkedInReel";
import { WhiskTilt } from "@/components/WhiskTilt";
import { Footer } from "@/components/Footer";
import { ContactModal } from "@/components/ContactModal";

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <section id="top" className="hub-hero">
          <WhiskTilt />
          <div className="grid-fade" aria-hidden="true" />
          <div className="wrap hub-hero-in">
            <div>
              <h1>
                Focused software.
                <br />
                Built to last.
              </h1>
              <p className="lead">
                Netwisk builds, owns and grows software companies that each do one job well, and keeps them for the long term.
              </p>
              <div className="actions">
                <a href="#companies" className="btn btn-light btn-lg">See our companies <Arrow /></a>
                <Link href="/built-something" className="btn btn-ghost btn-lg">Built something?</Link>
              </div>
            </div>
            <HeroOrbit />
          </div>
        </section>

        <Showcase />

        <Quote />

        <LinkedInReel />

        <section id="contact" className="cta">
          <div className="grid-fade" aria-hidden="true" />
          <div className="cta-glow" aria-hidden="true" />
          <div className="wrap cta-in">
            <MiniWhisk />
            <h2>
              Building something focused?
              <br />
              It could be next.
            </h2>
            <p className="lead">Selling a software business, looking to partner, or just want to talk. We read everything.</p>
            <div className="actions">
              <ContactModal label="Get in touch" title="Get in touch" intro="Selling, partnering or just saying hello. Tell us a little and we'll get back to you."><Arrow /></ContactModal>
              <a href="#companies" className="btn btn-ghost btn-lg">See our companies</a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
