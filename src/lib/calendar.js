import { site } from '../site';
import { deadlines } from './deadlines';

// Builds the "add to calendar" file (iCalendar, RFC 5545) from the same list
// that drives the Important Dates page (lib/deadlines.js <- data/dates.js).
//
// Every entry is an all-day event: DTSTART/DTEND are plain dates with no time
// and no time zone, so each one shows on the same calendar day everywhere.
// The output depends only on the data, never on the current time, so the
// pre-rendered page and the browser produce exactly the same text.

// Part of every event's UID. Keep it unchanged (even if the site moves to
// another address): a stable UID is what lets a calendar app update an event
// on re-import instead of adding a second copy.
const UID_DOMAIN = 'ncvpripg2027.github.io';

// RFC 5545 requires a DTSTAMP on every event and requires it in this UTC
// form. It is the stamp of the file, not the time of any event, and it is
// fixed so the output is reproducible.
const DTSTAMP = '20261201T000000Z';

const CONFERENCE = `${site.short} ${site.year}`;

const pad = (n) => String(n).padStart(2, '0');

// YYYYMMDD from the local calendar parts (toISOString() would convert to UTC
// and can move the date to the previous day).
const ymd = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;

// DTEND is exclusive: the day after the last day.
const dayAfter = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);

// TEXT values: escape backslash, semicolon, comma and line breaks.
const esc = (text) => String(text)
  .replace(/\\/g, '\\\\')
  .replace(/;/g, '\\;')
  .replace(/,/g, '\\,')
  .replace(/\r\n|\r|\n/g, '\\n');

const utf8Length = (ch) => {
  const cp = ch.codePointAt(0);
  if (cp < 0x80) return 1;
  if (cp < 0x800) return 2;
  return cp < 0x10000 ? 3 : 4;
};

// Lines longer than 75 octets continue on the next line after one space.
// Counted in UTF-8 bytes and split between characters, so a multi-byte
// character such as the en dash is never cut in half.
function fold(line) {
  const out = [];
  let current = '';
  let bytes = 0;
  for (const ch of line) {
    const n = utf8Length(ch);
    if (bytes + n > 75) {
      out.push(current);
      current = ' ';
      bytes = 1;
    }
    current += ch;
    bytes += n;
  }
  out.push(current);
  return out.join('\r\n');
}

function eventLines(item) {
  const isConference = item.category === 'Conference';
  const url = site.url + (item.to || '/');

  // The conference entry already carries the name; the others get it as a
  // prefix so they are recognisable in a personal calendar.
  const summary = isConference && item.event.startsWith(CONFERENCE)
    ? item.event
    : `${CONFERENCE}: ${isConference ? item.event : `${item.category} – ${item.event}`}`;

  const description = [
    isConference
      ? `${site.edition} ${site.fullName} (${item.dateText})`
      : `${item.title} (${item.dateText})`,
    isConference && `Hosted by ${site.host}`,
    item.was && item.was.length > 0 && `Revised date. Earlier: ${item.was.join('; ')}`,
    `${isConference ? 'Website' : 'Details'}: ${url}`,
    `Queries: ${site.email}`,
  ].filter(Boolean).join('\n');

  return [
    'BEGIN:VEVENT',
    `UID:${item.id}@${UID_DOMAIN}`,
    `DTSTAMP:${DTSTAMP}`,
    // One step for every revision recorded in data/dates.js (`was`), so a
    // re-imported file is seen as newer than the copy already in the calendar.
    `SEQUENCE:${item.was ? item.was.length : 0}`,
    `DTSTART;VALUE=DATE:${ymd(item.start)}`,
    `DTEND;VALUE=DATE:${ymd(dayAfter(item.end))}`,
    `SUMMARY:${esc(summary)}`,
    `DESCRIPTION:${esc(description)}`,
    isConference && `LOCATION:${esc(`${site.hostShort}, ${site.city}`)}`,
    `URL:${url}`,
    // Shown as "free": a deadline should not block the day in someone's calendar.
    'TRANSP:TRANSPARENT',
    'END:VEVENT',
  ].filter(Boolean);
}

// Returns the whole calendar as one string (CRLF line endings, folded lines).
export function buildCalendar(items = deadlines) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${CONFERENCE}//Important Dates//EN`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${esc(`${CONFERENCE} Important Dates`)}`,
    ...items.flatMap(eventLines),
    'END:VCALENDAR',
  ];
  return lines.map(fold).join('\r\n') + '\r\n';
}

export const CALENDAR_FILENAME = 'ncvpripg2027-dates.ics';
