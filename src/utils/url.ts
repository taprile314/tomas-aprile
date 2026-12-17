// Prefixes internal paths ("/projects") with Astro's `base`, if one is set in
// astro.config.mjs. Today there is no base (custom domain), so this is a no-op,
// but it keeps links working if the site ever moves under a sub-path again.
// External URLs ("https://..."), anchors ("#...") and mailto: are left as is.
export function withBase(href: string): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${href}`;
}
