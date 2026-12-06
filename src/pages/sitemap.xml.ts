import type { APIRoute } from 'astro';
import { PUBLISHED_PROJECTS } from '../data/projects';
import { LOCALES, localizePath } from '../i18n';

const STATIC = ['/', '/work/', '/services/', '/about/', '/process/', '/contact/', '/privacy/'];

export const GET: APIRoute = ({ site }) => {
  const paths = [...STATIC, ...PUBLISHED_PROJECTS.map((p) => `/work/${p.slug}/`)];
  const urls = LOCALES.flatMap((l) => paths.map((p) => localizePath(p, l)));
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${new URL(u, site).toString()}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
