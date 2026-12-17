import { form } from "./content";
import { countries } from "./countries";

/**
 * Dependency-free validation for the lead form.
 *
 * Replaces the previous zod + @hookform/resolvers stack so that neither zod
 * (~38 KB gz) nor react-hook-form (~9 KB gz) ships to the browser. The rules
 * and messages mirror lib/content.ts (form.fields / form.errors) exactly.
 */

/** Values the client form tracks and submits (before form_source is appended). */
export type LeadInput = {
  fname: string;
  lname: string;
  email: string;
  fullphone: string;
  phone_country: string;
  language: string;
  only_countries: string;
  subid: string;
  form_token: string;
  website: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  referrer: string;
};

/**
 * Fully-parsed payload sent to the CRM. form_source is appended at submit;
 * the custom fields carry campaign data read from window.location at submit
 * time (custom1 = domain, custom2 = full page URL, custom3 = "a").
 */
export type LeadPayload = LeadInput & {
  form_source: string;
  custom1: string;
  custom2: string;
  custom3: string;
};

/** Field-level error map: key → message. Empty when every field is valid. */
export type FieldErrors = Partial<Record<keyof LeadInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const REQUIRED_FIELDS = ["fname", "lname", "email", "fullphone"] as const;

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

/** Validate a single field. Returns its error message, or undefined when valid. */
export function validateField(
  name: keyof LeadInput,
  value: string,
): string | undefined {
  switch (name) {
    case "fname":
      if (value.length < 2 || value.length > 60) return form.errors.fname;
      return undefined;
    case "lname":
      if (value.length < 2 || value.length > 60) return form.errors.lname;
      return undefined;
    case "email":
      if (!value || !EMAIL_RE.test(value)) return form.errors.email;
      return undefined;
    case "fullphone":
      if (value.length < 6 || value.length > 20) return form.errors.phone;
      return undefined;
    default:
      return undefined;
  }
}

/** Coerce an arbitrary object (form body) into a LeadPayload with safe defaults. */
export function coerceLead(body: unknown): LeadPayload {
  const o =
    typeof body === "object" && body !== null
      ? (body as Record<string, unknown>)
      : {};

  return {
    fname: asString(o.fname).trim(),
    lname: asString(o.lname).trim(),
    email: asString(o.email).trim(),
    fullphone: asString(o.fullphone).trim(),
    phone_country:
      asString(o.phone_country) ||
      `+${countries.find((c) => c.iso === form.phone.defaultIso)?.dial ?? 1}`,
    language: asString(o.language),
    only_countries: asString(o.only_countries),
    subid: asString(o.subid),
    form_token: asString(o.form_token),
    website: asString(o.website),
    utm_source: asString(o.utm_source),
    utm_medium: asString(o.utm_medium),
    utm_campaign: asString(o.utm_campaign),
    utm_term: asString(o.utm_term),
    utm_content: asString(o.utm_content),
    referrer: asString(o.referrer),
    form_source: asString(o.form_source),
    custom1: asString(o.custom1),
    custom2: asString(o.custom2),
    custom3: asString(o.custom3) || "a",
  };
}

/**
 * Parse and validate a request body. Returns the payload on success; on failure
 * returns only a boolean so the client never learns which field was rejected.
 */
export function parseLead(
  body: unknown,
): { ok: true; data: LeadPayload } | { ok: false } {
  const lead = coerceLead(body);
  for (const name of REQUIRED_FIELDS) {
    if (validateField(name, lead[name])) return { ok: false };
  }
  return { ok: true, data: lead };
}
