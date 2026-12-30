import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ContactModal } from "@/components/ContactModal";

export const metadata: Metadata = {
  title: "Built something, can't get customers? | Netwisk",
  description:
    "You built a good product but nobody's using it. Netwisk can run a launch sprint, partner with you for a share, or buy it outright.",
  alternates: { canonical: "/built-something" },
};

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const Tick = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2fbf7a" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
const Cross = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b6b6b" strokeWidth={2.5} strokeLinecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" /></svg>
);

const pains = [
  ["It works.", "But signups are a trickle."],
  ["You're a builder,", "not a marketer."],
  ["You've tried ads.", "They cost more than they made."],
  ["Your evenings are gone,", "and the roadmap keeps growing."],
];

const fit = ["A live product people can use today", "Some users or customers, even a handful", "A founder who wants to keep building, or to hand over cleanly"];
const notFit = ["An idea or a pitch deck", "A product with no users yet and no plan to launch", "Looking for investment only, with no help wanted"];

const tiers = [
  {
    name: "Launch",
    tag: "Sprint",
    line: "A fixed six-week push to get you found. You keep 100%.",
    price: null,
    note: "One-off, six weeks",
    items: ["Positioning and messaging", "SEO foundations and first content", "Launch plan and the right channels", "Handover, or roll into Partner"],
    cta: "Talk about a sprint",
    featured: false,
  },
  {
    name: "Partner",
    tag: "Recommended",
    line: "We grow it with you, for a share.",
    price: "Revenue share or equity",
    note: "Usually 10–30%, agreed upfront. No fee.",
    items: ["Everything in Launch, ongoing", "Our shared platform: billing, email, hosting, security", "A seat at the table on product", "Aligned incentives: we earn when you do"],
    cta: "Talk about Partner",
    featured: true,
  },
  {
    name: "Sell",
    tag: "Acquisition",
    line: "We buy it, and keep it running.",
    price: "Fair offer",
    note: "For live products with paying customers",
    items: ["Quick, plain-English valuation", "Clean handover, or stay involved", "Your customers looked after", "Owned, not flipped"],
    cta: "Talk about selling",
    featured: false,
  },
];

const faqs = [
  ["How much do you take as a partner?", "Usually between 10% and 30% of revenue or equity, depending on how far along you are and how much we take on. It's agreed and written down before we start."],
  ["How long does a partnership last?", "We agree a term up front that suits the product, and either side can end it on agreed notice."],
  ["Who owns the code and the customers?", "You do, unless you sell to us. Partnering never means handing over your product."],
  ["What if it doesn't work?", "We agree clear goals up front and review them together. If it isn't working, we wind down cleanly and you keep everything you built."],
];

const steps = [
  ["01", "Tell us what you built", "Two minutes: what it does, who it's for, where it's at."],
  ["02", "We take a look", "We use it, read the numbers, and give you an honest view."],
  ["03", "Pick your option", "Launch, Partner or Sell, with the terms in writing."],
];

const proof = [
  ["Disclosurely", "Speak-up reporting", "#4a63d6"],
  ["The Beauty Network", "Beauty professionals", "#d9d2c5"],
  ["HeadLiceChecker", "Photo lice check", "#5aa3a8"],
  ["Peony Community", "Reflective development", "#c9b27e"],
];

