/**
 * Enquiry endpoint. Checks the honeypot, a work email and a Cloudflare Turnstile token,
 * then sends the enquiry by email through Resend.
 * Environment: RESEND_API_KEY and TURNSTILE_SECRET_KEY (required); CONTACT_TO and CONTACT_FROM (optional).
 */
import { EMAIL_RE, TOPICS, isWorkEmail, type Topic } from "@/lib/enquiry";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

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
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real people never fill this hidden field. Pretend it worked.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const company = clean(body.company, 160);
  const link = clean(body.link, 300);
  const rawTopic = clean(body.topic, 60);
  const topic: Topic = (TOPICS as readonly string[]).includes(rawTopic) ? (rawTopic as Topic) : "General enquiry";
  const message = clean(body.message, 5000);

  if (!name || !message || !EMAIL_RE.test(email)) {
    return Response.json({ error: "Please add your name, a valid email and a message." }, { status: 422 });
  }
  if (!isWorkEmail(email)) {
    return Response.json({ error: "Please use a work or company email address." }, { status: 422 });
  }

  const ip = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  if (!(await verifyTurnstile(clean(body.token, 4000), ip))) {
    return Response.json({ error: "We couldn't confirm you're human. Please try again." }, { status: 403 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) return Response.json({ error: "The form isn't set up yet. Please try again later." }, { status: 503 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Netwisk website <website@netwisk.com>",
      to: [to],
      reply_to: email,
      subject: `${topic}: ${name}${company ? ` (${company})` : ""}`,
      html: `<p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Company:</b> ${esc(company || "-")}<br><b>Link:</b> ${esc(link || "-")}<br><b>Topic:</b> ${esc(topic)}</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
    }),
  });

  if (!res.ok) return Response.json({ error: "Sending failed. Please try again in a moment." }, { status: 502 });
  return Response.json({ ok: true });
}
