import React from 'react';
import { Link } from 'react-router-dom';
import { Page, Section, ToBeAnnounced } from '../components/ui';

export default function Tutorials() {
  return (
    <Page title="Tutorials">
      <Section>
        <ToBeAnnounced>
          The tutorials for NCVPRIPG 2027 will be listed here once the proposals have been reviewed. To propose a
          tutorial, see the <Link to="/call-for-tutorials">Call for Tutorials</Link>.
        </ToBeAnnounced>
      </Section>
    </Page>
  );
}
