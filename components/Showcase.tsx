"use client";

import { useEffect, useRef, useState } from "react";
import type React from "react";

const Chevron = ({ dir }: { dir: "l" | "r" }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
    <path d={dir === "l" ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
  </svg>
);

type Slide = {
  key: string;
  brand: React.ReactNode;
  title: React.ReactNode;
  facts: [string, string][];
  cta: string;
  href: string;
  art: React.ReactNode;
  photo?: boolean;
};

const slides: Slide[] = [
  {
    key: "disclosurely",
    brand: <img src="/companies/disclosurely-logo.png" alt="Disclosurely" className="slide-logo" />,
    title: "Speak-up reporting that people actually trust.",
    facts: [["100+", "Customers"], ["5★", "Rated on G2"]],
    cta: "Visit disclosurely.com",
    href: "https://disclosurely.com",
    art: <img src="/companies/disclosurely-photo.webp" alt="" loading="lazy" />,
    photo: true,
  },
  {
    key: "tbn",
    brand: <img src="/companies/tbn-logo.png" alt="The Beauty Network" className="slide-logo slide-logo-tall" />,
    title: "The UK's network for beauty professionals.",
    facts: [["1,100", "UK beauticians"]],
    cta: "Visit thebeautynetworkk.com",
    href: "https://thebeautynetworkk.com",
    art: <img src="/companies/tbn-photo.webp" alt="" loading="lazy" />,
    photo: true,
  },
  {
    key: "hlc",
    brand: <img src="/companies/headlicechecker-logo.svg" alt="HeadLiceChecker" className="slide-logo slide-logo-hlc" />,
    title: "Check for head lice and nits from a photo.",
    facts: [["Free", "Photo check in your browser"], ["No download", "Works on any phone"]],
    cta: "Visit headlicechecker.com",
    href: "https://headlicechecker.com",
    art: <img src="/companies/headlicechecker-photo.webp" alt="" loading="lazy" />,
    photo: true,
  },
  {
    key: "peony",
    brand: <img src="/companies/peony-logo.svg" alt="Peony Community" className="slide-logo slide-logo-peony" />,
    title: <>Begin where your <em>soul</em> is, not where the calendar says.</>,
    facts: [["4", "Seasons, each with its own companion"], ["24", "Guided sessions to grow through"]],
    cta: "Visit peonycommunity.com",
    href: "https://peonycommunity.com",
    art: (
      <svg viewBox="0 0 400 500" preserveAspectRatio="xMaxYMax meet" className="peony-motif">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={40 + i * 36} y={260 - i * 40} width="22" height={240 + i * 40} className="peony-bar" style={{ animationDelay: `${i * -0.8}s` }} />
        ))}
        <polygon points="440,30 440,530 110,530" className="peony-tri" />
      </svg>
    ),
  },
];

export function Showcase() {
  const track = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const w = (el.firstElementChild as HTMLElement)?.offsetWidth ?? 1;
      setIdx(Math.round(el.scrollLeft / (w + 16)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (d: number) => {
    const el = track.current;
    const card = el?.children[Math.max(0, Math.min(slides.length - 1, idx + d))] as HTMLElement | undefined;
    const first = el?.firstElementChild as HTMLElement | null;
    if (el && card && first) el.scrollTo({ left: card.offsetLeft - first.offsetLeft, behavior: "smooth" });
  };

  return (
    <section id="companies" className="showcase">
      <div className="wrap showcase-head">
        <h2 className="showcase-title">
          Our companies.{" "}
          <span>Each one is independent and built around a single problem its customers care about.</span>
        </h2>
        <div className="showcase-ctrl">
          <button type="button" className="arrow-btn" aria-label="Previous" onClick={() => go(-1)} disabled={idx === 0}><Chevron dir="l" /></button>
          <button type="button" className="arrow-btn" aria-label="Next" onClick={() => go(1)} disabled={idx >= slides.length - 1}><Chevron dir="r" /></button>
          <a href="#contact" className="btn btn-light btn-sq">Talk to us <Chevron dir="r" /></a>
        </div>
      </div>
      <div className="showcase-rail">
        <div>
          <div className="slides" ref={track}>
            {slides.map((s) => (
              <article key={s.key} className={`slide slide-${s.key}${s.photo ? " slide-co" : ""}`}>
                <div className="slide-copy">
                  <div className="slide-brand">{s.brand}</div>
                  <h2>{s.title}</h2>
                  <dl>
                    {s.facts.map(([k, v]) => (
                      <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                    ))}
                  </dl>
                  <a href={s.href} className="btn btn-light btn-sq">{s.cta} <Chevron dir="r" /></a>
                </div>
                <div className={s.photo ? "slide-art slide-photo" : "slide-art"} aria-hidden="true">{s.art}</div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
