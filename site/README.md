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

- `src/pages/index.astro` — Japanese page (`/`)
- `src/pages/en/index.astro` — English page (`/en/`)
- `src/components/Rail.astro` — left rail / mobile header, with the language switch
- `src/components/AegisDiagram.astro` — inline SVG system diagram
- `src/styles/global.css` — design tokens and layout
- `public/` — favicon, OG image, robots, sitemap, IndexNow key

## Notes

- Bilingual: `/` (ja) and `/en/` (en), with `hreflang` and a header switch.
- CSS is inlined into each HTML page: one request, zero subresources.
- Theme: `prefers-color-scheme` by default, with a manual toggle (stored in `localStorage`).
- `index.html` is about 23 KB per language (gzip ~7.7 KB).
- SEO: JSON-LD (ProfilePage/Person), canonical, hreflang, sitemap, robots, IndexNow key.
- Lighthouse: Accessibility 100, Best Practices 100, SEO 100.
- `prefers-reduced-motion`, a skip link, and 44px targets are included.
