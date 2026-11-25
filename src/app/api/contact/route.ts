import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { contactSchema } from "@/lib/validators";
import { rateLimit } from "@/lib/rate-limit";
import { sendContactEmail } from "@/lib/email";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "unknown";
  const allowed = await rateLimit(ip);
  if (!allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many messages — please wait a minute and try again." },
      { status: 429 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of (parsed.error as ZodError).issues) {
      const key = String(issue.path[0] ?? "form");
      if (!errors[key]) errors[key] = issue.message;
    }
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const { name, email, subject, message, company, _t } = parsed.data;

  if (company) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  if (_t && Date.now() - _t < 1200) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const result = await sendContactEmail({ name, email, subject, message });

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        error:
          result.reason === "not_configured"
            ? "The contact endpoint is not configured yet. Email me directly for now."
            : "Message could not be sent. Please try again or email me directly.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}