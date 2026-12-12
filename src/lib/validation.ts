import { z } from "zod";

export const MAX_QTY = 10;

export const cartLineSchema = z.object({
  productSlug: z.string().min(1).max(100),
  variantId: z.string().min(1).max(100),
  quantity: z.number().int().min(1).max(MAX_QTY),
});

const required = (label: string, max = 120) =>
  z.string().trim().min(1, `Enter your ${label}.`).max(max, `${label[0].toUpperCase() + label.slice(1)} is too long.`);

export const checkoutFormSchema = z.object({
  firstName: required("first name", 80),
  lastName: required("last name", 80),
  email: z.string().trim().min(1, "Enter your email.").email("Enter a valid email, like name@example.com."),
  phone: z
    .string()
    .trim()
    .min(1, "Enter your phone number.")
    .regex(/^\+?[0-9\s().-]{6,20}$/, "Enter a valid phone number, digits only with an optional +."),
  country: z.string().trim().length(2, "Choose a country."),
  city: required("city", 100),
  postalCode: required("postal code", 20),
  street: required("street", 160),
  houseNumber: required("house number", 20),
  instructions: z.string().trim().max(500, "Keep instructions under 500 characters.").optional().or(z.literal("")),
  shippingMethodId: z.string().min(1, "Choose a delivery method."),
});

export type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;

export const checkoutRequestSchema = z.object({
  form: checkoutFormSchema,
  lines: z.array(cartLineSchema).min(1).max(20),
});

export const contactFormSchema = z.object({
  name: required("name", 120),
  email: z.string().trim().min(1, "Enter your email.").email("Enter a valid email, like name@example.com."),
  message: z
    .string()
    .trim()
    .min(10, "Write at least 10 characters.")
    .max(4000, "Keep your message under 4,000 characters."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const contactRequestSchema = contactFormSchema.extend({
  /** Honeypot: humans never see or fill this. */
  website: z.string().max(500).optional(),
  /** Epoch ms when the form was rendered; rejects instant bot submits. */
  startedAt: z.number().int(),
});
