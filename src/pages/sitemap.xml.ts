import type { APIRoute } from 'astro';
import { routes, serviceIds, servicePath } from '../i18n/routes';

/** Every page in both languages, with hreflang alternates. */
export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://dlcw-website-xi.vercel.app');
  const pairs = [
    ...Object.values(routes).map((r) => ({ es: r.es, en: r.en })),
    ...serviceIds.map((id) => ({ es: servicePath(id, 'es'), en: servicePath(id, 'en') })),
  ];
  const abs = (p: string) => new URL(p, base).href;
  const urls = pairs.flatMap((p) =>
    (['es', 'en'] as const).map(
      (lang) => `  <url>
    <loc>${abs(p[lang])}</loc>
    <xhtml:link rel="alternate" hreflang="es" href="${abs(p.es)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${abs(p.en)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(p.es)}"/>
  </url>`,
    ),
  );
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
