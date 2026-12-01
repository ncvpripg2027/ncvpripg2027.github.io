// ---------------------------------------------------------------------------
// Single source of truth for edition-level details.
// Update these values once 2027 details are confirmed.
// ---------------------------------------------------------------------------
import { asset } from './lib/base';

export const site = {
  // Public address of the site, no trailing slash. Used for canonical URLs,
  // the sitemap and social previews.
  // Override at build time with VITE_SITE_URL (e.g. https://user.github.io/repo).
  url: (import.meta.env.VITE_SITE_URL || 'https://ncvpripg2027.github.io').replace(/\/+$/, ''),
  ogImage: '/assets/img/og-image.jpg',
  short: 'NCVPRIPG',
  year: '2027',
  edition: '12th',
  fullName: 'National Conference on Computer Vision, Pattern Recognition, Image Processing and Graphics',
  host: 'Indian Institute of Science Education and Research Bhopal',
  hostShort: 'IISER Bhopal',
  hostUrl: 'https://www.iiserb.ac.in/',
  city: 'Bhopal, Madhya Pradesh',
  dates: '30 June – 2 July 2027',
  association: 'Indian Unit for Pattern Recognition and Artificial Intelligence (IUPRAI)',
  email: 'ncvpripg2027@iiserb.ac.in',
  hostLogo: asset('/assets/img/iiserb-logo.png'),
};

import { pastEditions } from './data/pastEditions';

export const partners = [
  { src: asset('/assets/img/iiserb-logo.png'), alt: 'IISER Bhopal' },
  { src: asset('/assets/img/logo.png'), alt: 'IUPRAI' },
  { src: asset('/assets/img/springer-trimmed.png'), alt: 'Springer' },
  { src: asset('/assets/img/ccis-logo.png'), alt: 'Communications in Computer and Information Science (CCIS)' },
];

// Pages linked directly in the header bar, right after Home.
export const topLinks = [
  { label: 'Important Dates', to: '/important-dates' },
];

// Primary navigation. Each group's `items` also drives the in-page section tabs.
export const nav = [
  {
    label: 'Program',
    items: [
      { label: 'Schedule', to: '/program' },
      { label: 'Speakers', to: '/speakers' },
      { label: 'Tutorials', to: '/tutorials' },
      { label: 'Challenges', to: '/challenges' },
      { label: 'Paper Presentations', to: '/papers' },
    ],
  },
  {
    label: 'Calls',
    items: [
      { label: 'All calls', to: '/calls' },
      { label: 'Call for Papers', to: '/call-for-papers' },
      { label: 'Call for Challenges', to: '/call-for-challenges' },
      { label: 'Call for Tutorials', to: '/call-for-tutorials' },
      { label: 'Call for Demos', to: '/call-for-demos' },
      { label: 'Early Career Research Forum', to: '/early-career-research-forum' },
      { label: 'Call for Blog Posts', to: '/call-for-blog-posts' },
      { label: 'Call for Sponsorship', to: '/call-for-sponsorship' },
    ],
  },
  {
    label: 'Authors',
    items: [
      { label: 'Important Dates', to: '/important-dates' },
      { label: 'Author Guidelines', to: '/author-guidelines' },
    ],
  },
  {
    label: 'Attend',
    items: [
      { label: 'Registration', to: '/registration' },
      { label: 'Travel', to: '/travel-info' },
      { label: 'Accommodation', to: '/accommodation' },
      { label: 'Places to Visit', to: '/places-to-visit', featured: true, tag: 'Explore' },
    ],
  },
  {
    label: 'About',
    items: [
      { label: 'Committee', to: '/committee' },
      { label: 'Sponsors', to: '/sponsors' },
      { label: 'Highlights', to: '/highlights' },
    ],
  },
  {
    label: 'Past Editions',
    // External links to earlier NCVPRIPG websites (see data/pastEditions.js).
    items: pastEditions
      .filter((e) => e.url)
      .map((e) => ({ label: `${e.year} · ${e.host}${e.archived ? ' (archived)' : ''}`, href: e.url })),
  },
];

// Pages that exist (and keep their URLs) but are not in the main menu.
export const extraGroups = {
  '/workshops': 'Program',
  '/invited-talks': 'Program',
  '/industry': 'Program',
  '/call-for-workshops': 'Calls',
};

export function groupFor(pathname) {
  // A page with its own header link highlights that link, not its menu group.
  if (topLinks.some((l) => l.to === pathname)) return undefined;
  const g = nav.find((grp) => grp.items.some((i) => i.to && i.to === pathname));
  if (g) return g;
  const label = extraGroups[pathname];
  return label ? nav.find((grp) => grp.label === label) : undefined;
}
