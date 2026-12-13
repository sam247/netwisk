/** Vercel-style centred customer quote. Demo copy for now. */
export function Quote() {
  return (
    <section className="quote">
      <div className="wrap quote-in">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/companies/peony-logo.svg" alt="Peony Community" className="quote-logo" />
        <blockquote>
          “Netwisk gave us the platform and the focus to grow without the overhead. It’s rare to find a partner that
          builds this carefully and this quickly.”
        </blockquote>
        <p className="quote-by"><strong>Jane Doe</strong><span>Founder, Peony Community</span></p>
        <a href="#companies" className="btn btn-ghost">See our companies</a>
      </div>
    </section>
  );
}
