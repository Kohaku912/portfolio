import { defineConfig } from 'astro/config';

// Preview build: served at /portfolio/preview/.
// For the final promotion, change base to '/portfolio/' and copy dist/ to the repo root.
export default defineConfig({
  site: 'https://kohaku912.github.io',
  base: '/portfolio/preview',
  outDir: './dist',
  build: { assets: '_astro', inlineStylesheets: 'auto' },
  compressHTML: true,
});
