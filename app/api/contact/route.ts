/**
 * Contact form endpoint. Sends the enquiry by email through Resend.
 * Needs RESEND_API_KEY (and optionally CONTACT_TO / CONTACT_FROM) set in the deployment's environment.
 */
const TOPICS = ["Selling a business", "Partnership", "Press", "Something else"];

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real people never fill this hidden field.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const company = clean(body.company, 160);
  const topic = TOPICS.includes(clean(body.topic, 60)) ? clean(body.topic, 60) : "Something else";
  const message = clean(body.message, 5000);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please add your name, a valid email and a message." }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ error: "not_configured" }, { status: 503 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Netwisk website <website@netwisk.com>",
      to: [process.env.CONTACT_TO ?? "hello@netwisk.com"],
      reply_to: email,
      subject: `${topic}: ${name}${company ? ` (${company})` : ""}`,
      html: `<p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Company:</b> ${esc(company || "—")}<br><b>Topic:</b> ${esc(topic)}</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
    }),
  });

  if (!res.ok) return Response.json({ error: "Sending failed. Please email hello@netwisk.com." }, { status: 502 });
  return Response.json({ ok: true });
}
