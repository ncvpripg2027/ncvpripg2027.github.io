import React from 'react';
import { Page, Section } from '../components/ui';
import ImportantDates from '../components/ImportantDates';
import DatesTimeline from '../components/DatesTimeline';
import AddToCalendar from '../components/AddToCalendar';

export default function ImportantDatesPage() {
  return (
    <Page
      title="Important Dates"
      lede="All dates in one timeline, followed by the same dates for each call. Revised dates are highlighted; earlier dates are shown struck through."
    >
      <Section
        id="timeline"
        title="Timeline"
        intro="Entries in bold with a filled marker are deadlines; the others are announcements. Each entry links to the page of its call."
      >
        <AddToCalendar />
        <DatesTimeline />
      </Section>
      <Section id="by-call" title="By call">
        <ImportantDates headingLevel={3} />
      </Section>
    </Page>
  );
}
