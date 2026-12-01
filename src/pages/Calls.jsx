import React from 'react';
import { Link } from 'react-router-dom';
import { Page, Section } from '../components/ui';
import OpenReviewNote from '../components/OpenReviewNote';

const calls = [
  {
    to: '/call-for-papers',
    title: 'Call for Papers',
    text: 'Full-length original research papers in two tracks: the Main Track and the AI for Science Track.',
    deadline: 'March 15, 2027',
    results: 'April 30, 2027',
  },
  {
    to: '/call-for-challenges',
    title: 'Call for Challenges',
    text: 'Proposals for 3-hour challenge sessions addressing problems that will engage the research community.',
    deadline: 'January 15, 2027',
    results: 'January 30, 2027',
  },
  {
    to: '/call-for-tutorials',
    title: 'Call for Tutorials',
    text: 'Proposals for 3-hour tutorials on recent trends and tools in computer vision, pattern recognition, image processing, and graphics.',
    deadline: 'January 15, 2027',
    results: 'January 30, 2027',
  },
  {
    to: '/call-for-demos',
    title: 'Call for Demos',
    text: 'Live demonstrations of working systems, tools, hardware and products from research groups, industry and startups.',
    deadline: 'January 15, 2027',
    results: 'January 30, 2027',
  },
  {
    to: '/early-career-research-forum',
    title: 'Early Career Research Forum',
    text: 'A platform for postdocs, final-year PhD students and early-career faculty and scientists to present their research and connect with peers.',
    deadline: 'March 15, 2027',
    results: 'March 31, 2027',
  },
  {
    to: '/call-for-blog-posts',
    title: 'Call for Blog Posts',
    text: 'Accessible, well-written articles that explain, examine or reflect on research in vision, pattern recognition, image processing and graphics.',
    deadline: 'March 15, 2027',
    results: 'March 31, 2027',
  },
  {
    to: '/call-for-sponsorship',
    title: 'Call for Sponsorship',
    text: 'A unique platform to showcase products, recruit top talent, and forge industry-academia collaborations.',
  },
];

export default function Calls() {
  return (
    <Page
      title="Calls"
      lede="Calls for papers, challenges, tutorials, demos, the Early Career Research Forum, blog posts and sponsorship."
    >
      <Section>
        <h2 className="visually-hidden">All calls</h2>
        <div className="grid grid--3">
          {calls.map((c) => (
            <Link key={c.to} to={c.to} className="card">
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              {c.deadline && (
                <p className="card__meta">
                  Deadline: {c.deadline}
                  <br />
                  Results: {c.results}
                </p>
              )}
              <span className="card__footer link-arrow small">Read the call</span>
            </Link>
          ))}
        </div>
        <div style={{ marginTop: 'var(--s-6)' }}>
          <OpenReviewNote what="Submissions for all calls (papers, proposals, applications and blog posts)" />
        </div>
      </Section>
    </Page>
  );
}
