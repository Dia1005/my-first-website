"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { checkoutFormSchema, type CheckoutFormValues } from "@/lib/validation";
import { countries } from "@/lib/countries";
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
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutFormSchema),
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
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setServerError(data.error ?? "Payment couldn't be started. Nothing has been charged. Try again in a moment.");
        return;
      }
      window.location.assign(data.url);
    } catch {
      setServerError("You appear to be offline. Check your connection and try again.");
    }
  }

  if (!cart.lines.length) {
    return (
      <div className="mt-16">
        <p className="prose-serif">Your bag is empty, so there&rsquo;s nothing to check out.</p>
        <Link href="/product/anatomie-rouge-666" className="btn btn-ghost mt-10">
          Discover the fragrance
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-14 grid gap-16 md:grid-cols-12">
      <div className="space-y-16 md:col-span-7">
        {cancelled && (
          <p role="status" className="border-l border-crimson pl-5 text-soft">
            Payment was cancelled. Nothing was charged, and your bag is unchanged.
          </p>
        )}
        {!canOrder && (
          <div role="status" className="border border-iron bg-deep p-6">
            <p className="text-bone">Orders aren&rsquo;t open yet.</p>
            <p className="mt-2 text-sm text-soft">
              {cart.subtotalMinor === null
                ? "Prices haven't been announced. You can fill in your details, but the order can't be placed until they are."
                : "Online payment and delivery are still being connected. No order can be placed and nothing will be charged."}
            </p>
          </div>
        )}

        <fieldset className="space-y-6">
          <legend className="mb-6 font-[family-name:var(--font-display)] text-3xl">Your details</legend>
          <div className="grid gap-6 sm:grid-cols-2">
            <TextField label="First name" autoComplete="given-name" error={errors.firstName?.message} {...register("firstName")} />
            <TextField label="Last name" autoComplete="family-name" error={errors.lastName?.message} {...register("lastName")} />
          </div>
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            hint="Your order confirmation is sent here."
            error={errors.email?.message}
            {...register("email")}
          />
          <TextField
            label="Phone"
            type="tel"
            autoComplete="tel"
            hint="Only used by the courier about your delivery."
            error={errors.phone?.message}
            {...register("phone")}
          />
        </fieldset>

        <fieldset className="space-y-6">
          <legend className="mb-6 font-[family-name:var(--font-display)] text-3xl">Delivery address</legend>
          <SelectField label="Country" autoComplete="country" error={errors.country?.message} {...register("country")}>
            <option value="">Choose a country</option>
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </SelectField>
          <div className="grid gap-6 sm:grid-cols-[2fr_1fr]">
            <TextField label="City" autoComplete="address-level2" error={errors.city?.message} {...register("city")} />
            <TextField label="Postal code" autoComplete="postal-code" error={errors.postalCode?.message} {...register("postalCode")} />
          </div>
          <div className="grid gap-6 sm:grid-cols-[2fr_1fr]">
            <TextField label="Street" autoComplete="address-line1" error={errors.street?.message} {...register("street")} />
            <TextField label="House number" error={errors.houseNumber?.message} {...register("houseNumber")} />
          </div>
          <TextArea
            label="Delivery instructions"
            optional
            hint="Door code, floor, a safe place to leave it."
            error={errors.instructions?.message}
            {...register("instructions")}
          />
        </fieldset>

        <fieldset>
          <legend className="mb-6 font-[family-name:var(--font-display)] text-3xl">Delivery method</legend>
          {!country ? (
            <p className="text-sm text-soft">Choose your country to see delivery options.</p>
          ) : available.length === 0 ? (
            <p className="text-sm text-soft">
              {shippingMethods.length === 0
                ? "Delivery options appear here once a delivery partner is connected."
                : "There's no delivery to this country yet."}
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
                  <span className="tabular-nums">{formatMoney(m.priceMinor, m.currency)}</span>
                </label>
              ))}
            </div>
          )}
          {errors.shippingMethodId && country && available.length > 0 && (
            <p className="mt-2 text-sm text-[#e0606b]">{errors.shippingMethodId.message}</p>
          )}
        </fieldset>

        <fieldset>
          <legend className="mb-4 font-[family-name:var(--font-display)] text-3xl">Payment</legend>
          <p className="text-sm text-soft">
            You&rsquo;ll pay on a secure page run by our payment provider. Card details never touch this site.
          </p>
        </fieldset>
      </div>

      <aside aria-labelledby="summary-title" className="md:col-span-4 md:col-start-9">
        <div className="md:sticky md:top-28">
          <h2 id="summary-title" className="font-[family-name:var(--font-display)] text-3xl">
            Order summary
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
              <dt className="text-soft">Subtotal</dt>
              <dd className="tabular-nums">
                <Price minor={cart.subtotalMinor} currency={cart.currency} />
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-soft">Delivery</dt>
              <dd className="tabular-nums">{selected ? formatMoney(selected.priceMinor, selected.currency) : <span className="text-ash">Choose a method</span>}</dd>
            </div>
            <div className="flex justify-between border-t border-iron pt-4 text-base">
              <dt>Total</dt>
              <dd className="tabular-nums">{total !== null && cart.currency ? formatMoney(total, cart.currency) : <span className="text-ash">—</span>}</dd>
            </div>
          </dl>
          <div className="mt-8 space-y-4">
            {serverError && <ErrorMessage>{serverError}</ErrorMessage>}
            <button type="submit" className="btn btn-primary w-full" disabled={!canOrder || isSubmitting}>
              {isSubmitting ? <LoadingState label="Opening secure payment" /> : "Continue to payment"}
            </button>
            <p className="meta">
              By ordering you accept the <Link href="/terms-and-conditions" className="underline underline-offset-4">terms</Link>{" "}
              and <Link href="/shipping-and-returns" className="underline underline-offset-4">returns policy</Link>.
            </p>
          </div>
        </div>
      </aside>
    </form>
  );
}
