# Setup notes

How the pieces are wired, so a later session doesn't depend on chat history. No secrets here: they live in the Convex dashboard and GitHub settings.

## Hosting
- GitHub Pages builds from GitHub Actions (`.github/workflows/deploy-site.yml`), not from a branch.
- Custom domain `galenwu.dev`, HTTPS enforced. The repository variable `VITE_CONVEX_URL` holds the production Convex URL for the build.
- DNS is at Squarespace: four `A` records on `@` for GitHub Pages and a `www` CNAME to `waylingu.github.io`.

## Analytics
- Umami Cloud (free Hobby plan) on `index.html` and `404.html`, limited to the `galenwu.dev` domain so local previews don't count. Cookie-free; visit data is stored by Umami.
- Custom events: `name-scatter`, `photo-toss`, `link-click` (with `link` = github, linkedin or email), `404-scatter`. The pantry isn't tracked.

## Photos
- Cropped to 4:5, resized to 800×1000 WebP, and stripped of all metadata (location, camera) before committing. Recipe: `magick <original> -auto-orient -crop <box> +repage -resize 800x1000 -strip -quality 80 photo-<name>.webp`.
- Originals stay out of the repo.

## Email
- `me@galenwu.dev` forwards to a personal inbox through Squarespace email forwarding (Mailgun MX records).

## Pantry backend (Convex)
- Dev deployment: `proficient-cheetah-240`. Production deployment: `ideal-duck-148`.
- Each deployment has its own GitHub OAuth app. Callback URL: `https://<deployment>.convex.site/oauth/github/callback`.
- Settings on each deployment: `AUTH_GITHUB_CLIENT_ID`, `AUTH_GITHUB_CLIENT_SECRET`, `ALLOWED_GITHUB_USER_IDS` (comma-separated GitHub user ids that may sign in). Production also has `SITE_URL=https://galenwu.dev`.
- Backend changes are not deployed by the workflow. Run `npx convex deploy` from `pantry/` after changing `pantry/convex/`.
- Backups: the "download backup" button on the pantry page saves every item as JSON.

## Known and accepted
- `npm audit` flags `ws` 8.21.0, which `convex` pins exactly (memory exhaustion from a hostile server's pings). The browser bundle doesn't include `ws`, and the CLI only talks to Convex, so it's left alone until `convex` updates it.

## Search
- Google Search Console: verified through the domain provider, which added a DNS CNAME record at Squarespace. Don't delete it, or verification is lost.
