# CLAUDE.md

**PROJECT.md is the main specification for PEKELNA.WEB.** Read the relevant sections before every task
(see section 28.12) and follow its rules: dark monochrome palette only, no invented facts, projects,
clients, prices, contacts or legal details, `prefers-reduced-motion` support, mobile-first checks.

## Stack (adapted from PROJECT.md §13–14)

- Astro 7 (static pages + one on-demand endpoint `src/pages/api/contact.ts`), Vercel adapter
- TypeScript strict, `astro check` as lint
- Design tokens: `src/styles/tokens.css` (no Tailwind)
- Icons: `@lucide/astro` only
- Validation: `astro/zod`
- Fonts (self-hosted, Cyrillic): Manrope, Inter, IBM Plex Mono via Fontsource

## Content

All copy lives in `src/data/*.ts`. Projects: `src/data/projects.ts` — only real work, `published: true`
to show it. Env vars: see `.env.example`.

## Checks before finishing

```bash
npm run lint
npm run build
```
