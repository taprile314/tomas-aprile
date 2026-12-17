// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
// GitHub Pages project site: https://taprile314.github.io/tomas-aprile/
// When a custom domain is set up, change `site` to it and remove `base`
// (see README → "Custom domain").
export default defineConfig({
  site: 'https://taprile314.github.io',
  base: '/tomas-aprile',
  output: 'static',
});
