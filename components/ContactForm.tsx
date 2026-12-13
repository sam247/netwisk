"use client";

import { useState } from "react";
import type React from "react";

const TOPICS = ["Selling a business", "Partnership", "Press", "Something else"];

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, topic }),
      });
      const out = await res.json().catch(() => ({}));
      if (res.ok) return setState("sent");
      if (out.error === "not_configured") {
        // Email sending isn't set up yet: hand off to the visitor's mail app instead.
        const body = `${data.message}\n\n${data.name}${data.company ? `, ${data.company}` : ""}`;
        window.location.href = `mailto:hello@netwisk.com?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(body)}`;
        return setState("idle");
      }
      setError(out.error ?? "Something went wrong. Please email hello@netwisk.com.");
      setState("error");
    } catch {
      setError("Something went wrong. Please email hello@netwisk.com.");
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="form-card form-done" role="status">
        <span className="done-dot" aria-hidden="true" />
        <h3>Thanks, we&apos;ve got it.</h3>
        <p>We&apos;ll be in touch soon from hello@netwisk.com.</p>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      <fieldset className="topics">
        <legend>What&apos;s it about?</legend>
        {TOPICS.map((t) => (
          <label key={t} className={t === topic ? "topic on" : "topic"}>
            <input type="radio" name="topic-choice" value={t} checked={t === topic} onChange={() => setTopic(t)} />
            {t}
          </label>
        ))}
      </fieldset>
      <div className="row">
        <label className="field"><span>Name</span><input name="name" required autoComplete="name" maxLength={120} /></label>
        <label className="field"><span>Work email</span><input name="email" type="email" required autoComplete="email" maxLength={200} /></label>
      </div>
      <label className="field"><span>Company <em>(optional)</em></span><input name="company" autoComplete="organization" maxLength={160} /></label>
      <label className="field"><span>Message</span><textarea name="message" required rows={5} maxLength={5000} placeholder="Tell us a little about what you're building or selling." /></label>
      <label className="hp" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      {state === "error" && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="btn btn-light btn-lg form-submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : <>Send message <Arrow /></>}
      </button>
    </form>
  );
}
