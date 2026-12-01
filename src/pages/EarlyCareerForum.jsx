import React from 'react';
import { Page, Section } from '../components/ui';
import ImportantDates from '../components/ImportantDates';
import OpenReviewNote from '../components/OpenReviewNote';

const who = [
  'Postdoctoral researchers',
  'Final-year PhD students',
  'Early-career faculty members',
  'Early-career scientists in industry and research labs',
];

const why = [
  'Present your research to an audience of researchers, faculty and industry professionals',
  'Meet peers and senior researchers working in vision, pattern recognition, image processing and graphics',
  'Explore academic and industry opportunities and collaborations in India',
];

const apply = [
  'Title and abstract of the proposed talk',
  'Details of up to three of your best research publications (at least one)',
  'Any relevant awards or recognitions',
];

export default function EarlyCareerForum() {
  return (
    <Page
      title="Call for Early Career Research Forum"
      lede="Are you an early-career researcher working in computer vision, pattern recognition, image processing, graphics or their applications? The Early Career Research Forum at NCVPRIPG 2027, IISER Bhopal, is a platform to present your research, share your experience, and connect with peers and mentors."
    >
      <Section>
        <div className="prose">
          <h2 id="about">About the Forum</h2>
          <p>
            The forum gives researchers at the start of their independent careers a stage at the conference. Selected
            participants give a short talk on their research to an audience of researchers, academic leaders and
            industry professionals, followed by questions.
          </p>

          <h2 id="who">Who Should Apply?</h2>
          <ul>
            {who.map((w) => <li key={w}>{w}</li>)}
          </ul>

          <h2 id="why">Why Participate?</h2>
          <ul>
            {why.map((w) => <li key={w}>{w}</li>)}
          </ul>

          <h2 id="apply">How to Apply</h2>
          <p>Applications should include:</p>
          <ul>
            {apply.map((w) => <li key={w}>{w}</li>)}
          </ul>
          <p>
            Applications are due by <strong>March 15, 2027</strong>. Results will be announced on{' '}
            <strong>March 31, 2027</strong>. Selected participants will be informed by email and need to register for
            NCVPRIPG 2027.
          </p>
          <OpenReviewNote what="Applications to the Early Career Research Forum" />

          <h2 id="dates">Important Dates</h2>
          <ImportantDates only={['Early Career Research Forum']} showHeadings={false} />
        </div>
      </Section>
    </Page>
  );
}
