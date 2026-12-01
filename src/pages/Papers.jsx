import React from 'react';
import { Link } from 'react-router-dom';
import { Page, Section, ToBeAnnounced } from '../components/ui';

export default function Papers() {
  return (
    <Page title="Paper Presentations">
      <Section>
        <ToBeAnnounced>
          The list of accepted papers (Main Track and AI for Science Track) and presentation sessions will be published after the review results on
          April 30, 2027. See the <Link to="/call-for-papers">Call for Papers</Link> for submission details.
        </ToBeAnnounced>
      </Section>
    </Page>
  );
}
