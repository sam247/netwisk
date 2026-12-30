/* eslint-disable @next/next/no-img-element */

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

import { LINKEDIN_URL } from "@/components/Footer";
export { LINKEDIN_URL };

/**
 * Recent LinkedIn posts. Edit this list as you post: each card links to the post on LinkedIn.
 * `href` should be the post's own URL once it's live.
 */
const posts = [
  {
    label: "Introducing",
    title: "Netwisk.",
    text: "Introducing Netwisk. For the last few years I've been building software companies that each do one job well. Netwisk is the home for them.",
    image: "/companies/disclosurely-photo.webp",
    href: LINKEDIN_URL,
  },
  {
    label: "How we work",
    title: "Owned, not flipped.",
    text: "Most software is built to be sold. We build ours to keep. Three rules at Netwisk: one problem per company, common rails, owned not flipped.",
    image: "/companies/disclosurely-photo.webp",
    href: LINKEDIN_URL,
  },
  {
    label: "Portfolio spotlight · 01",
    title: "Disclosurely",
    text: "Portfolio spotlight #1: Disclosurely. Speaking up at work shouldn't put anyone at risk.",
    image: "/companies/disclosurely-photo.webp",
    href: LINKEDIN_URL,
  },
];

export function LinkedInReel() {
  return (
    <section id="notes" className="reel">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">
            Notes from the group. <span>What we&apos;re building, and why, on LinkedIn.</span>
          </h2>
          <a href={LINKEDIN_URL} className="btn btn-ghost">Follow on LinkedIn <Arrow /></a>
        </div>
        <div className="reel-grid">
          {posts.map((p) => (
            <a key={p.title} href={p.href} className="post">
              <div className="post-head">
                <span className="post-icon" aria-hidden="true">
                  <svg viewBox="0 0 64 64" width="28" height="28"><path d="M15 44C22 27 37 19 50 24" fill="none" stroke="#2fbf7a" strokeWidth={10} strokeLinecap="round" /></svg>
                </span>
                <span><strong>Netwisk</strong><small>Company page</small></span>
              </div>
              <p className="post-text">{p.text}</p>
              <div className="post-media">
                <img src={p.image} alt="" loading="lazy" />
                <span className="mono jade">{p.label}</span>
                <strong>{p.title}</strong>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
