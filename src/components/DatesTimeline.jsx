import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deadlines, statusOf, daysUntil, parseDateRange } from '../lib/deadlines';

// Every date from data/dates.js in one chronological list, grouped by month
// and by day, with the conference as the last stop.
//
// The page is pre-rendered, so the first render must not depend on today's
// date: it is the plain timeline. Past / today / next marking is added after
// mount and changes only colours, markers and a label that sits in space
// already reserved for it, so nothing moves.

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Dates are formatted by hand (not toLocaleDateString) so the pre-rendered
// HTML and the browser always produce the same text.
const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dayMonth = (d) => `${d.getDate()} ${MONTHS[d.getMonth()]}`;
const sameDay = (a, b) => a.getTime() === b.getTime();

// '31 March – 5 April', '1 – 3 June', '30 June – 2 July 2027' (withYear).
function DateRange({ start, end, withYear }) {
  const year = withYear ? ` ${end.getFullYear()}` : '';
  if (sameDay(start, end)) return <time dateTime={iso(start)}>{dayMonth(start)}{year}</time>;
  const sameMonth = start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear();
  return (
    <>
      <time dateTime={iso(start)}>{sameMonth ? start.getDate() : dayMonth(start)}</time>
      {' – '}
      <time dateTime={iso(end)}>{dayMonth(end)}{year}</time>
    </>
  );
}

// An old date from `was`, in the timeline's own day-first format when it can
// be parsed; otherwise the text as written in data/dates.js.
function OldDate({ text, year }) {
  const range = parseDateRange(text);
  if (!range) return text;
  return <DateRange start={range.start} end={range.end} withYear={range.end.getFullYear() !== year} />;
}

const isConference = (item) => item.category === 'Conference';
const isMultiDay = (item) => !sameDay(item.start, item.end);

// [{ key, label, days: [{ key, date, conference, items }] }]
// A day lists entries that run over several days first (e.g. "Review"), and
// the conference always gets a day of its own.
const months = [];
deadlines.forEach((item) => {
  const monthKey = iso(item.start).slice(0, 7);
  let month = months[months.length - 1];
  if (!month || month.key !== monthKey) {
    month = { key: monthKey, label: `${MONTHS[item.start.getMonth()]} ${item.start.getFullYear()}`, days: [] };
    months.push(month);
  }
  const dayKey = `${iso(item.start)}${isConference(item) ? '-conference' : ''}`;
  let day = month.days.find((d) => d.key === dayKey);
  if (!day) {
    day = { key: dayKey, date: item.start, conference: isConference(item), items: [] };
    month.days.push(day);
  }
  day.items.push(item);
});
months.forEach((month) => month.days.forEach((day) => {
  day.items.sort((x, y) => isMultiDay(y) - isMultiDay(x));
}));

// The days a visitor can still be waiting for, in order.
const stops = months.flatMap((m) => m.days.map((d) => d.date)).sort((x, y) => x - y);

function inDays(n) {
  return n === 1 ? 'tomorrow' : `in ${n} days`;
}

// State of one day: which marker and label it gets.
// Returns {} before mount, so server and first client render are identical.
function describe(day, now, nextStop) {
  if (!now) return {};
  const current = day.items.filter((i) => statusOf(i, now) === 'current');
  if (current.length) {
    const today = daysUntil(day.date, now) === 0;
    // Entries still running after today, e.g. the review period or the conference.
    const running = current.filter((i) => daysUntil(i.end, now) > 0);
    const end = running.length ? new Date(Math.max(...running.map((i) => i.end.getTime()))) : null;
    const until = end ? `until ${dayMonth(end)}` : undefined;
    if (!today) return { state: 'current', label: 'Under way', when: until || 'ends today' };
    const startsToday = current.every(isMultiDay);
    return { state: 'current', label: startsToday ? 'Starts today' : 'Today', when: startsToday ? until : undefined, today };
  }
  if (day.items.every((i) => statusOf(i, now) === 'past')) return { state: 'past' };
  if (nextStop && sameDay(nextStop, day.date)) return { state: 'next', label: 'Next', when: inDays(daysUntil(day.date, now)) };
  return { state: 'upcoming' };
}

