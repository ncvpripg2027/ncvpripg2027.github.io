import { dateCategories } from '../data/dates';

// Everything here is derived from data/dates.js, so the next-deadline line,
// the timeline and the calendar file all follow that one file.
//
// Dates are plain calendar days with no time zone: a deadline counts as
// "upcoming" for the whole of its day in the visitor's local time.

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

function parsePart(part) {
  const month = MONTHS.findIndex((m) => new RegExp(`\\b${m}\\b`, 'i').test(part));
  const day = part.replace(/\b\d{4}\b/g, '').match(/\b\d{1,2}\b/);
  return { month, day: day ? Number(day[0]) : null };
}

// Understands the formats used in data/dates.js: 'March 15, 2027',
// 'March 31 – April 5, 2027', 'June 1 – 3, 2027' and '30 June – 2 July 2027'.
// Returns { start, end } as local-midnight Dates (end = start for one day),
// or null if the text is not a date (e.g. 'To be announced').
export function parseDateRange(text) {
  const year = String(text).match(/\b(\d{4})\b(?!.*\b\d{4}\b)/);
  if (!year) return null;
  const parts = String(text).split(/\s*[–—-]\s*/).map(parsePart);
  const first = parts[0];
  const last = parts[parts.length - 1];
  if (first.month < 0) first.month = last.month;
  if (last.month < 0) last.month = first.month;
  if (first.month < 0 || first.day === null || last.day === null) return null;
  const y = Number(year[1]);
  return { start: new Date(y, first.month, first.day), end: new Date(y, last.month, last.day) };
}

// The page that explains each group of dates.
const PAGE_FOR = {
  Papers: '/call-for-papers',
  Registration: '/registration',
  Challenges: '/call-for-challenges',
  Tutorials: '/call-for-tutorials',
  Demos: '/call-for-demos',
  'Early Career Research Forum': '/early-career-research-forum',
  'Blog Posts': '/call-for-blog-posts',
};

// Dates on which a visitor has to do something by that day (as opposed to
// "Results" or "Review", which are only announcements).
const ACTIONABLE = /deadline|registration|camera ready/i;

// Every dated entry, in date order:
// { id, category, event, title, dateText, was, start, end, to, actionable }
export const deadlines = dateCategories
  .flatMap((cat) => cat.dates.map((d) => {
    const range = parseDateRange(d.date);
    if (!range) return null;
    const isConference = cat.category === 'Conference';
    return {
      id: `${cat.category}-${d.event}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      category: cat.category,
      event: d.event,
      title: isConference ? d.event : `${cat.category}: ${d.event}`,
      dateText: d.date,
      was: d.was || null,
      ...range,
      to: PAGE_FOR[cat.category] || null,
      actionable: !isConference && ACTIONABLE.test(d.event),
    };
  }))
  .filter(Boolean)
  .sort((a, b) => a.start - b.start || a.end - b.end);

export const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

// Whole calendar days from `now` to `date` (0 = today, negative = past).
export function daysUntil(date, now = new Date()) {
  return Math.round((startOfDay(date) - startOfDay(now)) / 86400000);
}

// 'past' | 'current' (today, or inside a multi-day range) | 'upcoming'
export function statusOf(item, now = new Date()) {
  if (daysUntil(item.end, now) < 0) return 'past';
  return daysUntil(item.start, now) <= 0 ? 'current' : 'upcoming';
}

// The nearest day (today or later) that has something to act on, with all the
// entries due that day: { date, days, items } or null when none are left.
export function nextDeadline(now = new Date()) {
  const first = deadlines.find((d) => d.actionable && daysUntil(d.start, now) >= 0);
  if (!first) return null;
  return {
    date: first.start,
    days: daysUntil(first.start, now),
    items: deadlines.filter((d) => d.actionable && d.start.getTime() === first.start.getTime()),
  };
}
