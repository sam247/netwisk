"use client";

import { useState } from "react";
import { Logo } from "@/components/Logo";

type Item = { title: string; body: string };
const menus: { label: string; items?: Item[] }[] = [
  {
    label: "Companies",
    items: [
      { title: "Disclosurely", body: "Secure, anonymous speak-up reporting" },
      { title: "Appraisal Software", body: "Performance reviews managers finish" },
      { title: "Portfolio", body: "Everything we build and run" },
    ],
  },
  {
    label: "Approach",
    items: [
      { title: "Principles", body: "One problem per company" },
      { title: "Shared platform", body: "Security, billing and infrastructure" },
      { title: "Acquisitions", body: "How we buy and grow software" },
    ],
  },
  {
    label: "Resources",
    items: [
      { title: "Journal", body: "Notes on building focused software" },
      { title: "Press kit", body: "Logos, brand assets and facts" },
      { title: "Status", body: "Uptime across the group" },
    ],
  },
  { label: "Careers" },
  { label: "About" },
];

const Chevron = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className={open ? "nav nav-open" : "nav"}>
      <nav className="wrap nav-in" aria-label="Main">
        <a href="#top" className="brand"><Logo /></a>
        <ul className="nav-links">
          {menus.map((m) => (
            <li key={m.label} className={m.items ? "has-menu" : undefined}>
              {m.items ? (
                <>
                  <button type="button" className="nav-trigger" aria-haspopup="true">{m.label}<Chevron /></button>
                  <div className="menu">
                    {m.items.map((it) => (
                      <a key={it.title} href="#" className="menu-item">
                        <span className="menu-icon" aria-hidden="true" />
                        <span><strong>{it.title}</strong><em>{it.body}</em></span>
                      </a>
                    ))}
                  </div>
                </>
              ) : (
                <a href="#" className="nav-trigger">{m.label}</a>
              )}
            </li>
          ))}
        </ul>
        <div className="nav-cta">
          <a href="#contact" className="btn btn-ghost btn-sm">Contact</a>
          <a href="#companies" className="btn btn-light btn-sm">Our companies</a>
        </div>
        <button type="button" className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <i /><i />
        </button>
      </nav>
      {open && (
        <div className="mobile-menu wrap">
          {menus.map((m) => (
            <div key={m.label}>
              <p className="mono">{m.label}</p>
              {(m.items ?? [{ title: m.label, body: "" }]).map((it) => (
                <a key={it.title} href="#" onClick={() => setOpen(false)}>{it.title}</a>
              ))}
            </div>
          ))}
          <a href="#contact" className="btn btn-light" onClick={() => setOpen(false)}>Contact</a>
        </div>
      )}
    </header>
  );
}
