"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { makeCheckoutFormSchema, type CheckoutFormValues } from "@/lib/validation";
import { countriesFor } from "@/lib/countries";
import { useI18n } from "@/i18n/I18nProvider";
import { formatMoney, sumMinor } from "@/lib/money";
import { useCart } from "@/components/cart/CartProvider";
import { TextArea, TextField, SelectField } from "@/components/forms/Field";
import { ErrorMessage, LoadingState } from "@/components/ui/Messages";
import { Price } from "@/components/ui/Price";

type ShippingMethod = { id: string; label: string; priceMinor: number; currency: string; estimate: string | null; countries: string[] };

export function CheckoutForm({
  shippingMethods,
  paymentReady,
  cancelled,
}: {
  shippingMethods: ShippingMethod[];
  paymentReady: boolean;
  cancelled: boolean;
}) {
  const cart = useCart();
  const { lang, t, href } = useI18n();
  const c = t.checkout;
  const schema = useMemo(() => makeCheckoutFormSchema(t.validation), [t]);
  const countries = useMemo(() => countriesFor(lang), [lang]);
  const money = (minor: number, currency: string) => formatMoney(minor, currency, lang);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { country: "", shippingMethodId: "", instructions: "" },
  });

  const country = useWatch({ control, name: "country" });
  const shippingId = useWatch({ control, name: "shippingMethodId" });
  const available = shippingMethods.filter((m) => m.countries.includes(country) && m.currency === cart.currency);
  const selected = available.find((m) => m.id === shippingId);
  const total =
    cart.subtotalMinor !== null && selected ? sumMinor([cart.subtotalMinor, selected.priceMinor]) : null;

  const canOrder = paymentReady && shippingMethods.length > 0 && cart.subtotalMinor !== null && cart.lines.length > 0;

  async function onSubmit(form: CheckoutFormValues) {
    setServerError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form,
          lines: cart.lines.map((l) => ({ productSlug: l.productSlug, variantId: l.variantId, quantity: l.quantity })),
          locale: lang,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string; code?: keyof typeof c.errors };
      if (!res.ok || !data.url) {
        setServerError(c.errors[data.code ?? "failed"] ?? c.errors.failed);
        return;
      }
      window.location.assign(data.url);
    } catch {
      setServerError(t.common.offline);
    }
  }

  if (!cart.lines.length) {
    return (
      <div className="mt-16">
        <p className="prose-serif">{c.emptyBag}</p>
        <Link href={href("/product/anatomie-rouge-666")} className="btn btn-ghost mt-10">
          {t.common.discoverFragrance}
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-14 grid gap-16 md:grid-cols-12">
      <div className="space-y-16 md:col-span-7">
        {cancelled && (
          <p role="status" className="border-l border-crimson pl-5 text-soft">
            {c.cancelled}
          </p>
        )}
        {!canOrder && (
          <div role="status" className="border border-iron bg-deep p-6">
            <p className="text-bone">{c.closedTitle}</p>
            <p className="mt-2 text-sm text-soft">
              {cart.subtotalMinor === null ? c.closedPrices : c.closedPayment}
            </p>
          </div>
        )}

        <fieldset className="space-y-6">
          <legend className="mb-6 font-[family-name:var(--font-display)] text-3xl">{c.details}</legend>
          <div className="grid gap-6 sm:grid-cols-2">
            <TextField label={c.firstName} autoComplete="given-name" error={errors.firstName?.message} {...register("firstName")} />
            <TextField label={c.lastName} autoComplete="family-name" error={errors.lastName?.message} {...register("lastName")} />
          </div>
          <TextField
            label={c.email}
            type="email"
            autoComplete="email"
            hint={c.emailHint}
            error={errors.email?.message}
            {...register("email")}
          />
          <TextField
            label={c.phone}
            type="tel"
            autoComplete="tel"
            hint={c.phoneHint}
            error={errors.phone?.message}
            {...register("phone")}
          />
        </fieldset>

        <fieldset className="space-y-6">
          <legend className="mb-6 font-[family-name:var(--font-display)] text-3xl">{c.address}</legend>
          <SelectField label={c.country} autoComplete="country" error={errors.country?.message} {...register("country")}>
            <option value="">{c.chooseCountry}</option>
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </SelectField>
          <div className="grid gap-6 sm:grid-cols-[2fr_1fr]">
            <TextField label={c.city} autoComplete="address-level2" error={errors.city?.message} {...register("city")} />
            <TextField label={c.postalCode} autoComplete="postal-code" error={errors.postalCode?.message} {...register("postalCode")} />
          </div>
          <div className="grid gap-6 sm:grid-cols-[2fr_1fr]">
            <TextField label={c.street} autoComplete="address-line1" error={errors.street?.message} {...register("street")} />
            <TextField label={c.houseNumber} error={errors.houseNumber?.message} {...register("houseNumber")} />
          </div>
          <TextArea
            label={c.instructions}
            optional
            hint={c.instructionsHint}
            error={errors.instructions?.message}
            {...register("instructions")}
          />
        </fieldset>

        <fieldset>
          <legend className="mb-6 font-[family-name:var(--font-display)] text-3xl">{c.method}</legend>
          {!country ? (
            <p className="text-sm text-soft">{c.methodChooseCountry}</p>
          ) : available.length === 0 ? (
            <p className="text-sm text-soft">
              {shippingMethods.length === 0 ? c.methodNone : c.methodNoCountry}
            </p>
          ) : (
            <div className="space-y-3">
              {available.map((m) => (
                <label
                  key={m.id}
                  className="flex cursor-pointer items-center justify-between gap-4 border border-iron p-5 has-[:checked]:border-bone has-[:focus-visible]:outline has-[:focus-visible]:outline-crimson"
                >
                  <span className="flex items-center gap-4">
                    <input type="radio" value={m.id} className="accent-crimson" {...register("shippingMethodId")} />
                    <span>
                      {m.label}
                      {m.estimate && <span className="meta block">{m.estimate}</span>}
                    </span>
                  </span>
                  <span className="tabular-nums">{money(m.priceMinor, m.currency)}</span>
                </label>
              ))}
            </div>
          )}
          {errors.shippingMethodId && country && available.length > 0 && (
            <p className="mt-2 text-sm text-[#e0606b]">{errors.shippingMethodId.message}</p>
          )}
        </fieldset>

        <fieldset>
          <legend className="mb-4 font-[family-name:var(--font-display)] text-3xl">{c.payment}</legend>
          <p className="text-sm text-soft">
            {c.paymentNote}
          </p>
        </fieldset>
      </div>

      <aside aria-labelledby="summary-title" className="md:col-span-4 md:col-start-9">
        <div className="md:sticky md:top-28">
          <h2 id="summary-title" className="font-[family-name:var(--font-display)] text-3xl">
            {c.summary}
          </h2>
          <ul className="mt-6 divide-y divide-iron border-y border-iron">
            {cart.lines.map((l) => (
              <li key={`${l.productSlug}:${l.variantId}`} className="py-4 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="didone">{l.product.name}</span>
                  <span className="tabular-nums">
                    <Price minor={l.lineTotalMinor} currency={l.product.currency} />
                  </span>
                </div>
                <p className="meta mt-1">
                  {l.quantity} × <Price minor={l.variant.priceMinor} currency={l.product.currency} />
                  {l.variant.volume && ` · ${l.variant.volume}`}
                </p>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-soft">{c.subtotal}</dt>
              <dd className="tabular-nums">
                <Price minor={cart.subtotalMinor} currency={cart.currency} />
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-soft">{c.delivery}</dt>
              <dd className="tabular-nums">{selected ? money(selected.priceMinor, selected.currency) : <span className="text-ash">{c.chooseMethod}</span>}</dd>
            </div>
            <div className="flex justify-between border-t border-iron pt-4 text-base">
              <dt>{c.total}</dt>
              <dd className="tabular-nums">{total !== null && cart.currency ? money(total, cart.currency) : <span className="text-ash">—</span>}</dd>
            </div>
          </dl>
          <div className="mt-8 space-y-4">
            {serverError && <ErrorMessage>{serverError}</ErrorMessage>}
            <button type="submit" className="btn btn-primary w-full" disabled={!canOrder || isSubmitting}>
              {isSubmitting ? <LoadingState label={c.opening} /> : c.pay}
            </button>
            <p className="meta">
              {c.acceptBefore}
              <Link href={href("/terms-and-conditions")} className="underline underline-offset-4">{c.acceptTerms}</Link>
              {c.acceptAnd}
              <Link href={href("/shipping-and-returns")} className="underline underline-offset-4">{c.acceptReturns}</Link>
              {c.acceptAfter}
            </p>
          </div>
        </div>
      </aside>
    </form>
  );
}
