import React from 'react';
import { Page, Section } from '../components/ui';
import ImportantDates from '../components/ImportantDates';
import OpenReviewNote from '../components/OpenReviewNote';

const welcome = [
  'Working systems and prototypes built on research in computer vision, pattern recognition, image processing or graphics',
  'Interactive applications, tools, libraries and open-source software',
  'Hardware, sensors, cameras, robots and embedded or edge deployments',
  'Products and technology demonstrations from industry and startups',
  'Datasets, annotation tools and benchmarks that the audience can try out',
];

const proposal = [
  'Title of the demo',
  'Names, affiliations and contact details of the presenters',
  'A short description of the demo (what it does and what is new about it)',
  'What visitors will see or be able to try at the venue',
  'Requirements at the venue: space, power, network, displays or any special equipment',
  'Optional: a link to a short video, project page or code repository',
];

export default function CallForDemos() {
  return (
    <Page
      title="Call for Demos"
      lede="We invite proposals for live demonstrations at NCVPRIPG 2027, IISER Bhopal (30 June – 2 July 2027). The demo session is a place to show working systems to the community and to get direct feedback from researchers, students and industry."
    >
      <Section>
        <div className="prose">
          <h2 id="about">About the Demo Session</h2>
          <p>
            Demos let attendees see research in action rather than only on slides. Research groups, students,
            companies and startups are all welcome to apply. A demo does not need to be tied to a paper submitted to
            the conference.
          </p>

          <h2 id="scope">What We Welcome</h2>
          <ul>
            {welcome.map((w) => <li key={w}>{w}</li>)}
          </ul>

          <h2 id="proposal">What to Include in a Proposal</h2>
          <ul>
            {proposal.map((w) => <li key={w}>{w}</li>)}
          </ul>

          <h2 id="submit">How to Submit</h2>
          <p>
            Demo proposals are due by <strong>January 15, 2027</strong>. Results will be announced on{' '}
            <strong>January 30, 2027</strong>.
          </p>
          <OpenReviewNote what="Demo proposals" />

          <h2 id="dates">Important Dates</h2>
          <ImportantDates only={['Demos']} showHeadings={false} />
        </div>
      </Section>
    </Page>
  );
}
