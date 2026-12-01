import React from 'react';
import { Page, Section, WithToc, Callout } from '../components/ui';
import ImportantDates from '../components/ImportantDates';
import OpenReviewNote from '../components/OpenReviewNote';
import { site } from '../site';

const proposalRequirements = [
  'Proposed title of the short course/tutorial',
  'Proposers\' names, affiliations, contact details, and brief biographies',
  'Tutorial description: List of topics, brief outline, and survey of literature (including 10 most important works)',
  'A description of how the proposed tutorial fits the scope of NCVPRIPG',
  'Details of external presenters (if any) with links to websites and Google Scholar profiles',
  'Any special requirements related to space or logistics',
];

const toc = [
  { id: 'requirements', label: 'Proposal requirements' },
  { id: 'submit', label: 'How to submit' },
  { id: 'dates', label: 'Important dates' },
  { id: 'contact', label: 'Contact' },
];

export default function CallForTutorials() {
  return (
    <Page
      title="Call for Tutorials"
      lede="We invite proposals for short courses/tutorials (duration: 3 hours) to be organized as part of the NCVPRIPG 2027 at IISER Bhopal."
    >
      <Section>
        <WithToc items={toc}>
          <div className="prose">
            <p>
              Proposals should focus on recent trends and tools in computer vision, pattern recognition, image
              processing, and graphics. We expect these tutorials to attract a diverse audience, from students to
              seasoned researchers.
            </p>

            <h2 id="requirements">Proposal Requirements</h2>
            <ul>
              {proposalRequirements.map((r) => <li key={r}>{r}</li>)}
            </ul>

            <h2 id="submit">How to Submit?</h2>
            <p>
              Tutorial proposals are due by <strong>January 15, 2027</strong>. Results will be announced on{' '}
              <strong>January 30, 2027</strong>. All proposals must be submitted through OpenReview.
            </p>
            <OpenReviewNote what="Tutorial proposals" />
            <Callout tone="alert">
              <p><strong>Note:</strong> Email submissions will not be considered.</p>
            </Callout>

            <h2 id="dates">Important Dates</h2>
            <ImportantDates only={['Tutorials']} showHeadings={false} />

            <h2 id="contact">Contact</h2>
            <p>
              For any queries, please contact us at:{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
        </WithToc>
      </Section>
    </Page>
  );
}
