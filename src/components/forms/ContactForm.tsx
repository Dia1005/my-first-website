"use client";

import { useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { makeContactFormSchema, type ContactFormValues } from "@/lib/validation";
import { useI18n } from "@/i18n/I18nProvider";
import { TextArea, TextField } from "./Field";
import { ErrorMessage, LoadingState, SuccessMessage } from "@/components/ui/Messages";

export function ContactForm() {
  const { t } = useI18n();
  const c = t.contact;
  const schema = useMemo(() => makeContactFormSchema(t.validation), [t]);
  const startedAt = useRef(Date.now());
  const honeypot = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(schema), mode: "onTouched" });

  async function onSubmit(values: ContactFormValues) {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot.current?.value ?? "", startedAt: startedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { code?: keyof typeof c.errors };
      if (!res.ok) {
        setServerError(c.errors[data.code ?? "failed"] ?? c.errors.failed);
        return;
      }
      reset();
      setStatus("sent");
    } catch {
      setServerError(t.common.offline);
    }
  }

  if (status === "sent") {
    return (
      <SuccessMessage title={c.sentTitle}>
        <p>{c.sentBody}</p>
        <button type="button" className="link-quiet mt-6 text-sm" onClick={() => setStatus("idle")}>
          {c.another}
        </button>
      </SuccessMessage>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
      <TextField label={c.name} autoComplete="name" error={errors.name?.message} {...register("name")} />
      <TextField label={c.email} type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
      <TextArea label={c.message} rows={6} error={errors.message?.message} {...register("message")} />
      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {serverError && <ErrorMessage>{serverError}</ErrorMessage>}
      <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
        {isSubmitting ? <LoadingState label={t.common.sending} /> : c.send}
      </button>
    </form>
  );
}
