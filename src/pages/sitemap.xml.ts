import type { APIRoute } from 'astro';
import { PUBLISHED_PROJECTS } from '../data/projects';

const STATIC = ['/', '/work/', '/services/', '/about/', '/process/', '/contact/', '/privacy/'];

export const GET: APIRoute = ({ site }) => {
  const urls = [...STATIC, ...PUBLISHED_PROJECTS.map((p) => `/work/${p.slug}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${new URL(u, site).toString()}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
