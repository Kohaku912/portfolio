# Portfolio site (Astro)

Static rebuild of the portfolio. The output is plain HTML/CSS/JS, so it runs on GitHub Pages without a server.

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

The default build is copied to the repo root:

```powershell
npm run build
Copy-Item .\dist\* ..\ -Recurse -Force
```

The repo root needs `.nojekyll` (already committed), otherwise GitHub Pages drops
`_astro/` because Jekyll ignores directories that start with an underscore.

The preview copy lives in `../preview/` and keeps `robots.txt` as `Disallow: /`
so it does not compete with the live page in search.

## Structure

- `src/pages/index.astro` — content and sections
- `src/components/Rail.astro` — left rail / mobile header
- `src/components/AegisDiagram.astro` — inline SVG system diagram
- `src/styles/global.css` — design tokens and layout
- `public/` — favicon, OG image, robots, sitemap

## Notes

- No web fonts, no external CSS. System fonts only.
- Light theme by default; the toggle stores the choice in `localStorage`.
- Lighthouse (light and dark): Accessibility 100, Best Practices 100, SEO 100.
- `prefers-reduced-motion`, skip link, 44px targets, and print styles are included.
