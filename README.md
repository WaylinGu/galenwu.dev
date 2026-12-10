<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme-banner-dark.svg">
  <img alt="galenwu.dev: my personal site" src=".github/readme-banner-light.svg" width="100%">
</picture>

# galenwu.dev

My personal site, served at [galenwu.dev](https://galenwu.dev) by GitHub Pages.

- `index.html`: the homepage. Plain HTML, CSS and JavaScript with no build step.
- `404.html`: the page GitHub Pages shows for missing URLs.
- `assets/`: images. The favicon (`favicon.svg` plus PNG copies), the link preview image (`og-image.png`) and the About photos (`photo-*.webp`, 800×1000, metadata stripped).
- `favicon.ico`, `apple-touch-icon.png`: kept at the root, where some browsers and crawlers look for them without reading the page.
- `pantry/`: a household pantry inventory at `/pantry`, built with Vite, React and Convex. See `pantry/README.md`.

Pushing to `main` runs `.github/workflows/deploy-site.yml`, which tests and builds the pantry app, then deploys the whole site.
To preview the homepage, open `index.html` in a browser.
