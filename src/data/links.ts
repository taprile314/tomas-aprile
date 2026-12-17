// Links shown under "explore". Edit this list to add, remove or reorder them.
// `href` can be an internal path ("/projects"; any `base` from astro.config is added
// automatically) or a full URL ("https://...").
export interface ExploreLink {
  label: string;
  href: string;
}

export const exploreLinks: ExploreLink[] = [
  { label: 'linkedin', href: 'https://www.linkedin.com/in/tomas-aprile/' },
  { label: 'github', href: 'https://github.com/taprile314' },
  { label: 'youtube', href: 'https://www.youtube.com/@tomas.apri314' },
];
