// Links shown under "explore". Edit this list to add, remove or reorder them.
// `href` can be an internal path ("/projects"; any `base` from astro.config is added
// automatically) or a full URL ("https://...").
export interface ExploreLink {
  label: string;
  href: string;
}

export const exploreLinks: ExploreLink[] = [
  { label: 'url-1', href: '#' }, // TODO: real link
  { label: 'url-2', href: '#' }, // TODO: real link
];
