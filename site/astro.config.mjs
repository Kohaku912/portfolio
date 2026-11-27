import { defineConfig } from 'astro/config';

// `BUILD_TARGET=preview` builds for /portfolio/preview/.
// The default builds for the live root, /portfolio/.
const isPreview = process.env.BUILD_TARGET === 'preview';

export default defineConfig({
  site: 'https://kohaku912.github.io',
  base: isPreview ? '/portfolio/preview' : '/portfolio',
  outDir: './dist',
  build: { assets: '_astro', inlineStylesheets: 'always' },
  compressHTML: true,
});
