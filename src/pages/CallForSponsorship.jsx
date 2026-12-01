import React from 'react';
import { Page, Section, Button, DataTable } from '../components/ui';
import { site } from '../site';

const tiers = [
  { tier: 'Bronze', amount: '< 50,000', delegates: '-', website: '✓', booth: 'On availability', talk: '-' },
  { tier: 'Silver', amount: '50,000 - 75,000', delegates: '1', website: '✓', booth: '✓', talk: '10 min' },
  { tier: 'Gold', amount: '75,000 - 1,00,000', delegates: '2', website: '✓', booth: '✓', talk: '15 min' },
  { tier: 'Diamond', amount: '1,00,000 - 1,50,000', delegates: '3', website: '✓', booth: '✓', talk: '20 min' },
  { tier: 'Platinum', amount: '1,50,000 - 2,00,000', delegates: '4', website: '✓', booth: '✓', talk: '25 min' },
  { tier: 'Premier', amount: '> 2,00,000', delegates: '5', website: '✓', booth: 'Preferred Location', talk: '35 min' },
];

const offerings = [
  { key: 'amount', label: 'INR (excluding GST)', strong: true },
  { key: 'delegates', label: 'Free Registrations (Delegates)' },
  { key: 'website', label: 'NCVPRIPG Website Visibility' },
  { key: 'booth', label: 'Exhibit Booth' },
  { key: 'talk', label: 'Sponsored Session Talk' },
];

// The matrix is transposed: one row per offering, one column per tier.
const columns = [
  { key: 'label', label: 'Offerings / Acknowledgements', render: (r) => (r.strong ? <strong>{r.label}</strong> : r.label) },
  ...tiers.map((t) => ({
    key: t.tier,
    label: t.tier,
    className: 'nowrap',
    render: (r) => (r.strong ? <strong>{t[r.key]}</strong> : t[r.key]),
  })),
];

const EMAIL = site.email;

export default function CallForSponsorship() {
  return (
    <Page
      title="Call for Sponsorship"
      lede="NCVPRIPG 2027 is India's premier national conference focused on Computer Vision, Pattern Recognition, Image Processing, and Graphics. Hosted at IISER Bhopal (30 June – 2 July 2027) in collaboration with IUPRAI, this event connects academic researchers, students, and industry experts."
      actions={<Button href={`mailto:${EMAIL}`}>{EMAIL}</Button>}
    >
      <Section>
        <div className="prose">
          <h2>Why Sponsor Us?</h2>
          <p>
            With 250-300+ expected participants, sponsoring NCVPRIPG gives you a unique platform to showcase products,
            recruit top talent, and forge industry-academia collaborations. You&rsquo;ll engage with experts through
            Plenary Talks, Industry sessions, and Workshops.
          </p>
          <h2>Networking Opportunities</h2>
          <p>
            Reserve demo tables, sponsor specific sessions, or deliver a talk. Sponsorship tiers are designed to provide
            maximum visibility through our website, onsite booths, and direct interaction with the research community.
          </p>
        </div>
      </Section>

      <Section id="tiers" title="Sponsorship Tiers & Benefits" variant="surface"
        intro="Tiers from the previous edition, shown for reference. Amounts for NCVPRIPG 2027 will be confirmed by the sponsorship chairs.">
        <DataTable columns={columns} rows={offerings} />
      </Section>

      <Section id="contact" title="Interested in Sponsoring?">
        <div className="prose">
          <p>
            Please send us an email with your organization&rsquo;s contact information. Our committee will review your
            proposal and get back to you within <strong>five working days</strong>.
          </p>
          <div className="btn-row">
            <Button href={`mailto:${EMAIL}`}>{EMAIL}</Button>
          </div>
          <p className="small muted">
            * Note: Free registration includes access to all conference sessions, keynote talks, and networking events.
          </p>
        </div>
      </Section>
    </Page>
  );
}
