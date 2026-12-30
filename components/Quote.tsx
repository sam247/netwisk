/** Centred customer quote from Peony Community. */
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
        <p className="quote-by"><strong>Alice Bromwich</strong><span>Founder, Peony Community</span></p>
      </div>
    </section>
  );
}
