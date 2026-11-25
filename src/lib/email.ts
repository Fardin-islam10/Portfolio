import "server-only";
import { Resend } from "resend";
import { profile } from "@/data/profile";

export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const resendKey = process.env.RESEND_API_KEY;

export async function sendContactEmail(payload: ContactPayload) {
  if (!resendKey) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[contact] RESEND_API_KEY not set — skipping email send.");
      return { ok: true as const, sent: false as const };
    }
    return { ok: false as const, reason: "not_configured" as const };
  }

  const resend = new Resend(resendKey);

  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
    to: process.env.CONTACT_EMAIL ?? profile.email,
    replyTo: payload.email,
    subject: `[Portfolio] ${payload.subject}`,
    text: [
      `New message from ${payload.name}`,
      `Email: ${payload.email}`,
      "",
      payload.message,
      "",
      `— sent via ${profile.siteUrl}`,
    ].join("\n"),
    html: `
      <div style="font-family:ui-sans-serif,system-ui,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#16161a">
        <p style="font-size:12px;letter-spacing:0.14em;text-transform:uppercase;color:#6b6b72">Portfolio contact</p>
        <h2 style="margin:8px 0 4px;font-size:20px">${escapeHtml(payload.subject)}</h2>
        <p style="margin:0 0 24px;font-size:13px;color:#6b6b72">
          from <strong style="color:#16161a">${escapeHtml(payload.name)}</strong> ·
          <a href="mailto:${escapeHtml(payload.email)}" style="color:#16161a">${escapeHtml(payload.email)}</a>
        </p>
        <div style="padding:16px;background:#f5f5f3;border-radius:8px;font-size:14px;line-height:1.7;white-space:pre-wrap">${escapeHtml(payload.message)}</div>
        <p style="margin-top:24px;font-size:12px;color:#6b6b72">Sent from ${escapeHtml(profile.siteUrl)}</p>
      </div>
    `,
  });

  if (error) {
    console.error("[contact] Failed to send email:", error);
    return { ok: false as const, reason: "provider_error" as const };
  }

  return { ok: true as const, sent: true as const };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}