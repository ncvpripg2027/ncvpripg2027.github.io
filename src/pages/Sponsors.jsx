import React from 'react';
import { Link } from 'react-router-dom';
import { Page, Section, Button } from '../components/ui';
import { site } from '../site';

const benefits = [
  'Visibility for your organisation on the NCVPRIPG 2027 website and at the venue.',
  'An exhibit booth or demo table to showcase products and research tools.',
  'A sponsored session talk to present your work to the research community.',
  'Free delegate registrations, with access to all conference sessions, keynote talks and networking events.',
  'Direct contact with students and researchers in computer vision, pattern recognition, image processing and graphics — a good place to recruit talent.',
  'A chance to build industry–academia collaborations with groups from across India.',
];

export default function Sponsors() {
  return (
    <Page title="Sponsors">
      <Section>
        <div className="prose">
          <p className="lede">
            Sponsors for NCVPRIPG 2027 will be listed here. We welcome organisations that would like to support the
            conference.
          </p>

          <h2>Become a sponsor</h2>
          <p>
            NCVPRIPG brings together academic researchers, students and industry experts working in computer vision,
            pattern recognition, image processing and graphics. The 2027 edition will be held at {site.host} from{' '}
            {site.dates}, in association with {site.association}.
          </p>

          <h2>Benefits of sponsoring</h2>
          <ul>
            {benefits.map((b) => <li key={b}>{b}</li>)}
          </ul>
          <p>
            Sponsorship tiers and what each tier includes are described in the{' '}
            <Link to="/call-for-sponsorship">Call for Sponsorship</Link>.
          </p>

          <h2>Contact us</h2>
          <p>To sponsor NCVPRIPG 2027, please write to us with your organisation&rsquo;s contact details.</p>
          <div className="btn-row">
            <Button href={`mailto:${site.email}?subject=Sponsorship%20for%20NCVPRIPG%202027`}>{site.email}</Button>
          </div>
        </div>
      </Section>
    </Page>
  );
}
