# Portfolio site (Astro)

A single static HTML page for GitHub Pages: the dossier layout (left rail), inline CSS,
and a small inline script for the theme toggle and section highlight.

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
- `src/components/Rail.astro` — left rail / mobile header
- `src/components/AegisDiagram.astro` — inline SVG system diagram
- `src/styles/global.css` — design tokens and layout
- `public/` — favicon, OG image, robots, sitemap

## Notes

- CSS is inlined into the HTML: one request, zero subresources.
- Theme: `prefers-color-scheme` by default, with a manual toggle (stored in `localStorage`).
- `index.html` is about 22.8 KB (gzip ~7 KB).
- Lighthouse: Accessibility 100, Best Practices 100, SEO 100.
- `prefers-reduced-motion`, a skip link, and 44px targets are included.
