import { z } from 'astro/zod';
import { LIMITS, PROJECT_TYPES } from '../data/contact';

/**
 * Field errors are language-neutral codes; the form shows them in the page's language
 * (components/forms/ContactForm.astro).
 */
const text = (min: number, max: number) =>
  z
    .string({ error: 'required' })
    .trim()
    .min(1, { error: 'required' })
    .min(min, { error: 'too_short' })
    .max(max, { error: 'too_long' });

const projectTypes = PROJECT_TYPES.map((t) => t.value) as [string, ...string[]];

export const contactSchema = z.object({
  name: text(LIMITS.name.min, LIMITS.name.max),
  contact: text(LIMITS.contact.min, LIMITS.contact.max),
  projectType: z.enum(projectTypes).optional(),
  message: text(LIMITS.message.min, LIMITS.message.max),
  budget: z.string().trim().max(LIMITS.budget.max, { error: 'too_long' }).optional(),
  consent: z.literal(true, { error: 'consent' }),
});

export type ContactInput = z.infer<typeof contactSchema>;
