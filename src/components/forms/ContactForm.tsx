"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormValues } from "@/lib/validation";
import { TextArea, TextField } from "./Field";
import { ErrorMessage, LoadingState, SuccessMessage } from "@/components/ui/Messages";

export function ContactForm() {
  const startedAt = useRef(Date.now());
  const honeypot = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactFormSchema), mode: "onTouched" });

  async function onSubmit(values: ContactFormValues) {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot.current?.value ?? "", startedAt: startedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setServerError(data.error ?? "Your message wasn't sent. Try again in a moment.");
        return;
      }
      reset();
      setStatus("sent");
    } catch {
      setServerError("You appear to be offline. Check your connection and try again.");
    }
  }

  if (status === "sent") {
    return (
      <SuccessMessage title="Message sent.">
        <p>Thank you. We&rsquo;ll reply to the email you gave.</p>
        <button type="button" className="link-quiet mt-6 text-sm" onClick={() => setStatus("idle")}>
          Write another message
        </button>
      </SuccessMessage>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
      <TextField label="Name" autoComplete="name" error={errors.name?.message} {...register("name")} />
      <TextField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
      <TextArea label="Message" rows={6} error={errors.message?.message} {...register("message")} />
      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {serverError && <ErrorMessage>{serverError}</ErrorMessage>}
      <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
        {isSubmitting ? <LoadingState label="Sending" /> : "Send message"}
      </button>
    </form>
  );
}
