"use client";

import { useEffect, useRef, useState } from "react";
import { HeroWhisk } from "@/components/HeroWhisk";

const Chevron = ({ dir }: { dir: "l" | "r" }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
    <path d={dir === "l" ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
  </svg>
);

const slides = [
  {
    key: "disclosurely",
    brand: "Disclosurely",
    title: "Speak-up reporting that people actually trust.",
    facts: [["Anonymous", "Two-way chat with reporters"], ["Encrypted", "Every report, by default"]],
    cta: "Visit disclosurely.com",
    href: "https://disclosurely.com",
    art: (
      <div className="mock mock-lg">
        <div className="mock-top"><span>REPORT #A-1042</span><span className="ok">● Encrypted</span></div>
        <strong>Concern raised anonymously</strong>
        <i style={{ width: "85%" }} /><i style={{ width: "60%" }} /><i style={{ width: "72%" }} />
        <div className="tags"><span>Triage</span><span>Two-way chat</span></div>
      </div>
    ),
  },
  {
    key: "appraisal",
    brand: "Appraisal Software",
    title: "Performance reviews that managers actually finish.",
    facts: [["Goals", "Set, tracked and reviewed"], ["Sign-off", "One cycle, start to finish"]],
    cta: "See Appraisal Software",
    href: "#companies",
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
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  return (
    <section id="companies" className="showcase">
      <div className="wrap showcase-head">
        <h2 className="showcase-title">
          Software that does one job brilliantly.{" "}
          <span>Netwisk builds, owns and runs focused companies for people work, compliance and trust.</span>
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
              <article key={s.key} className={`slide slide-${s.key}`}>
                <div className="slide-copy">
                  <p className="slide-brand">{s.brand}</p>
                  <h2>{s.title}</h2>
                  <dl>
                    {s.facts.map(([k, v]) => (
                      <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                    ))}
                  </dl>
                  <a href={s.href} className="btn btn-light btn-sq">{s.cta} <Chevron dir="r" /></a>
                </div>
                <div className="slide-art" aria-hidden="true">{s.art}</div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
