# Portfolio site (Astro)

Static rebuild of the portfolio. The output is plain HTML/CSS/JS, so it runs on GitHub Pages without a server.

## Build

```powershell
npm install
npm run build
```

The build lands in `site/dist/`.

## Publish

The built site is committed to `/preview/` and served at:

```
https://kohaku912.github.io/portfolio/preview/
```

To refresh the preview:

```powershell
npm run build
Remove-Item ..\preview -Recurse -Force -ErrorAction SilentlyContinue
Copy-Item .\dist\* ..\preview -Recurse -Force
```

The repo root needs a `.nojekyll` file, otherwise GitHub Pages drops `_astro/`
(the directory starts with an underscore, which Jekyll ignores).

## Promote to the live root

1. Change `base` in `astro.config.mjs` from `/portfolio/preview` to `/portfolio`.
2. `npm run build`
3. Replace the repo root's `index.html`, `_astro/`, `favicon.svg`, `og.png`,
   `robots.txt`, `404.html` with `dist/`.
4. Remove `Disallow: /` from `robots.txt` (it exists to keep the preview out of search).

## Notes

- No web fonts, no external CSS. System fonts only.
- Light theme by default; the toggle stores the choice in `localStorage`.
- Lighthouse (light and dark): Accessibility 100, Best Practices 100, SEO 100.
