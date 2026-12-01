import React from 'react';
import { Button } from './ui';
import { buildCalendar, CALENDAR_FILENAME } from '../lib/calendar';

// The calendar file is carried in the link itself (a data: URI), so the
// download needs no script and the markup is the same when pre-rendered and
// in the browser. Built once, from data only (see lib/calendar.js).
const href = `data:text/calendar;charset=utf-8,${encodeURIComponent(buildCalendar())}`;

// Download link for all the important dates as one .ics file.
export default function AddToCalendar() {
  return (
    <div className="add-to-calendar">
      <Button href={href} variant="secondary" download={CALENDAR_FILENAME} type="text/calendar">
        Add dates to your calendar (.ics)
      </Button>
      <p className="small muted">
        All the important dates as all-day events in one file, for Google Calendar, Outlook
        or Apple Calendar.
      </p>
    </div>
  );
}
