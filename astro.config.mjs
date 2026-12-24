// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

/**
 * The site runs at a domain root or under a subpath. Both values come from the
 * environment so a deploy target never has to be written into the source:
 *   SITE_URL=https://example.org BASE_PATH=/Common-Sense npm run build
 */
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  trailingSlash: 'always',
  // The review page used to be called the standard.
  redirects: { '/standard/': `${(process.env.BASE_PATH || '').replace(/\/+$/, '')}/review/` },
  compressHTML: true,
  integrations: [mdx()],
  // `assets`, not the default `_astro`: some hosts reserve names that start with an underscore.
  build: { format: 'directory', inlineStylesheets: 'auto', assets: 'assets' },
  devToolbar: { enabled: false },
});
