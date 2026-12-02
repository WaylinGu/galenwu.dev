# galenwu.dev

My personal site, served at [galenwu.dev](https://galenwu.dev) by GitHub Pages.

- `index.html`: the homepage. Plain HTML, CSS and JavaScript with no build step.
- `404.html`: the page GitHub Pages shows for missing URLs.
- `favicon.svg`, `og-image.png`: the browser tab icon and the link preview image.
- `photo-*.webp`: the About section photos (800×1000, metadata stripped).
- `pantry/`: a household pantry inventory at `/pantry`, built with Vite, React and Convex. See `pantry/README.md`.

Pushing to `main` runs `.github/workflows/deploy-site.yml`, which tests and builds the pantry app, then deploys the whole site.
To preview the homepage, open `index.html` in a browser.
