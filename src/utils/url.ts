// Helper to prefix root-relative paths with Astro's `base` URL.
// Required because Astro does not automatically prepend `base` to
// string paths used in <img src>, <a href>, <link href>, etc.
//
// Example: withBase('/images/foo.png')
//   => '/WilmerLozano-Data-AnalystPortfolio/images/foo.png'

export const BASE = import.meta.env.BASE_URL;

export function withBase(path: string): string {
  // Leave external URLs, protocols and in-page hashes untouched.
  if (!path) return BASE;
  if (/^(https?:)?\/\//i.test(path) || /^(mailto:|tel:|data:|#)/i.test(path)) {
    return path;
  }

  const base = BASE.endsWith('/') ? BASE.slice(0, -1) : BASE;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;

  return `${base}${cleanPath}`;
}
