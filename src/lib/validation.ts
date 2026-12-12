import { z } from "zod";
import { locales } from "@/i18n/config";
import { en, type ValidationMessages } from "@/i18n/dictionaries/en";

export const MAX_QTY = 10;

export const cartLineSchema = z.object({
  productSlug: z.string().min(1).max(100),
  variantId: z.string().min(1).max(100),
  quantity: z.number().int().min(1).max(MAX_QTY),
});

const required = (message: string, tooLong: string, max = 120) => z.string().trim().min(1, message).max(max, tooLong);

/** Built per language so the browser shows errors in the visitor's language. */
export function makeCheckoutFormSchema(m: ValidationMessages) {
  return z.object({
    firstName: required(m.firstName, m.tooLong, 80),
    lastName: required(m.lastName, m.tooLong, 80),
    email: z.string().trim().min(1, m.email).email(m.emailInvalid),
    phone: z
      .string()
      .trim()
      .min(1, m.phone)
      .regex(/^\+?[0-9\s().-]{6,20}$/, m.phoneInvalid),
    country: z.string().trim().length(2, m.country),
    city: required(m.city, m.tooLong, 100),
    postalCode: required(m.postalCode, m.tooLong, 20),
    street: required(m.street, m.tooLong, 160),
    houseNumber: required(m.houseNumber, m.tooLong, 20),
    instructions: z.string().trim().max(500, m.instructionsTooLong).optional().or(z.literal("")),
    shippingMethodId: z.string().min(1, m.shippingMethod),
  });
}

export function makeContactFormSchema(m: ValidationMessages) {
  return z.object({
    name: required(m.name, m.tooLong, 120),
    email: z.string().trim().min(1, m.email).email(m.emailInvalid),
    message: z.string().trim().min(10, m.messageShort).max(4000, m.messageLong),
  });
}

/** Server-side schemas: the shape is what matters there, not the wording. */
export const checkoutFormSchema = makeCheckoutFormSchema(en.validation);
export const contactFormSchema = makeContactFormSchema(en.validation);

export type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;
export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const checkoutRequestSchema = z.object({
  form: checkoutFormSchema,
  lines: z.array(cartLineSchema).min(1).max(20),
  /** Language of the pages Stripe returns the customer to. */
  locale: z.enum(locales).optional(),
});

export const contactRequestSchema = contactFormSchema.extend({
  /** Honeypot: humans never see or fill this. */
  website: z.string().max(500).optional(),
  /** Epoch ms when the form was rendered; rejects instant bot submits. */
  startedAt: z.number().int(),
});
