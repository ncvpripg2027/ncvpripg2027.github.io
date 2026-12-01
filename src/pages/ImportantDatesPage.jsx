import React from 'react';
import { Page, Section } from '../components/ui';
import ImportantDates from '../components/ImportantDates';
import DatesTimeline from '../components/DatesTimeline';
import AddToCalendar from '../components/AddToCalendar';

export default function ImportantDatesPage() {
  return (
    <Page title="Important Dates">
      <Section id="timeline" title="Timeline">
        <AddToCalendar />
        <DatesTimeline />
      </Section>
      <Section id="by-call" title="By call">
        <ImportantDates headingLevel={3} />
      </Section>
    </Page>
  );
}
