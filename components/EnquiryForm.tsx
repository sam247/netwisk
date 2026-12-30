"use client";

import { useEffect, useId, useRef, useState } from "react";
import { EMAIL_RE, TOPICS, TURNSTILE_SITE_KEY, isWorkEmail, type Topic } from "@/lib/enquiry";

type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id?: string) => void;
};
declare global {
  interface Window { turnstile?: Turnstile }
}

const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
function loadTurnstile(): Promise<Turnstile> {
  return new Promise((resolve, reject) => {
    if (window.turnstile) return resolve(window.turnstile);
    let s = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT}"]`);
    if (!s) {
      s = document.createElement("script");
      s.src = SCRIPT;
      s.async = true;
      document.head.appendChild(s);
    }
    s.addEventListener("load", () => (window.turnstile ? resolve(window.turnstile) : reject()));
    s.addEventListener("error", () => reject());
  });
}

/** Page and campaign details sent with each lead, for filtering in the CRM. */
function attribution() {
  const out: Record<string, string> = {
    landing_page: window.location.href,
    hostname: window.location.hostname,
  };
  if (document.referrer) out.referrer = document.referrer;
  const q = new URLSearchParams(window.location.search);
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid", "msclkid"]) {
    const v = q.get(k);
    if (v) out[k] = v;
  }
  return out;
}

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/**
 * Enquiry form with a hidden honeypot field, work-email check and Cloudflare Turnstile.
 * `topics` limits which options are offered; `showLink` asks for a link to the product.
 */
export function EnquiryForm({
  topics = ["Partner", "Launch", "Sell", "Not sure yet"],
  defaultTopic,
  showLink = true,
  messageLabel = "Where's it at?",
  messagePlaceholder = "Users, revenue, what you've tried so far…",
  submitLabel = "Send it over",
  formName = "built-something",
}: {
  topics?: Topic[];
  defaultTopic?: Topic;
  showLink?: boolean;
  messageLabel?: string;
  messagePlaceholder?: string;
  submitLabel?: string;
  formName?: string;
}) {
  const id = useId();
  const widgetEl = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);
  const [topic, setTopic] = useState<Topic>(defaultTopic ?? topics[0]);
  const [token, setToken] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    loadTurnstile()
      .then((ts) => {
        if (cancelled || !widgetEl.current || widgetId.current) return;
        widgetId.current = ts.render(widgetEl.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "dark",
          callback: (t: string) => setToken(t),
          "expired-callback": () => setToken(""),
          "error-callback": () => setToken(""),
        });
      })
      .catch(() => setError("The human check didn't load. Please refresh the page."));
    return () => {
      cancelled = true;
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = undefined;
    };
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") ?? "").trim();
    if (!EMAIL_RE.test(email)) return setError("Please add a valid email.");
    if (!isWorkEmail(email)) return setError("Please use a work or company email address.");
    if (!token) return setError("Please complete the human check.");
    setError("");
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          name: f.get("name"),
          email,
          company: f.get("company"),
          link: f.get("link"),
          message: f.get("message"),
          website: f.get("website") ?? "",
          form_name: formName,
          token,
          ...attribution(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setState("idle");
      if (widgetId.current) window.turnstile?.reset(widgetId.current);
      setToken("");
    }
  }

  if (state === "done") {
    return (
      <div className="form-card form-done" role="status">
        <span className="done-dot" aria-hidden="true" />
        <h3>Thanks, it&apos;s with us.</h3>
        <p>We read every enquiry and will be in touch.</p>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={submit} noValidate>
      {topics.length > 1 && (
        <fieldset className="topics">
          <legend>I&apos;m interested in</legend>
          <div>
            {topics.map((t) => (
              <label key={t} className={t === topic ? "topic on" : "topic"}>
                <input type="radio" name="topic" value={t} checked={t === topic} onChange={() => setTopic(t)} />
                {t}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className="row">
        <label className="field" htmlFor={`${id}-name`}>Name<input id={`${id}-name`} name="name" autoComplete="name" required /></label>
        <label className="field" htmlFor={`${id}-email`}>Work email<input id={`${id}-email`} name="email" type="email" autoComplete="email" required /></label>
      </div>
      {showLink ? (
        <label className="field" htmlFor={`${id}-link`}>Link to what you built<input id={`${id}-link`} name="link" type="url" placeholder="https://" /></label>
      ) : (
        <label className="field" htmlFor={`${id}-company`}>Company (optional)<input id={`${id}-company`} name="company" autoComplete="organization" /></label>
      )}
      <label className="field" htmlFor={`${id}-message`}>{messageLabel}<textarea id={`${id}-message`} name="message" rows={4} placeholder={messagePlaceholder} required /></label>
      {/* Honeypot: hidden from people and screen readers, tempting to bots. */}
      <div className="hp" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div ref={widgetEl} className="turnstile" />
      {error && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="btn btn-light btn-lg form-submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : submitLabel} <Arrow />
      </button>
      <p className="form-note">We only use these details to reply to you.</p>
    </form>
  );
}
