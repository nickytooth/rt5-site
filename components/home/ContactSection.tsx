"use client";

import { useId, useState } from "react";
import { CaretDown, CheckCircle, PaperPlaneRight } from "@phosphor-icons/react";
import { Container } from "@/components/ui/Container";
import { getUI } from "@/lib/content/ui";
import { FORMSPREE_ENDPOINT, contact } from "@/lib/content/data";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type Status = "idle" | "sending" | "success" | "error";

export function ContactSection({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(form: HTMLFormElement): boolean {
    const next: Record<string, string> = {};
    const name = (form.elements.namedItem("name") as HTMLInputElement)?.value.trim();
    const email = (form.elements.namedItem("email") as HTMLInputElement)?.value.trim();
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement)?.value.trim();
    if (!name) next.name = ui.contact.required;
    if (!email) next.email = ui.contact.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = ui.contact.invalidEmail;
    if (!message) next.message = ui.contact.required;
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!validate(form)) return;
    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const fieldBase =
    "w-full rounded-xl border border-line-strong bg-surface-2 px-4 py-3 text-ink placeholder:text-faint " +
    "transition-[border-color,box-shadow] duration-150 [transition-timing-function:var(--ease-out)] " +
    "focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40";

  return (
    <section
      id="contact"
      className="scroll-mt-[88px] border-t border-line bg-bg py-20 sm:py-28"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <h2 className="text-balance text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">
              {ui.contact.title}
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
              {ui.contact.lead}
            </p>
            <a
              href={`mailto:${contact.email}`}
              className="mt-8 inline-block text-lg font-semibold text-gold-deep hover:brightness-110"
            >
              {contact.email}
            </a>
          </div>

          <div className="rounded-[var(--radius-lg)] border border-line bg-surface p-6 sm:p-8">
            {status === "success" ? (
              <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                <CheckCircle size={48} weight="fill" className="text-gold-deep" />
                <p className="mt-4 max-w-xs text-lg font-medium text-ink">
                  {ui.contact.success}
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
                <Field label={ui.contact.name} error={errors.name}>
                  {(id, errorId) => (
                    <input
                      id={id}
                      name="name"
                      type="text"
                      autoComplete="name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errorId}
                      className={fieldBase}
                    />
                  )}
                </Field>
                <Field label={ui.contact.email} error={errors.email}>
                  {(id, errorId) => (
                    <input
                      id={id}
                      name="email"
                      type="email"
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                      aria-describedby={errorId}
                      className={fieldBase}
                    />
                  )}
                </Field>
                <Field label={ui.contact.interest}>
                  {(id) => (
                    <div className="relative">
                      <select
                        id={id}
                        name="interest"
                        className={cn(fieldBase, "appearance-none pr-10")}
                      >
                        <option value="membership">{ui.contact.interestOptions.join}</option>
                        <option value="partnership">{ui.contact.interestOptions.collab}</option>
                        <option value="other">{ui.contact.interestOptions.other}</option>
                      </select>
                      <CaretDown
                        size={16}
                        weight="bold"
                        aria-hidden
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-faint"
                      />
                    </div>
                  )}
                </Field>
                <Field label={ui.contact.message} error={errors.message}>
                  {(id, errorId) => (
                    <textarea
                      id={id}
                      name="message"
                      rows={4}
                      aria-invalid={!!errors.message}
                      aria-describedby={errorId}
                      className={cn(fieldBase, "resize-none")}
                    />
                  )}
                </Field>

                {status === "error" && (
                  <p role="alert" className="text-sm font-medium text-spark">
                    {ui.contact.error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold px-6 font-semibold text-gold-ink transition-[transform,filter] duration-150 [transition-timing-function:var(--ease-out)] hover:brightness-105 active:scale-[0.97] disabled:opacity-60"
                >
                  {status === "sending" ? (
                    ui.contact.sending
                  ) : (
                    <>
                      {ui.contact.submit}
                      <PaperPlaneRight size={18} weight="bold" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * A labelled form field. The control is passed as a render function so it can
 * take the generated `id` and, when there is an error, the id of its message.
 */
function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: (id: string, errorId?: string) => React.ReactNode;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <label htmlFor={id} className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-ink">{label}</span>
      {children(id, error ? errorId : undefined)}
      {error && (
        <span id={errorId} role="alert" className="text-sm font-medium text-spark">
          {error}
        </span>
      )}
    </label>
  );
}
