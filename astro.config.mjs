// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
// Served from the custom domain tomasaprile.dev.ar via GitHub Pages
// (see README → "Custom domain").
export default defineConfig({
  site: 'https://tomasaprile.dev.ar',
  output: 'static',
});
