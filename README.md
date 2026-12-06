# my-first-website

A bold, playful portfolio for an independent digital designer, built with [Astro](https://astro.build).

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve the build
```

## Where things live

| What | Where |
| --- | --- |
| Name, email, socials, disciplines | `src/site.ts` |
| Colours, type scale, spacing, easing | `src/styles/tokens.css` |
| Projects (one Markdown file each) | `src/content/projects/*.md` |
| Project fields (schema) | `src/content.config.ts` |
| Pages | `src/pages/` (`index`, `work/`, `work/[slug]`, `about`, `contact`, `404`) |
| Reusable pieces | `src/components/` |
| Cursor, scroll reveals, magnetic links, theme shuffle | `src/scripts/interactions.js` |

## Add a project

Create `src/content/projects/my-project.md`:

```md
---
title: My Project
client: Client Name
year: 2026
summary: One sentence that sells it.
tags: [Branding, Motion]
role: [Brand identity]
art: orbit            # orbit | stripes | grid | blob | stack | sun (placeholder cover)
colors: { bg: '#ff9ee5', fg: '#0e0e0e', accent: '#3d3dff' }
featured: true        # show on the home page
order: 7
---

Your case study in Markdown.
```

## Experimental bits

- **Hero name**: each letter changes weight and width with the pointer distance (`HeroName.astro`)
- **Generative blobs**: canvas background that follows the pointer and recolours with the theme (`HeroCanvas.astro`)
- **Theme shuffle**: the round button in the nav cycles four accent palettes (saved in localStorage)
- **Custom cursor**: grows over links and shows labels from `data-cursor="..."`
- **Work index**: floating preview that follows the pointer, plus tag filters
- **Page transitions**: native cross-document view transitions (no JS)

Everything calms down under `prefers-reduced-motion`, and the cursor effects are off on touch devices.

## Placeholder content to replace

- All project copy and the generated cover art (use real images in `src/assets/`)
- Bio, timeline and portrait on the About page
- `public/cv.pdf` (linked from About, not yet added)
- `site` in `astro.config.mjs` (your real domain)
