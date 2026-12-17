import { NextResponse } from "next/server";
import { parseLead } from "@/lib/validation";
import { isRateLimited, recordRequest, resolveIp, maskLead } from "@/lib/lead";

export const runtime = "nodejs";

const GENERIC_ERROR = "Something went wrong. Please try again.";

export async function POST(request: Request) {
  const ip = resolveIp(request.headers);

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many attempts. Please try again later." },
      { status: 429 },
    );
  }

  recordRequest(ip);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: GENERIC_ERROR }, { status: 400 });
  }

  // Honeypot: silently accept bots but never forward to the CRM.
  // Checked before validation so a bot gets no signal that it was caught.
  const rawWebsite =
    typeof body === "object" && body !== null && "website" in body
      ? (body as Record<string, unknown>).website
      : undefined;
  if (typeof rawWebsite === "string" && rawWebsite.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const parsed = parseLead(body);

  if (!parsed.ok) {
    // Never leak which field failed to the client.
    return NextResponse.json({ ok: false, error: GENERIC_ERROR }, { status: 400 });
  }

  const lead = parsed.data;

  // Lead-capture endpoint (form-encoded POST). Override via CRM_ENDPOINT env var.
  const endpoint =
    process.env.CRM_ENDPOINT ?? "https://meridianc-au.com/webactive-gb.php";

  try {
    // The CRM expects a JSON body with these exact fields, and it always
    // answers HTTP 200 - the real outcome is in the JSON body's `status`
    // field - so we parse the body instead of trusting res.ok.
    const payload = {
      firstName: lead.fname,
      lastName: lead.lname,
      email: lead.email,
      phone: `${lead.phone_country}${lead.fullphone.replace(/\D/g, "")}`,
      offerName: "cevsterflaxai-site",
      custom1: lead.custom1,
      custom2: lead.custom2,
      custom3: lead.custom3,
    };

    const forwardHeaders: Record<string, string> = { "Content-Type": "application/json" };
    if (ip && ip !== "unknown") {
      // Forward the real client IP - the CRM (Affilix) flags datacenter IPs
      // like Vercel's as fraud, so it must see the visitor's IP instead.
      forwardHeaders["X-Forwarded-For"] = ip;
      forwardHeaders["X-Real-IP"] = ip;
    }

    const res = await fetch(endpoint, {
      method: "POST",
      headers: forwardHeaders,
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      console.error(
        "[lead] CRM responded with status",
        res.status,
        "for lead",
        maskLead(lead),
      );
      return NextResponse.json({ ok: false, error: GENERIC_ERROR }, { status: 502 });
    }

    let result: { status?: string; message?: string } | null = null;
    try {
      result = (await res.json()) as { status?: string; message?: string };
    } catch {
      // Non-JSON response body: cannot confirm success.
    }

    if (result?.status === "success") {
      return NextResponse.json({ ok: true });
    }

    // CRM answered 200 but rejected the lead (validation, duplicate, etc.).
    // Log only status/message - never the full body, which echoes PII.
    console.error(
      "[lead] CRM rejected lead",
      maskLead(lead),
      result?.status ?? "unknown",
      result?.message ?? "",
    );
    return NextResponse.json({ ok: false, error: GENERIC_ERROR }, { status: 502 });
  } catch (err) {
    console.error("[lead] CRM request failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: GENERIC_ERROR }, { status: 502 });
  }
}