export default function BuiltSomething() {
  return (
    <>
      <Header />
      <main className="bs">
        <section className="bs-hero">
          <div className="grid-fade" aria-hidden="true" />
          <div className="bs-hero-glow" aria-hidden="true" />
          <div className="wrap bs-hero-in">
            <p className="mono jade bs-eyebrow">For founders</p>
            <h1>
              You built it.
              <br />
              Now nobody&apos;s using it.
            </h1>
            <p className="lead">Built something good but can&apos;t get it in front of people? We build and grow focused software for a living. Pick how much help you want.</p>
            <div className="actions">
              <a href="#options" className="btn btn-light btn-lg">See the options <Arrow /></a>
              <a href="#apply" className="btn btn-ghost btn-lg">Tell us what you built</a>
            </div>
          </div>
        </section>

        <section className="bs-section">
          <div className="wrap">
            <h2 className="bs-h2">Sound familiar?</h2>
            <div className="pains">
              {pains.map(([a, b]) => (
                <p key={a} className="pain">{a}<br /><span>{b}</span></p>
              ))}
            </div>
          </div>
        </section>

        <section className="bs-section">
          <div className="wrap">
            <h2 className="bs-h2">Who it&apos;s for.</h2>
            <div className="fit">
              <div className="fit-yes">
                <p className="mono jade">A good fit</p>
                <ul>{fit.map((x) => <li key={x}><Tick /><span>{x}</span></li>)}</ul>
              </div>
              <div className="fit-no">
                <p className="mono">Probably not for you</p>
                <ul>{notFit.map((x) => <li key={x}><Cross /><span>{x}</span></li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <section id="options" className="bs-section">
          <div className="wrap">
            <div className="bs-center">
              <h2 className="bs-h2">Three ways we can help.</h2>
              <p className="bs-sub">From a launch push to taking it off your plate entirely.</p>
            </div>
            <div className="tiers">
              {tiers.map((t) => (
                <article key={t.name} className={t.featured ? "tier tier-featured" : "tier"}>
                  <div className="tier-head"><h3>{t.name}</h3><span className="tier-tag">{t.tag}</span></div>
                  <p className="tier-line">{t.line}</p>
                  <div className="tier-price">
                    {t.price ? (
                      <strong>{t.price}</strong>
                    ) : (
                      <ContactModal
                        label="Get a price"
                        className="price-link"
                        title="Get a price for a Launch sprint"
                        intro="Tell us about the product and we'll send you a fixed price."
                        topics={["Get a price"]}
                        formName="launch-quote"
                        showLink
                        messageLabel="What do you need?"
                        messagePlaceholder="Where it's at, who it's for, and what you'd want from a sprint…"
                      >
                        <Arrow />
                      </ContactModal>
                    )}
                    <span>{t.note}</span>
                  </div>
                  <ul>{t.items.map((x) => <li key={x}><Tick /><span>{x}</span></li>)}</ul>
                  <a href="#apply" className={t.featured ? "btn btn-light btn-lg" : "btn btn-ghost btn-lg"}>{t.cta} <Arrow /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bs-section">
          <div className="wrap faq-grid">
            <div>
              <h2 className="bs-h2">Partner, in plain English.</h2>
              <p className="bs-sub">The questions every founder asks first.</p>
            </div>
            <div className="faq">
              {faqs.map(([q, a], i) => (
                <details key={q} open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bs-section">
          <div className="wrap">
            <h2 className="bs-h2">How it works.</h2>
            <div className="steps">
              {steps.map(([n, h, d]) => (
                <div key={n} className="step"><span className="mono jade">{n}</span><h3>{h}</h3><p>{d}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="bs-section">
          <div className="wrap">
            <h2 className="bs-h2">We&apos;ve done this before.</h2>
            <p className="bs-sub bs-sub-left">Four focused products, all built and grown inside the group.</p>
            <div className="proof">
              {proof.map(([n, d, c]) => (
                <Link key={n} href="/#companies" className="proof-item"><i style={{ background: c }} /><span><strong>{n}</strong><small>{d}</small></span></Link>
              ))}
            </div>
          </div>
        </section>

        <section id="apply" className="bs-apply">
          <div className="grid-fade" aria-hidden="true" />
          <div className="bs-hero-glow" aria-hidden="true" />
          <div className="bs-apply-in">
            <h2>Tell us what you built.</h2>
            <p className="bs-sub">We read every one, and reply to every live product.</p>
            <EnquiryForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
