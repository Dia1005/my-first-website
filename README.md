# ANATOMIE Rouge #666

E-commerce site for the ANATOMIE Rouge #666 fragrance. The full specification and the decisions log are in [PROJECT.md](./PROJECT.md).

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: leave empty to run without payments
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
npm run typecheck
```

The site runs with no environment variables. Checkout and the contact form then say plainly that they aren't connected yet; nothing is simulated.

## Before taking real orders

1. **Product facts:** fill in `src/data/products.ts` (price in integer cents, currency, volume, availability, notes, concentration, ingredients, usage, packaging). Text fields take both languages: `{ en: "…", ru: "…" }`.
2. **Business details:** fill in `src/data/site.ts` (legal entity, email, phone, address, social accounts).
3. **Legal texts:** replace the pending pages in `src/app/[lang]/(legal)/`, in English and Russian.
4. **Supabase:** create a project, run `supabase/migrations/0001_init.sql`, add rows to `shipping_methods`, then set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
5. **Stripe:** set `STRIPE_SECRET_KEY`, then add a webhook endpoint at `https://<domain>/api/webhooks/stripe` for `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed` and `checkout.session.expired`, and set `STRIPE_WEBHOOK_SECRET`.
6. Set `NEXT_PUBLIC_SITE_URL` to the production domain.

Placeholders render as "To be announced". In development builds they're outlined in dashed red so none can ship unnoticed.

## Languages

The site is in English (`/en/...`) and Russian (`/ru/...`). Visiting a URL without a prefix redirects to the visitor's language (EN / RU switcher choice, then browser language, then English). Interface copy lives in `src/i18n/dictionaries/en.ts` and `ru.ts`; the Russian file is type-checked against the English one, so a missing translation fails `npm run typecheck`.

## Structure

```
src/app/[lang]     localized routes (home, collection, product, cart, checkout, order-confirmation, contact, legal)
src/app/api        checkout, Stripe webhook, contact
src/i18n           locales, dictionaries (en, ru), helpers; src/proxy.ts picks the language
src/components     layout · sections · product · cart · checkout · forms · animation · ui
src/data           product catalogue and business info (single source of truth)
src/lib            catalogue helpers, money (integer cents), validation (Zod), cart store, rate limit
src/services       payment (Stripe), orders, shipping, contact (Supabase): swappable providers
supabase/          database migrations
```
