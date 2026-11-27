# Portfolio site (Astro)

A single static HTML page for GitHub Pages. No server, no JS, no subresources.

Live: <https://kohaku912.github.io/portfolio/>

## Build

```powershell
npm install
npm run build
```

`npm run build` targets the live root (`base: /portfolio`) and writes `site/dist/`.

For the review copy at `/portfolio/preview/`:

```powershell
$env:BUILD_TARGET = 'preview'
npm run build
Remove-Item Env:BUILD_TARGET
```

## Publish

```powershell
npm run build
Copy-Item .\dist\* ..\ -Recurse -Force
```

The preview copy lives in `../preview/` and keeps `robots.txt` as `Disallow: /`.

## Structure

- `src/pages/index.astro` — content and sections
- `src/styles/global.css` — compact design tokens and layout
- `public/` — favicon, OG image, robots, sitemap

## Notes

- CSS is inlined into the HTML (one request, zero subresources).
- No JavaScript. The theme follows `prefers-color-scheme`.
- `index.html` is about 12 KB.
- Lighthouse: Accessibility 100, Best Practices 100, SEO 100.
- `prefers-reduced-motion`, a skip link, and 46px targets are included.
