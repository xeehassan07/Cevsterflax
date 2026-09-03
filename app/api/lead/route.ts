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

  const endpoint = process.env.CRM_ENDPOINT;
  const apiKey = process.env.CRM_API_KEY;

  if (!endpoint) {
    // Dev fallback: log a redacted lead and pretend success.
    console.log("[lead] CRM_ENDPOINT not set — lead captured locally:", maskLead(lead));
    return NextResponse.json({ ok: true });
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
      },
      body: JSON.stringify(lead),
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

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[lead] CRM request failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: GENERIC_ERROR }, { status: 502 });
  }
}
