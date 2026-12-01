import React from 'react';
import { Page, Section, Callout, Button } from '../components/ui';

export default function InvitedTalks() {
  return (
    <Page title="Invited Talks">
      <Section narrow>
        <Callout title="Featured Talks">
          <p>
            Join us for insightful presentations by industry leaders and renowned researchers in the fields of Computer
            Vision, Image Processing, Pattern Recognition, and Computer Graphics.
          </p>
        </Callout>
        <div className="prose" style={{ marginTop: 'var(--s-7)' }}>
          <h2>Conference Schedule</h2>
          <p>
            Invited talks will be held during the main conference sessions on 30 June – 2 July 2027. Detailed schedule and
            speaker information will be available soon.
          </p>
          <h3>How to Access Talks:</h3>
          <ul>
            <li>Register for the conference</li>
            <li>Download the event app/program</li>
            <li>Check the schedule for session timings</li>
            <li>Join the sessions at specified venues</li>
          </ul>
        </div>
        <div className="btn-row" style={{ marginTop: 'var(--s-7)' }}>
          <Button to="/registration">Register Now to Attend</Button>
        </div>
      </Section>
    </Page>
  );
}
