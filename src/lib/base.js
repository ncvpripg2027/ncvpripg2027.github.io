// Sub-path support (e.g. GitHub Pages project sites: https://user.github.io/repo/).
// BASE is '' when the site is served from the domain root, or '/repo' otherwise.
// It comes from Vite's `base` option (set via the BASE_PATH env var at build time).
export const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

// Prefix a root-relative asset path ('/assets/...') with the base path.
export const asset = (p) => (p && p.startsWith('/') && !p.startsWith('//') ? BASE + p : p);

// Strip the base path from a browser pathname ('/repo/committee' -> '/committee').
export const stripBase = (pathname) =>
  BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) || '/' : pathname;
