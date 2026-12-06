import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    year: z.number(),
    summary: z.string(),
    tags: z.array(z.string()),
    role: z.array(z.string()),
    // Placeholder cover art is generated from these until real images exist.
    art: z.enum(['orbit', 'stripes', 'grid', 'blob', 'stack', 'sun']),
    colors: z.object({ bg: z.string(), fg: z.string(), accent: z.string() }),
    featured: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

export const collections = { projects };
