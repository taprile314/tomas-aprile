# tomas-aprile

Personal site of Tomas Aprile. Built with [Astro](https://astro.build) (static output, plain CSS) and deployed to GitHub Pages.

Live: https://tomasaprile.dev.ar

## Commands

Requires Node 22.23.4+.

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm install`     | Install dependencies                          |
| `npm run dev`     | Dev server at `http://localhost:4321`               |
| `npm run build`   | Build the static site into `dist/`            |
| `npm run preview` | Serve the built site locally                  |

## Structure

- `src/layouts/BaseLayout.astro` — shared layout (meta tags, favicon, global styles). Every page wraps its content in it.
- `src/pages/index.astro` — home page.
- `src/data/links.ts` — the "explore" links. Edit this array to change them.
- `src/styles/global.css` — colors, typography, light/dark theme and Markdown page styles.
- `src/utils/url.ts` — `withBase()`, prefixes internal links with the `base` path if one is configured.
- `docs/wireframe.png` — original wireframe.

## Adding a page

Each file in `src/pages/` becomes a page: `src/pages/projects.md` → `/projects`, `src/pages/notes/first.md` → `/notes/first`.

**Markdown (easiest):** create `src/pages/projects.md`:

```md
---
layout: ../layouts/BaseLayout.astro
title: projects
description: Things I've built.
---

Some text. ## headings, lists, [links](https://example.com) and `code` are styled automatically.
```

The layout adds the "< home" link, the title and the site styles. In a subfolder, adjust the path: `layout: ../../layouts/BaseLayout.astro`.

**Astro (for custom layouts):** create `src/pages/projects.astro`:

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
---

<BaseLayout title="projects" description="Things I've built.">
  <h1>projects</h1>
</BaseLayout>
```

Then link it from the home by adding `{ label: 'projects', href: '/projects' }` to `src/data/links.ts`.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds with `withastro/action` and publishes with `actions/deploy-pages`. Pages is configured with source **GitHub Actions** (Settings → Pages). You can also run the workflow by hand from the Actions tab.

## Custom domain

The site is served at https://tomasaprile.dev.ar.

- `public/CNAME` contains `tomasaprile.dev.ar`, and `astro.config.mjs` sets `site` to it (no `base`).
- DNS: the subdomain is managed at [dev.ar](https://home.dev.ar/dashboard), which allows a single record per subdomain: a `CNAME` to `taprile314.github.io`. dev.ar does not proxy or terminate TLS.
- GitHub: Settings → Pages → Custom domain is `tomasaprile.dev.ar`; GitHub issues the Let's Encrypt certificate, and **Enforce HTTPS** is on.
- dev.ar asks to confirm the subdomain by email every 3 months; if it isn't confirmed within 10 days, the subdomain is released.
