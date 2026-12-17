# tomas-aprile

Personal site of Tomas Aprile. Built with [Astro](https://astro.build) (static output, plain CSS) and deployed to GitHub Pages.

Live: https://taprile314.github.io/tomas-aprile/

## Commands

Requires Node 22.23.4+.

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm install`     | Install dependencies                          |
| `npm run dev`     | Dev server at `http://localhost:4321/tomas-aprile/` |
| `npm run build`   | Build the static site into `dist/`            |
| `npm run preview` | Serve the built site locally                  |

## Structure

- `src/layouts/BaseLayout.astro` — shared layout (meta tags, favicon, global styles). Every page wraps its content in it.
- `src/pages/index.astro` — home page.
- `src/data/links.ts` — the "explore" links. Edit this array to change them.
- `src/styles/global.css` — colors, typography and light/dark theme.
- `docs/wireframe.png` — original wireframe.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds with `withastro/action` and publishes with `actions/deploy-pages`. Pages is configured with source **GitHub Actions** (Settings → Pages). You can also run the workflow by hand from the Actions tab.

## Custom domain

The site is served at https://tomasaprile.dev.ar.

- `public/CNAME` contains `tomasaprile.dev.ar`, and `astro.config.mjs` sets `site` to it (no `base`).
- DNS: the subdomain is managed at [dev.ar](https://home.dev.ar/dashboard), which allows a single record per subdomain: a `CNAME` to `taprile314.github.io`. dev.ar does not proxy or terminate TLS.
- GitHub: Settings → Pages → Custom domain is `tomasaprile.dev.ar`; GitHub issues the Let's Encrypt certificate, and **Enforce HTTPS** is on.
- dev.ar asks to confirm the subdomain by email every 3 months; if it isn't confirmed within 10 days, the subdomain is released.
