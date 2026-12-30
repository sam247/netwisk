/**
 * Enquiry endpoint. Checks a work email and a Cloudflare Turnstile token, then hands the
 * lead to Better Ranking Communications, which stores it and queues any email itself.
 * Environment: TURNSTILE_SECRET_KEY (required).
 */
import { EMAIL_RE, TOPICS, isWorkEmail, type Topic } from "@/lib/enquiry";

const LEADS_ENDPOINT = "https://admin.betterranking.co.uk/sender/api/f/bs_up3tnzg7k5n1btp4gn8p9h1y";

/** Attribution fields the browser may send along with the form. */
const ATTRIBUTION = [
  "landing_page", "referrer", "hostname",
  "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content",
  "gclid", "fbclid", "msclkid",
] as const;

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

async function verifyTurnstile(token: string, ip: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret || !token) return false;
  const form = new URLSearchParams({ secret, response: token });
  if (ip) form.set("remoteip", ip);
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const company = clean(body.company, 160);
  const link = clean(body.link, 300);
  const rawTopic = clean(body.topic, 60);
  const topic: Topic = (TOPICS as readonly string[]).includes(rawTopic) ? (rawTopic as Topic) : "General enquiry";
  const message = clean(body.message, 5000);
  const website = clean(body.website, 200); // honeypot: passed on so Better Ranking marks it as spam
  const formName = clean(body.form_name, 60) || "contact";

  if (!website) {
    if (!name || !message || !EMAIL_RE.test(email)) {
      return Response.json({ ok: false, error: "Please add your name, a valid email and a message." }, { status: 422 });
    }
    if (!isWorkEmail(email)) {
      return Response.json({ ok: false, error: "Please use a work or company email address." }, { status: 422 });
    }
    const ip = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
    if (!(await verifyTurnstile(clean(body.token, 4000), ip))) {
      return Response.json({ ok: false, error: "We couldn't confirm you're human. Please try again." }, { status: 403 });
    }
  }

  const lead: Record<string, string> = { name, email, message, website, form_name: formName, topic };
  if (company) lead.company = company;
  if (link) lead.product_link = link;
  for (const k of ATTRIBUTION) {
    const v = clean(body[k], 500);
    if (v) lead[k] = v;
  }

  try {
    const res = await fetch(LEADS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(lead),
    });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
    if (!res.ok || data.ok !== true) throw new Error("rejected");
  } catch {
    return Response.json({ ok: false, error: "Sending failed. Please try again in a moment." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
