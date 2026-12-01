import React from 'react';
import { Page, Section } from '../components/ui';
import ImportantDates from '../components/ImportantDates';

export default function ImportantDatesPage() {
  return (
    <Page title="Important Dates" lede="Revised dates are highlighted; earlier dates are shown struck through.">
      <Section><ImportantDates headingLevel={2} /></Section>
    </Page>
  );
}
