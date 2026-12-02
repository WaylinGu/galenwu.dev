Pantry inventory app served at `/pantry`. Frontend: Vite and React. Backend: Convex. Sign-in: GitHub, limited to the owner's GitHub user id.

## Local setup
1. `npm install`
2. `npx convex dev` (log in and create a project when asked). It writes `.env.local` and generates `convex/_generated`.
3. Create a GitHub OAuth app whose callback URL is `<deployment>.convex.site/oauth/github/callback`, then run `npx convex env set` for `AUTH_GITHUB_CLIENT_ID`, `AUTH_GITHUB_CLIENT_SECRET` and `ALLOWED_GITHUB_USER_IDS` (comma-separated). Production also needs `SITE_URL`, with the same commands plus `--prod`.
4. `npm run dev`

## Tests
`npm test` runs the quick-add parser tests with Node's built-in test runner.

## Production
Pushing to `main` runs `.github/workflows/deploy-site.yml`, which builds this app into `/pantry` and deploys the site. The workflow reads the repository variable `VITE_CONVEX_URL`. Deploy the Convex backend separately with `npx convex deploy`.
