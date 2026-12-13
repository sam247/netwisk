"use client";

import { useEffect, useRef, useState } from "react";
import type React from "react";
import { HeroWhisk } from "@/components/HeroWhisk";

const Chevron = ({ dir }: { dir: "l" | "r" }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
    <path d={dir === "l" ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
  </svg>
);

type Slide = {
  key: string;
  brand: React.ReactNode;
  title: string;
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
    facts: [["1,000+", "UK beauticians"]],
    cta: "Visit The Beauty Network",
    href: "#",
    art: <img src="/companies/tbn-photo.webp" alt="" loading="lazy" />,
    photo: true,
  },
  {
    key: "appraisal",
    brand: <span className="slide-wordmark">Appraisal Software</span>,
    title: "Performance reviews that managers actually finish.",
    facts: [["—", "Customers"], ["—", "Rating"]],
    cta: "Coming soon",
    href: "#",
    art: (
      <div className="mock mock-lg">
        <div className="mock-top"><span>REVIEW CYCLE</span><span>Q4</span></div>
        {([["Goals", 80], ["Feedback", 62], ["Sign-off", 35]] as const).map(([k, v]) => (
          <div className="bar" key={k}><span>{k}</span><b><em style={{ width: `${v}%` }} /></b></div>
        ))}
      </div>
    ),
  },
  {
    key: "next",
    brand: "netwisk",
    title: "Building something focused? It could be next.",
    facts: [["Acquire", "Focused software businesses"], ["Partner", "Shared platform, long-term"]],
    cta: "Talk to us",
    href: "#contact",
    art: <HeroWhisk />,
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
              <article key={s.key} className={`slide slide-${s.key}${s.key === "next" ? "" : " slide-co"}`}>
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
