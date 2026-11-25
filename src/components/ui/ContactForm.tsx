"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  company: string;
};

const initialForm: FormState = { name: "", email: "", subject: "", message: "", company: "" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(form: FormState) {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(form.email.trim())) errors.email = "Please enter a valid email address.";
  if (form.subject.trim().length < 3) errors.subject = "Please add a subject.";
  if (form.message.trim().length < 20)
    errors.message = "Message should be at least 20 characters.";
  return errors;
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const setField = (field: keyof FormState) => (value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) {
      setErrors((e) => ({ ...e, [field]: undefined }));
    }
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    setServerError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          company: form.company,
          _t: Date.now(),
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        errors?: Partial<Record<keyof FormState, string>>;
      } | null;

      if (res.ok) {
        setStatus("success");
        setForm(initialForm);
        toast.success("Message sent", {
          description: "Thanks for reaching out — I'll get back to you soon.",
        });
      } else if (data?.errors) {
        setErrors(data.errors);
        setStatus("error");
      } else {
        setStatus("error");
        setServerError(data?.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setServerError("Network error — check your connection and try again.");
    }
  }

  const inputBase =
    "w-full border border-line bg-background/40 px-4 py-3.5 text-sm text-foreground placeholder:text-subtle transition-colors duration-200 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30";

  return (
    <div className="relative border border-line bg-surface p-7 shadow-card md:p-10">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/25 to-transparent" />

      {status === "success" ? (
        <div
          role="status"
          aria-live="polite"
          className="flex min-h-[360px] flex-col items-center justify-center text-center"
        >
          <span className="grid h-14 w-14 place-items-center rounded-full border border-line-strong bg-surface">
            <CheckCircle2 className="h-6 w-6 text-accent" strokeWidth={1.5} />
          </span>
          <h3 className="mt-6 text-xl font-medium tracking-tight text-foreground">
            Message sent
          </h3>
          <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-muted">
            Thanks for reaching out. I&apos;ll read it carefully and get back to
            you as soon as I can.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-8 text-[13px] font-medium text-muted underline-offset-4 hover:text-foreground hover:underline"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-subtle"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(e) => setField("name")(e.target.value)}
                placeholder="Your name"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                className={cn(inputBase, errors.name && "border-danger/60")}
              />
              {errors.name && (
                <p id="contact-name-error" className="mt-1.5 text-[12px] text-danger">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-subtle"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => setField("email")(e.target.value)}
                placeholder="you@example.com"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                className={cn(inputBase, errors.email && "border-danger/60")}
              />
              {errors.email && (
                <p id="contact-email-error" className="mt-1.5 text-[12px] text-danger">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-subtle"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              value={form.subject}
              onChange={(e) => setField("subject")(e.target.value)}
              placeholder="Internship, collaboration, project…"
              aria-invalid={!!errors.subject}
              aria-describedby={errors.subject ? "contact-subject-error" : undefined}
              className={cn(inputBase, errors.subject && "border-danger/60")}
            />
            {errors.subject && (
              <p id="contact-subject-error" className="mt-1.5 text-[12px] text-danger">
                {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-subtle"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={6}
              value={form.message}
              onChange={(e) => setField("message")(e.target.value)}
              placeholder="Tell me what you're building or what you have in mind…"
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              className={cn(inputBase, "resize-none", errors.message && "border-danger/60")}
            />
            {errors.message && (
              <p id="contact-message-error" className="mt-1.5 text-[12px] text-danger">
                {errors.message}
              </p>
            )}
          </div>

          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-company">Company</label>
            <input
              id="contact-company"
              name="company"
              type="text"
              value={form.company}
              onChange={(e) => setField("company")(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {status === "error" && serverError && (
            <div
              role="alert"
              className="flex items-start gap-3 border border-danger/30 bg-danger/10 px-4 py-3 text-[13px] text-danger"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
              {serverError}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <p aria-live="polite" className="font-mono text-[10px] uppercase tracking-[0.22em] text-subtle">
              {status === "sending" ? "Sending…" : "Encrypted · Spam protected"}
            </p>
            <button
              type="submit"
              disabled={status === "sending"}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-7 text-sm font-medium text-background transition-all duration-200 hover:bg-foreground/85 hover:shadow-lift disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "sending" ? (
                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
              ) : (
                <Send
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              )}
              {status === "sending" ? "Sending…" : "Send Message"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}