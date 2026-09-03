import type { LeadPayload } from "./validation";

/**
 * In-memory rate limiter.
 * 5 submissions per IP per 10 minutes.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

export function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = buckets.get(ip);

  if (!bucket || bucket.resetAt <= now) {
    return false;
  }
  return bucket.count >= MAX_REQUESTS;
}

export function recordRequest(ip: string): void {
  const now = Date.now();
  const bucket = buckets.get(ip);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return;
  }

  bucket.count += 1;
}

/** Resolve a best-effort client IP from common proxy headers. */
export function resolveIp(headers: Headers): string {
  const xff = headers.get("x-forwarded-for");
  if (xff) {
    return xff.split(",")[0].trim();
  }
  return headers.get("x-real-ip") ?? "unknown";
}

/** Mask PII so console logging never emits a full email or phone number. */
export function maskLead(lead: LeadPayload): Record<string, unknown> {
  const maskEmail = (email: string) => {
    const [local, domain] = email.split("@");
    if (!domain) return "***";
    const visible = local.slice(0, 1);
    return `${visible}***@${domain}`;
  };

  const maskPhone = (phone: string) => {
    const digits = phone.replace(/\D/g, "");
    const visible = digits.slice(-3);
    return `***${visible}`;
  };

  return {
    fname: lead.fname.slice(0, 1),
    lname: lead.lname.slice(0, 1),
    email: maskEmail(lead.email),
    phone_country: lead.phone_country,
    phone_tail: maskPhone(lead.fullphone),
    subid: lead.subid,
    form_token: lead.form_token,
    utm_source: lead.utm_source,
    utm_medium: lead.utm_medium,
    utm_campaign: lead.utm_campaign,
    utm_term: lead.utm_term,
    utm_content: lead.utm_content,
    referrer: lead.referrer,
    language: lead.language,
    form_source: lead.form_source,
  };
}