function Flag({ label, when }) {
  if (!label) return null;
  return (
    <p className="tl-flag">
      <span className="tl-flag__label">{label}</span>
      {when && <>{' '}<span className="tl-flag__when">{when}</span></>}
    </p>
  );
}

const Past = () => <span className="visually-hidden"> (past)</span>;

// Old dates struck through, the new one highlighted (as in ImportantDates.jsx).
function Revised({ item, withYear }) {
  return (
    <>
      <span className="visually-hidden">Revised. Earlier: </span>
      {item.was.map((w) => (
        <React.Fragment key={w}><del><OldDate text={w} year={withYear ? null : item.end.getFullYear()} /></del>{' '}</React.Fragment>
      ))}
      <span className="visually-hidden">Now: </span>
      <ins><DateRange start={item.start} end={item.end} withYear={withYear} /></ins>
    </>
  );
}

function Entry({ item, now, dayState }) {
  const state = now ? statusOf(item, now) : undefined;
  return (
    <li className="tl-entry" data-kind={item.actionable ? 'deadline' : 'notice'} data-state={state}>
      {item.to
        ? <Link className="tl-entry__call" to={item.to}>{item.category}</Link>
        : <span className="tl-entry__call">{item.category}</span>}
      {' '}
      <span className="tl-entry__event">
        {item.event}
        {item.was
          ? <>{' '}<span className="tl-entry__note"><Revised item={item} /></span></>
          : isMultiDay(item) && <>{' '}<span className="tl-entry__note"><DateRange start={item.start} end={item.end} /></span></>}
        {/* Inside a day that is still running, say which entries are over. */}
        {state === 'past' && dayState !== 'past' && <Past />}
      </span>
    </li>
  );
}

// The conference is the last stop: a box instead of a list of entries.
function ConferenceBox({ item }) {
  return (
    <div className="tl-conf">
      <h3 className="tl-conf__title">{item.event}</h3>
      <p className="tl-conf__date">
        {item.was ? <Revised item={item} withYear /> : <DateRange start={item.start} end={item.end} withYear />}
      </p>
    </div>
  );
}

function Day({ day, now, nextStop }) {
  const { state, label, when, today } = describe(day, now, nextStop);
  const kind = day.conference ? 'conference' : day.items.some((i) => i.actionable) ? 'deadline' : 'notice';
  return (
    <li className="tl-day" data-kind={kind} data-state={state} aria-current={today ? 'date' : undefined}>
      <div className="tl-day__head">
        <p className="tl-day__date">
          <time dateTime={iso(day.date)}>
            <span className="tl-day__wd">{WEEKDAYS[day.date.getDay()]}</span>{' '}
            <span className="tl-day__num">{day.date.getDate()}</span>{' '}
            <span className="tl-day__mon">{MONTHS[day.date.getMonth()]}</span>
          </time>
          {state === 'past' && <Past />}
        </p>
        <Flag label={label} when={when} />
      </div>
      {day.conference
        ? day.items.map((item) => <ConferenceBox key={item.id} item={item} />)
        : (
          <ul className="tl-entries">
            {day.items.map((item) => <Entry key={item.id} item={item} now={now} dayState={state} />)}
          </ul>
        )}
    </li>
  );
}

export default function DatesTimeline() {
  // null on the server and on the first client render; set after mount.
  const [now, setNow] = useState(null);
  useEffect(() => { setNow(new Date()); }, []);

  const nextStop = now ? stops.find((d) => daysUntil(d, now) > 0) : null;

  return (
    <ol className="timeline">
      {months.map((month) => (
        <li className="tl-month" key={month.key}>
          <h3 className="tl-month__label">{month.label}</h3>
          <ol className="tl-days">
            {month.days.map((day) => <Day key={day.key} day={day} now={now} nextStop={nextStop} />)}
          </ol>
        </li>
      ))}
    </ol>
  );
}
