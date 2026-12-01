import React from 'react';
import { Link } from 'react-router-dom';
import { Page, Section, Callout } from '../components/ui';

const highlights = [
  { title: '3 Days', desc: '30 June – 2 July 2027', link: null },
  { title: 'Plenary Talks', desc: 'From renowned experts', link: '/speakers' },
  { title: 'Workshops', desc: 'Hands-on learning', link: '/call-for-workshops' },
  { title: 'Challenges', desc: 'Research competitions', link: '/call-for-challenges' },
  { title: 'Tutorials', desc: 'State-of-the-art topics', link: '/call-for-tutorials' },
  { title: 'Industry Sessions', desc: 'Professional networking', link: '/industry' },
];

export default function Highlights() {
  return (
    <Page title="Conference Highlights">
      <Section>
        <div className="stack-lg">
          <Callout title="Welcome to NCVPRIPG 2027!">
            <p>
              This is India's premier national conference on Computer Vision, Pattern Recognition, Image Processing and
              Graphics.
            </p>
          </Callout>

          <h2 className="visually-hidden">Highlights</h2>
          <div className="grid grid--3">
            {highlights.map((item) =>
              item.link ? (
                <Link key={item.title} to={item.link} className="card">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </Link>
              ) : (
                <div key={item.title} className="card">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ),
            )}
          </div>

          <p className="muted">Photos and highlights from NCVPRIPG 2027 will be added here after the conference.</p>
        </div>
      </Section>
    </Page>
  );
}
