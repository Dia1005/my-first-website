// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Canonical URLs, Open Graph and sitemap. Falls back to a neutral placeholder until the domain exists.
  site: env.NEXT_PUBLIC_SITE_URL || 'https://example.com',
  trailingSlash: 'ignore',
  // Pages are prerendered; only /api/contact runs on the server (see src/pages/api/contact.ts).
  adapter: vercel(),
  vite: {
    // Keep the variable names from PROJECT.md §26. NEXT_PUBLIC_* is public; secrets have no prefix.
    envPrefix: ['PUBLIC_', 'NEXT_PUBLIC_'],
  },
});
