// Builds <head> metadata for a page: title, description, canonical URL,
// Open Graph / Twitter cards and JSON-LD structured data.
// Used at build time (scripts/prerender.mjs) and in the browser (Layout).
import { site } from './site';

const ORGANIZER = [
  { '@type': 'CollegeOrUniversity', name: site.host, url: site.hostUrl },
  {
    '@type': 'Organization',
    name: site.association,
    url: 'https://cvit.iiit.ac.in/iuprai/',
  },
];

const PLACE = {
  '@type': 'Place',
  name: `${site.host} (${site.hostShort})`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Bhopal Bypass Road, Bhauri',
    addressLocality: 'Bhopal',
    addressRegion: 'Madhya Pradesh',
    postalCode: '462066',
    addressCountry: 'IN',
  },
};

export const abs = (path) => site.url + (path === '/' ? '/' : path);

function eventLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: `${site.short} ${site.year}: ${site.edition} ${site.fullName}`,
    alternateName: `${site.short} ${site.year}`,
    description:
      `${site.short} brings together researchers and practitioners in computer vision, pattern recognition, ` +
      `image processing and graphics. The ${site.year} edition is hosted by ${site.host}.`,
    startDate: '2027-06-30',
    endDate: '2027-07-02',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: PLACE,
    image: [site.url + site.ogImage, site.url + '/assets/img/banner-iiserb.jpg'],
    organizer: ORGANIZER,
    url: site.url + '/',
    inLanguage: 'en',
  };
}

function websiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${site.short} ${site.year}`,
    alternateName: site.fullName,
    url: site.url + '/',
  };
}

function breadcrumbLd(route) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: `${site.short} ${site.year}`, item: site.url + '/' },
      { '@type': 'ListItem', position: 2, name: route.title.split(' – ')[0], item: abs(route.path) },
    ],
  };
}

// route: an entry from routes.js (or notFound). Returns a plain object.
export function headFor(route, { isNotFound = false } = {}) {
  const canonical = isNotFound ? null : abs(route.path);
  const jsonLd = isNotFound ? [] : route.path === '/' ? [eventLd(), websiteLd()] : [breadcrumbLd(route)];
  return {
    title: route.title,
    description: route.description,
    canonical,
    robots: isNotFound ? 'noindex' : 'index, follow, max-image-preview:large',
    image: site.url + site.ogImage,
    jsonLd,
  };
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Serialises head metadata to HTML (build time).
export function headHtml(h) {
  const tags = [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    `<meta name="robots" content="${h.robots}" />`,
    h.canonical && `<link rel="canonical" href="${h.canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(`${site.short} ${site.year}`)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    h.canonical && `<meta property="og:url" content="${h.canonical}" />`,
    `<meta property="og:image" content="${h.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="IISER Bhopal entrance gate, venue of NCVPRIPG 2027" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(h.title)}" />`,
    `<meta name="twitter:description" content="${esc(h.description)}" />`,
    `<meta name="twitter:image" content="${h.image}" />`,
    ...h.jsonLd.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`),
  ];
  return tags.filter(Boolean).join('\n    ');
}

// Updates the live document head after client-side navigation.
export function applyHead(h) {
  document.title = h.title;
  const set = (selector, attr, value, create) => {
    let el = document.head.querySelector(selector);
    if (!value) { el?.remove(); return; }
    if (!el) { el = create(); document.head.appendChild(el); }
    el.setAttribute(attr, value);
  };
  const meta = (key, isProp) => () => {
    const m = document.createElement('meta');
    m.setAttribute(isProp ? 'property' : 'name', key);
    return m;
  };
  set('meta[name="description"]', 'content', h.description, meta('description'));
  set('meta[name="robots"]', 'content', h.robots, meta('robots'));
  set('link[rel="canonical"]', 'href', h.canonical, () => { const l = document.createElement('link'); l.rel = 'canonical'; return l; });
  set('meta[property="og:title"]', 'content', h.title, meta('og:title', true));
  set('meta[property="og:description"]', 'content', h.description, meta('og:description', true));
  set('meta[property="og:url"]', 'content', h.canonical, meta('og:url', true));
  set('meta[name="twitter:title"]', 'content', h.title, meta('twitter:title'));
  set('meta[name="twitter:description"]', 'content', h.description, meta('twitter:description'));
}
