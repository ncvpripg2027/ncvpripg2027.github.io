// Single route table: URL path, page module, and SEO text for each page.
// Used by the browser app (App.jsx), the build-time pre-renderer
// (scripts/prerender.mjs) and the sitemap.
//
// SEO guidelines: title ≤ ~60 characters, description ~120–160 characters,
// each one unique and describing what is actually on the page.

export const routes = [
  {
    path: '/',
    load: () => import('./pages/Home'),
    title: 'NCVPRIPG 2027 | National Conference on Computer Vision, IISER Bhopal',
    description:
      'NCVPRIPG 2027, the 12th National Conference on Computer Vision, Pattern Recognition, Image Processing and Graphics, IISER Bhopal, 30 June – 2 July 2027.',
    priority: 1.0,
  },
  {
    path: '/call-for-papers',
    load: () => import('./pages/CallForPapers'),
    title: 'Call for Papers – NCVPRIPG 2027',
    description:
      'Submit to the Main Track or the AI for Science Track of NCVPRIPG 2027, IISER Bhopal: computer vision, pattern recognition, image processing, graphics. Deadline March 15, 2027.',
    priority: 0.9,
  },
  {
    path: '/important-dates',
    load: () => import('./pages/ImportantDatesPage'),
    title: 'Important Dates – NCVPRIPG 2027',
    description:
      'Deadlines for papers, challenges, tutorials, demos, the Early Career Research Forum, blog posts and registration for NCVPRIPG 2027, IISER Bhopal.',
    priority: 0.9,
  },
  {
    path: '/registration',
    load: () => import('./pages/Registration'),
    title: 'Registration – NCVPRIPG 2027',
    description:
      'Registration for NCVPRIPG 2027 at IISER Bhopal: policies, early-bird (June 1, 2027) and late (June 15, 2027) registration dates, and fees.',
    priority: 0.8,
  },
  {
    path: '/committee',
    load: () => import('./pages/Committee'),
    title: 'Organising Committee – NCVPRIPG 2027',
    description:
      'Patrons, general chairs, program chairs and organising committee of NCVPRIPG 2027, the national computer vision conference at IISER Bhopal.',
    priority: 0.8,
  },
  {
    path: '/author-guidelines',
    load: () => import('./pages/AuthorGuidelines'),
    title: 'Author Guidelines – NCVPRIPG 2027',
    description:
      'Manuscript length, format, templates and submission instructions for authors submitting papers to NCVPRIPG 2027 at IISER Bhopal.',
    priority: 0.8,
  },
  {
    path: '/calls',
    load: () => import('./pages/Calls'),
    title: 'Calls for Participation – NCVPRIPG 2027',
    description:
      'All calls for NCVPRIPG 2027: papers (Main and AI for Science tracks), challenges, tutorials, demos, Early Career Research Forum, blog posts and sponsorship.',
    priority: 0.7,
  },
  {
    path: '/call-for-challenges',
    load: () => import('./pages/CallForChallenges'),
    title: 'Call for Challenges – NCVPRIPG 2027',
    description:
      'Propose a research challenge for NCVPRIPG 2027: requirements, guidelines and timeline. Proposals due January 15, 2027, through OpenReview.',
    priority: 0.6,
  },
  {
    path: '/call-for-tutorials',
    load: () => import('./pages/CallForTutorials'),
    title: 'Call for Tutorials – NCVPRIPG 2027',
    description:
      'Propose a 3-hour tutorial on computer vision, pattern recognition, image processing or graphics at NCVPRIPG 2027. Proposals due January 15, 2027.',
    priority: 0.6,
  },
  {
    path: '/call-for-demos',
    load: () => import('./pages/CallForDemos'),
    title: 'Call for Demos – NCVPRIPG 2027',
    description:
      'Show a working system, tool or prototype at NCVPRIPG 2027, IISER Bhopal. Demo proposals are due January 15, 2027, submitted through OpenReview.',
    priority: 0.6,
  },
  {
    path: '/early-career-research-forum',
    load: () => import('./pages/EarlyCareerForum'),
    title: 'Early Career Research Forum – NCVPRIPG 2027',
    description:
      'Postdocs, final-year PhD students and early-career faculty and scientists can present their research at NCVPRIPG 2027. Apply by March 15, 2027.',
    priority: 0.6,
  },
  {
    path: '/call-for-blog-posts',
    load: () => import('./pages/CallForBlogPosts'),
    title: 'Call for Blog Posts – NCVPRIPG 2027',
    description:
      'Submit an accessible blog post on computer vision, pattern recognition, image processing or graphics to NCVPRIPG 2027. Deadline March 15, 2027.',
    priority: 0.6,
  },
  {
    path: '/call-for-workshops',
    load: () => import('./pages/CallForWorkshops'),
    title: 'Call for Workshops – NCVPRIPG 2027',
    description:
      'Propose a workshop for NCVPRIPG 2027 on current topics in computer vision, pattern recognition and image processing.',
    priority: 0.5,
  },
  {
    path: '/call-for-sponsorship',
    load: () => import('./pages/CallForSponsorship'),
    title: 'Call for Sponsorship – NCVPRIPG 2027',
    description:
      'Sponsor NCVPRIPG 2027 at IISER Bhopal: sponsorship tiers, exhibit booths, sponsored talks and visibility with the Indian vision research community.',
    priority: 0.6,
  },
  {
    path: '/sponsors',
    load: () => import('./pages/Sponsors'),
    title: 'Sponsors – NCVPRIPG 2027',
    description:
      'Become a sponsor of NCVPRIPG 2027, the national conference on computer vision and pattern recognition at IISER Bhopal. Benefits and contact.',
    priority: 0.5,
  },
  {
    path: '/program',
    load: () => import('./pages/Program'),
    title: 'Program Schedule – NCVPRIPG 2027',
    description:
      'Conference program for NCVPRIPG 2027 at IISER Bhopal, 30 June – 2 July 2027. The detailed schedule will be published closer to the conference.',
    priority: 0.7,
  },
  {
    path: '/speakers',
    load: () => import('./pages/Speakers'),
    title: 'Keynote Speakers – NCVPRIPG 2027',
    description:
      'Keynote and invited speakers at NCVPRIPG 2027, the national conference on computer vision and pattern recognition at IISER Bhopal.',
    priority: 0.7,
  },
  {
    path: '/tutorials',
    load: () => import('./pages/Tutorials'),
    title: 'Tutorials – NCVPRIPG 2027',
    description: 'Tutorials at NCVPRIPG 2027, IISER Bhopal. Accepted tutorials will be announced on this page.',
    priority: 0.5,
  },
  {
    path: '/challenges',
    load: () => import('./pages/Challenges'),
    title: 'Challenges – NCVPRIPG 2027',
    description: 'Research challenges at NCVPRIPG 2027, IISER Bhopal. Accepted challenges will be posted on this page.',
    priority: 0.5,
  },
  {
    path: '/papers',
    load: () => import('./pages/Papers'),
    title: 'Accepted Papers – NCVPRIPG 2027',
    description:
      'Accepted papers and presentation sessions of NCVPRIPG 2027. The list will be published after review results on April 30, 2027.',
    priority: 0.5,
  },
  {
    path: '/workshops',
    load: () => import('./pages/Workshops'),
    title: 'Workshops – NCVPRIPG 2027',
    description: 'Workshops at NCVPRIPG 2027, the national conference on computer vision and pattern recognition at IISER Bhopal.',
    priority: 0.4,
  },
  {
    path: '/invited-talks',
    load: () => import('./pages/InvitedTalks'),
    title: 'Invited Talks – NCVPRIPG 2027',
    description: 'Invited talks by researchers and industry leaders at NCVPRIPG 2027, IISER Bhopal, 30 June – 2 July 2027.',
    priority: 0.4,
  },
  {
    path: '/industry',
    load: () => import('./pages/Industry'),
    title: 'Industry Sessions – NCVPRIPG 2027',
    description: 'Industry sessions and demos at NCVPRIPG 2027, the national computer vision conference at IISER Bhopal.',
    priority: 0.4,
  },
  {
    path: '/travel-info',
    load: () => import('./pages/TravelInfo'),
    title: 'How to Reach IISER Bhopal – NCVPRIPG 2027',
    description:
      'Travel to NCVPRIPG 2027 at IISER Bhopal: venue address, distances from Raja Bhoj Airport, Bhopal Junction and Rani Kamlapati station, and a map.',
    priority: 0.7,
  },
  {
    path: '/accommodation',
    load: () => import('./pages/Accommodation'),
    title: 'Accommodation – NCVPRIPG 2027, IISER Bhopal',
    description:
      'Places to stay for NCVPRIPG 2027: IISER Bhopal Visitors’ Hostel and campus accommodation. Booking details will be announced.',
    priority: 0.6,
  },
  {
    path: '/places-to-visit',
    load: () => import('./pages/PlacesToVisit'),
    title: 'Places to Visit near Bhopal – NCVPRIPG 2027',
    description:
      'Sightseeing around Bhopal for NCVPRIPG 2027 attendees: Sanchi Stupa, Bhimbetka, Upper Lake, Bhojpur and more, with distances from IISER Bhopal.',
    priority: 0.5,
  },
  {
    path: '/highlights',
    load: () => import('./pages/Highlights'),
    title: 'Highlights – NCVPRIPG 2027',
    description: 'Highlights of NCVPRIPG 2027 at IISER Bhopal: talks, workshops, challenges, tutorials and industry sessions.',
    priority: 0.4,
  },
];

// Not-found page (rendered to /404.html, served with a real 404 status).
export const notFound = {
  load: () => import('./pages/NotFound'),
  title: 'Page not found – NCVPRIPG 2027',
  description: 'The page you are looking for does not exist on the NCVPRIPG 2027 website.',
};

// Old URLs that permanently moved (also emitted as 301 redirects in .htaccess).
export const redirects = [
  { from: '/day1', to: '/program' },
  { from: '/day2', to: '/program' },
  { from: '/day3', to: '/program' },
  // The Call for Abstracts / Student Research Symposium is not part of the 2027 edition.
  { from: '/call-for-abstract', to: '/calls' },
  { from: '/accepted-abstracts', to: '/calls' },
  { from: '/srs', to: '/calls' },
];

export function routeFor(pathname) {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return routes.find((r) => r.path === clean);
}
