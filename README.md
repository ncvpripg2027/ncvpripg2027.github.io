# NCVPRIPG 2027 website

Redesign of the NCVPRIPG conference site (React 18 + Vite, no UI framework).

## Commands

```bash
npm install        # once
npm run dev        # local development at http://localhost:5173
npm run build      # production build -> dist/ (pre-renders every page, sitemap, robots, .htaccess)
npm run preview    # serve dist/ locally to check the build
```

### Deploy on an Apache server (e.g. IISER Bhopal)
Upload the **contents of `dist/`** (including the hidden `.htaccess`) to the web root.

### Deploy on GitHub Pages (https://ncvpripg2027.github.io)
This repository is named
`ncvpripg2027.github.io`, Pages source is set to "GitHub Actions", and every push to `main` runs
`.github/workflows/deploy.yml`, which builds and publishes the site.

GitHub Pages ignores `.htaccess`; the build also emits what it needs instead: `404.html` (served with a real
404), `.nojekyll`, and small redirect pages for old URLs.

## Animations

Plain CSS (`Motion` and `Places to Visit` sections at the end of `global.css`) plus small scripts:
`src/lib/useReveal.js` (scroll-reveal), `src/components/CountUp.jsx` (home stats), and the progress bar /
back-to-top button in `Layout.jsx`. The Places page (`src/pages/PlacesToVisit.jsx`, data in `src/data/places.js`)
has a photo mosaic, per-place mini-galleries and a full-screen viewer (native `<dialog>`); every photo is from
Wikimedia Commons and credited next to it. Only `opacity`/`transform` are animated, content on screen at load is never hidden
(no flicker, no layout shift, crawlers see everything), and all motion is off when the visitor's system asks for
reduced motion.

## SEO

- The public address is `https://ncvpripg2027.github.io` (`site.url` in `src/site.js`; the GitHub workflow sets it
  automatically). It is used for canonical URLs, `sitemap.xml`, `robots.txt` and social previews.
- Every page is pre-rendered to static HTML at build time (`scripts/prerender.mjs`), so search engines and
  link previews see the full content, then React hydrates it.
- Page titles and descriptions live in **`src/routes.js`** (one entry per page). Add new pages there.
- `src/seo.js` adds canonical, Open Graph/Twitter tags and JSON-LD (`Event` with dates, venue and organisers on
  the home page; breadcrumbs on other pages). Update the event dates there if they change.
- `dist/.htaccess` gives clean URLs (`/committee`), 301 redirects (old `/day1`–`/day3`, `*.html`, trailing
  slashes), a real 404 page, caching and compression. Uncomment the HTTPS rule once HTTPS is enabled.

## Where to edit things

| What | File |
| --- | --- |
| Year, edition, host, dates, contact email, CFP PDF | `src/site.js` (`site`) |
| Main menu + in-page section tabs + footer links | `src/site.js` (`nav`) |
| Partner logos (header/footer/home) | `src/site.js` (`partners`) |
| Important dates (home, /important-dates, call pages, registration) | `src/data/dates.js` |
| Home page "News & Updates" | `src/data/news.js` |
| "Past Editions" menu | `src/data/pastEditions.js` |
| Places to visit (with photo credits) | `src/data/places.js` |
| Program schedule (/program; hidden until `SCHEDULE_PUBLISHED = true` in `Program.jsx`) | `src/data/program.js` |
| Committee (photos in `public/assets/img/committee/<slug>.jpg`) | `src/data/committee.js` |
| Other page content | `src/pages/*.jsx` |
| Colours, type, spacing, components | `src/styles/global.css` (tokens at the top) |
| Images / PDFs | `public/` (served from `/`) |

## Design system

Modelled on plain academic conference sites (e.g. ICVGIP 2023), not on a "startup" template:

- **Palette**: a single-hue ramp from the IUPRAI logo colour `#7F3000` (`--rust-50` … `--rust-900`;
  300–600 are the logo's own tints) plus warm neutrals. Rules are documented at the top of `global.css`.
- **Type**: the reader's system font (no web fonts); normal-weight headings with a rule underneath.
- **Layout**: 1100px container; home = photo banner + title strip, then main column + sidebar
  (host, IUPRAI, proceedings logos, quick links).
- **Components** (`src/components/ui.jsx`): `Page`, `Section`, `Button`, `ExtLink`, `Callout`,
  `DataTable`, `PeopleGroup`/`Person`, `Feature` (bordered speaker box), `Tabs`, `LogoStrip`.
  `WithToc` is kept for compatibility but no longer renders a side index.
- **Homepage banner**: `public/assets/img/banner-iiserb.jpg` — IISER Bhopal entrance gate by Suyash.dwivedi,
  CC BY-SA 4.0 via Wikimedia Commons (credit shown under the banner; keep it if the image stays).
- **Accessibility**: skip link, keyboard-operable menus (Esc closes) and tabs (arrow keys), visible focus,
  AA contrast. **Performance**: route-level code splitting, lazy-loaded images.

## URLs

All 2026 URLs are kept. New: `/calls` (hub for all calls) and `/important-dates`.
`/day1`, `/day2`, `/day3` redirect to `/program?day=N`.
