import React from 'react';
import { Link } from 'react-router-dom';
import { Page, Section, ToBeAnnounced } from '../components/ui';

export default function Challenges() {
  return (
    <Page title="Challenges">
      <Section>
        <ToBeAnnounced>
          The challenges for NCVPRIPG 2027 will be posted here once they are finalised. To organise a challenge, see
          the <Link to="/call-for-challenges">Call for Challenges</Link>.
        </ToBeAnnounced>
      </Section>
    </Page>
  );
}
