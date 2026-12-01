import React from 'react';
import { Page, Section } from '../components/ui';
import ImportantDates from '../components/ImportantDates';
import OpenReviewNote from '../components/OpenReviewNote';

const kinds = [
  'A clear, accessible explanation of an important idea, method or line of work',
  'A tutorial-style walkthrough with figures, examples or code',
  'A reproduction or re-examination of published results, including what did not work',
  'A survey or perspective on where a topic is heading',
  'Lessons from building datasets, benchmarks or deployed systems, especially in the Indian context',
];

const expect = [
  'Written for a broad technical audience: a student new to the area should be able to follow it',
  'Technically correct, with claims supported by references, experiments or code',
  'Original writing by the authors; prior work must be credited',
  'Within the scope of NCVPRIPG: computer vision, pattern recognition, image processing, graphics and their applications',
];

export default function CallForBlogPosts() {
  return (
    <Page
      title="Call for Blog Posts"
      lede="NCVPRIPG 2027 invites blog posts: well-written, accessible articles that explain, examine or reflect on research in computer vision, pattern recognition, image processing and graphics."
    >
      <Section>
        <div className="prose">
          <h2 id="about">Why Blog Posts?</h2>
          <p>
            Much of what researchers learn never appears in papers: intuition behind a method, practical details,
            failed attempts, and how ideas connect. Blog posts are a good way to share this knowledge with students and
            the wider community. This call gives such writing a place at the conference.
          </p>

          <h2 id="kinds">What You Can Submit</h2>
          <ul>
            {kinds.map((w) => <li key={w}>{w}</li>)}
          </ul>

          <h2 id="expect">What We Look For</h2>
          <ul>
            {expect.map((w) => <li key={w}>{w}</li>)}
          </ul>

          <h2 id="submit">How to Submit</h2>
          <p>
            Blog posts are due by <strong>March 15, 2027</strong>. Results will be announced on{' '}
            <strong>March 31, 2027</strong>. Format and length guidelines will be posted with the submission link.
          </p>
          <OpenReviewNote what="Blog post submissions" />

          <h2 id="dates">Important Dates</h2>
          <ImportantDates only={['Blog Posts']} showHeadings={false} />
        </div>
      </Section>
    </Page>
  );
}
