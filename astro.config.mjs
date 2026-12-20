// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE and BASE are injected by the CI (GitHub Pages) or set locally.
// With a custom domain, BASE stays "/".
const site = process.env.SITE ?? 'https://vitality-asso.fr';
const base = process.env.BASE ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
});
