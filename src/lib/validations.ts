import { z } from 'astro/zod';
import { LIMITS, MESSAGES, PROJECT_TYPES } from '../data/contact';

const text = (min: number, max: number) =>
  z
    .string({ error: MESSAGES.required })
    .trim()
    .min(min, { error: MESSAGES.tooShort(min) })
    .max(max, { error: MESSAGES.tooLong(max) });

const projectTypes = PROJECT_TYPES.map((t) => t.value) as [string, ...string[]];

export const contactSchema = z.object({
  name: text(LIMITS.name.min, LIMITS.name.max),
  contact: text(LIMITS.contact.min, LIMITS.contact.max),
  projectType: z.enum(projectTypes).optional(),
  message: text(LIMITS.message.min, LIMITS.message.max),
  budget: z.string().trim().max(LIMITS.budget.max, { error: MESSAGES.tooLong(LIMITS.budget.max) }).optional(),
  consent: z.literal(true, { error: MESSAGES.consent }),
});

export type ContactInput = z.infer<typeof contactSchema>;
