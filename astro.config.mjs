import { defineConfig } from 'astro/config';

// TODO: change to the final domain once it is registered.
export default defineConfig({
  site: 'https://www.dlcwgestion.es',
  trailingSlash: 'always',
  build: { format: 'directory', assets: 'assets' },
});
