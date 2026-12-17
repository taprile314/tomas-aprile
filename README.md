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

Not set up yet. To add one (e.g. `example.com`):

1. Create `public/CNAME` containing only the domain: `example.com`.
2. In `astro.config.mjs`, set `site: 'https://example.com'` and remove `base`.
3. At the DNS provider:
   - apex domain: `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (and optionally `AAAA` to `2606:50c0:8000::153` … `8003::153`);
   - subdomain (`www`, etc.): a `CNAME` record to `taprile314.github.io`.
4. In the repo, Settings → Pages → Custom domain: enter the domain, wait for the DNS check, then enable **Enforce HTTPS**.
