/** Shared between the enquiry form (browser) and the API route (server). */
export const TOPICS = ["Partner", "Launch", "Sell", "Get a price", "Not sure yet", "General enquiry"] as const;
export type Topic = (typeof TOPICS)[number];

export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "0x4AAAAAAHJgIbsg2TxXJAyB";

/** Free and personal email providers. Enquiries must come from a work or own-domain address. */
const FREE_DOMAINS = new Set([
  "gmail.com", "googlemail.com", "yahoo.com", "yahoo.co.uk", "ymail.com", "hotmail.com", "hotmail.co.uk",
  "outlook.com", "outlook.co.uk", "live.com", "live.co.uk", "msn.com", "icloud.com", "me.com", "mac.com",
  "aol.com", "aol.co.uk", "proton.me", "protonmail.com", "pm.me", "gmx.com", "gmx.co.uk", "mail.com",
  "zoho.com", "yandex.com", "yandex.ru", "btinternet.com", "sky.com", "talktalk.net", "virginmedia.com",
  "mailinator.com", "tutanota.com", "fastmail.com", "hey.com", "qq.com", "163.com",
]);

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isWorkEmail(email: string) {
  const domain = email.split("@")[1]?.toLowerCase().trim();
  return !!domain && !FREE_DOMAINS.has(domain);
}
