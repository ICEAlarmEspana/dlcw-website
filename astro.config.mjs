import { defineConfig } from 'astro/config';

// Canonical address of the site. Set SITE_URL in Vercel once the domain is
// live (e.g. https://www.dlcwgestion.es); until then Vercel's own production
// address is used so canonical links, hreflang and the sitemap are correct.
const site =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  'https://dlcw-website-xi.vercel.app';

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory', assets: 'assets' },
});
