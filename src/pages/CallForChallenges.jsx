import React from 'react';
import { Page, Section, WithToc, Callout } from '../components/ui';
import ImportantDates from '../components/ImportantDates';
import OpenReviewNote from '../components/OpenReviewNote';
import { site } from '../site';

const proposalRequirements = [
  'A suitable and attractive challenge title',
  'A brief introduction of the challenge (max 500 words)',
  'The impact and significance of the challenge in the research/industrial community',
  'Major rules for participation and evaluation criteria',
  'The organizing team (name, affiliation, email for each member)',
  'Important dates (submission deadline, data availability, etc.)',
  'Awards proposed, if any',
  'Any hands-on/live competition to be held during the event',
];

const guidelines = [
  'Organizers cannot participate as competitors in their own challenge.',
  'Organizers must provide datasets: Training set (with GT) and Testing set (hidden GT).',
  'Organizers are responsible for evaluating results and maintaining leaderboards.',
  'Best teams may be invited for presentations, awards, or poster sessions at NCVPRIPG-2027.',
];

const toc = [
  { id: 'requirements', label: 'Proposal requirements' },
  { id: 'guidelines', label: 'Guidelines & rules' },
  { id: 'submission', label: 'Submission instructions' },
  { id: 'timeline', label: 'Timeline' },
];

export default function CallForChallenges() {
  return (
    <Page title="Call for Challenges">
      <Section>
        <WithToc items={toc}>
          <div className="prose">
            <Callout>
              <p>
                <strong>Note:</strong> Challenges should address a well-defined open problem relevant to NCVPRIPG-2027,
                provide high-quality data, and define a clear assessment procedure. We invite proposals for 3-hour
                challenge sessions addressing problems that will engage the research community.
              </p>
            </Callout>

            <h2 id="requirements">Proposal Requirements</h2>
            <ul>
              {proposalRequirements.map((r) => <li key={r}>{r}</li>)}
            </ul>

            <h2 id="guidelines">Guidelines &amp; Rules</h2>
            <ul>
              {guidelines.map((r) => <li key={r}>{r}</li>)}
            </ul>

            <h2 id="submission">Submission Instructions</h2>
            <p>
              Challenge proposals are due by <strong>January 15, 2027</strong>. Results will be announced on{' '}
              <strong>January 30, 2027</strong>.
            </p>
            <OpenReviewNote what="Challenge proposals" />

            <h2 id="timeline">Challenges Organization Timeline</h2>
            <ImportantDates only={['Challenges']} showHeadings={false} />
            <p className="small muted">* Organizers are encouraged to use open-source data licenses.</p>
          </div>
        </WithToc>
      </Section>
    </Page>
  );
}
