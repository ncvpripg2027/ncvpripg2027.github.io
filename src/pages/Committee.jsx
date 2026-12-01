import React from 'react';
import { Page, Section, PeopleGroup } from '../components/ui';
import { committee } from '../data/committee';

export default function Committee() {
  return (
    <Page title="Committee Members">
      <Section>
        {committee.map((g) => (
          <PeopleGroup key={g.title} title={g.title}
            people={g.members.map(({ name, position, image, website, pending }) => ({
              name, affiliation: position, image, website, pending,
            }))} />
        ))}
      </Section>
    </Page>
  );
}
