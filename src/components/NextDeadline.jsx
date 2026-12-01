import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../site';
import { deadlines, daysUntil, nextDeadline } from '../lib/deadlines';

/* global __BUILD_DAY__ */

// One line on the home page saying what is due next, worked out from
// data/dates.js (through lib/deadlines.js). Nothing here needs editing when a
// date changes.
//
// The page is pre-rendered at build time and then hydrated, so the first
// render must not depend on today's date. It uses the day the site was built
// (__BUILD_DAY__, set in vite.config.js) and shows no day count; once the page
// is running in the browser it switches to the visitor's own date and adds
// "in 45 days" / "tomorrow" / "today". The count has its own slot after the
// sentence, which is there (empty) from the start, so nothing moves when it
// appears.

function buildDay() {
  const m = typeof __BUILD_DAY__ === 'string' && __BUILD_DAY__.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
}

const pad = (n) => String(n).padStart(2, '0');
const isoDay = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function countText(days) {
  if (days > 1) return `in ${days} days`;
  if (days === 1) return 'tomorrow';
  return days === 0 ? 'today' : '';
}

// 'Challenges' + 'Challenge Proposal Deadline'  → { name: 'Challenge', kind: 'proposal' }
// 'Papers' + 'Submission Deadline'              → { name: 'Paper', kind: 'submission' }
// 'Registration' + 'Early Bird Registration'    → { name: 'Early Bird', kind: 'registration' }
// The category is added only when the event does not already mention it.
function describe(item) {
  let text = item.event.replace(/\s*deadline\s*$/i, '').trim();
  const category = item.category.replace(/s$/, '');
  if (!text.toLowerCase().includes(category.toLowerCase())) text = `${category} ${text}`;
  const cut = text.lastIndexOf(' ');
  return cut < 0
    ? { name: '', kind: text.toLowerCase() }
    : { name: text.slice(0, cut), kind: text.slice(cut + 1).toLowerCase() };
}

// a / a and b / a, b and c
function sentenceList(nodes) {
  return nodes.map((node, i) => (
    <React.Fragment key={i}>
      {i > 0 && (i === nodes.length - 1 ? ' and ' : ', ')}
      {node}
    </React.Fragment>
  ));
}

function DeadlineItems({ items }) {
  const parts = items.map(describe);
  const itemLink = (item, label, fullLabel) => (item.to
    ? <Link to={item.to} aria-label={fullLabel}>{label}</Link>
    : label);
  // "Challenge, Tutorial and Demo proposals" rather than "proposal" three times.
  const shared = parts.length > 1 && parts.every((p) => p.name && p.kind === parts[0].kind);
  if (shared) {
    const kind = `${parts[0].kind}s`;
    return <>{sentenceList(items.map((item, i) => itemLink(item, parts[i].name, `${parts[i].name} ${kind}`)))} {kind}</>;
  }
  return sentenceList(items.map((item, i) => itemLink(item, `${parts[i].name} ${parts[i].kind}`.trim())));
}

const conference = deadlines.find((d) => d.category === 'Conference');

export default function NextDeadline() {
  // First render (server and browser alike): the build day, no day count.
  const [view, setView] = useState(() => ({ now: buildDay(), live: false }));
  useEffect(() => {
    // Also when a tab left open is looked at again on a later day.
    const refresh = () => setView((v) => (
      v.live && daysUntil(v.now) === 0 ? v : { now: new Date(), live: true }
    ));
    refresh();
    document.addEventListener('visibilitychange', refresh);
    return () => document.removeEventListener('visibilitychange', refresh);
  }, []);

  const { now, live } = view;
  if (!now) return null;

  const next = nextDeadline(now);
  let sentence;
  let days;
  if (next) {
    days = next.days;
    sentence = (
      <>
        <span className="next-deadline__lead">Next deadline:</span>{' '}
        <time className="next-deadline__date" dateTime={isoDay(next.date)}>{next.items[0].dateText}</time>, for <DeadlineItems items={next.items} />
      </>
    );
  } else if (conference && daysUntil(conference.end, now) >= 0) {
    // Every deadline has passed; the conference itself is still to come or running.
    days = daysUntil(conference.start, now);
    sentence = (
      <>
        <span className="next-deadline__lead">All listed deadlines have passed.</span>{' '}
        {site.short} {site.year} takes place at {site.hostShort},{' '}
        <span className="next-deadline__date">{conference.dateText}</span>
      </>
    );
  } else {
    return null;
  }

  const count = live ? countText(days) : '';
  return (
    <p className="next-deadline">
      <span className="next-deadline__text">{sentence}</span>{' '}
      <span className="next-deadline__end">
        <span className="next-deadline__count">{count && <span>{count}</span>}</span>{' '}
        <Link className="next-deadline__all" to="/important-dates">All dates</Link>
      </span>
    </p>
  );
}
