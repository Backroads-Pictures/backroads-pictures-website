import { NextResponse } from "next/server";
import { DISPATCH_FIELDS, DISPATCH_FORM_ACTION, EMAIL_PATTERN } from "@/lib/dispatch";

/*
 * POST /api/dispatch  { email, page, website? }
 *
 * Adds a signup to the Backroads Dispatch list: checks the address, then
 * submits it to the Google Form, which writes it to the signups spreadsheet.
 * `website` is a honeypot field people never see; bots that fill it in get a
 * polite "ok" and nothing is saved.
 */

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: { email?: unknown; page?: unknown; website?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad-request" }, { status: 400 });
  }

  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return NextResponse.json({ ok: false, error: "invalid-email" }, { status: 400 });
  }
  const page = typeof body.page === "string" ? body.page.slice(0, 200) : "";

  const form = new URLSearchParams({
    [DISPATCH_FIELDS.email]: email,
    [DISPATCH_FIELDS.page]: page,
  });

  try {
    const res = await fetch(DISPATCH_FORM_ACTION, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form.toString(),
      // A redirect here means Google wants a sign-in, i.e. the response wasn't taken
      redirect: "manual",
      cache: "no-store",
    });
    if (res.status !== 200) {
      console.error("Dispatch signup: the form answered", res.status);
      return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
    }
  } catch (err) {
    console.error("Dispatch signup: couldn't reach the form", err);
    return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
