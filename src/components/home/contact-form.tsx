"use client";

import { useRef, useState, type FormEvent } from "react";
import type { Dictionary } from "@/i18n/get-dictionary";

type Props = { formId: string; email: string; t: Dictionary["form"] };
type Field = "name" | "email" | "message";
type Status = "idle" | "sending" | "success" | "error";

const limits = { name: 80, email: 254, message: 5000 };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: Record<Field, string>, t: Props["t"]) {
  const errors: Partial<Record<Field, string>> = {};
  if (values.name.trim().length < 2) errors.name = t.errors.name;
  else if (values.name.length > limits.name) errors.name = t.errors.tooLong;
  if (!emailPattern.test(values.email.trim())) errors.email = t.errors.email;
  else if (values.email.length > limits.email) errors.email = t.errors.tooLong;
  if (values.message.trim().length < 10) errors.message = t.errors.message;
  else if (values.message.length > limits.message) errors.message = t.errors.tooLong;
  return errors;
}

/**
 * Sends to Formspree with fetch, so the visitor stays on the page.
 * Spam protection: a hidden "_gotcha" field (Formspree drops any submission
 * that fills it) plus Formspree's own filtering.
 */
export function ContactForm({ formId, email, t }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    const values = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    };
    const found = validate(values, t);
    setErrors(found);
    const first = (Object.keys(found) as Field[])[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`Formspree responded ${response.status}`);
      setStatus("success");
      form.current?.reset();
    } catch {
      setStatus("error");
    }
  }

  const field = (name: Field) => ({
    id: `contact-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    onInput: () => errors[name] && setErrors((e) => ({ ...e, [name]: undefined })),
    className:
      "w-full rounded-md border border-line-strong bg-surface px-4 py-3.5 text-[16px] text-ink placeholder:text-muted transition-colors hover:border-ink-soft/60 focus:border-accent focus:outline-none aria-invalid:border-red-400",
  });

  const errorText = (name: Field) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="text-sm text-red-400 in-data-[theme=light]:text-red-700">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form ref={form} onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-name" className="text-sm text-ink-soft">{t.name}</label>
          <input type="text" autoComplete="name" maxLength={limits.name} required {...field("name")} />
          {errorText("name")}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-email" className="text-sm text-ink-soft">{t.email}</label>
          <input type="email" autoComplete="email" inputMode="email" maxLength={limits.email} required {...field("email")} />
          {errorText("email")}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className="text-sm text-ink-soft">{t.message}</label>
        <textarea rows={6} maxLength={limits.message} required {...field("message")} />
        {errorText("message")}
      </div>

      {/* Honeypot: hidden from people, tempting for bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-gotcha">{t.honeypot}</label>
        <input id="contact-gotcha" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          className="press inline-flex h-13 items-center justify-center gap-3 rounded-full bg-ink px-8 font-semibold text-bg transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 animate-spin" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 3a9 9 0 1 0 9 9" strokeLinecap="round" />
            </svg>
          ) : null}
          {status === "sending" ? t.sending : t.send}
        </button>
      </div>

      <div role="status" aria-live="polite" className="min-h-6">
        {status === "success" ? (
          <p className="rounded-md border border-accent/50 bg-surface px-4 py-3 text-ink">{t.success}</p>
        ) : null}
        {status === "error" ? (
          <p className="rounded-md border border-red-400/60 bg-surface px-4 py-3 text-ink">
            {t.error}{" "}
            <a href={`mailto:${email}`} className="underline underline-offset-4">{email}</a>
          </p>
        ) : null}
        {status === "idle" && Object.keys(errors).some((k) => errors[k as Field]) ? (
          <p className="sr-only">{t.invalid}</p>
        ) : null}
      </div>
    </form>
  );
}
