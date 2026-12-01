import React from 'react';
import { Link } from 'react-router-dom';
import { Page, Section, Callout, ToBeAnnounced } from '../components/ui';
import ImportantDates from '../components/ImportantDates';
import { site } from '../site';

// Registration fees, payment links and the registration form for NCVPRIPG 2027
// are not yet available. Add them here when the registration chairs confirm them.

export default function Registration() {
  return (
    <Page title="Registration">
      <Section>
        <div className="prose">
          <p>
            Registration for NCVPRIPG 2027 conference is mandatory for all participants. For inclusion of an accepted
            paper in the conference proceedings, at least one author must register with the full registration fee on or
            before the early-bird registration deadline. One full registration is valid for one paper only. For
            presentation and publication of each additional accepted paper by the same registered author an additional
            50% of the full registration fee per paper will be charged.
          </p>
          <h2>Important Notes</h2>
          <ul>
            <li>At least one author must register per paper on or before the early-bird registration deadline.</li>
            <li>Registration includes access to all technical sessions, sessions on challenges and tutorials.</li>
            <li>
              Participation only in challenges, tutorials, or demos requires separate registration
              under the respective category.
            </li>
            <li>
              The conference will follow a no-show policy and paper not presented in the conference will not be
              included in the conference proceedings.
            </li>
          </ul>
        </div>
      </Section>

      <Section id="dates" title="Registration Dates">
        <ImportantDates only={['Registration']} showHeadings={false} />
      </Section>

      <Section id="fees" title="Registration Fees">
        <ToBeAnnounced>
          Registration fees (IUPRAI members, non-members, students, industry, and tutorial / challenge / demo
          participation) and the payment link for NCVPRIPG 2027 will be published here before the early-bird
          registration date, June 1, 2027.
        </ToBeAnnounced>
      </Section>

      <Section id="hostel" title="Accommodation">
        <Callout>
          <p>
            For on-campus and nearby accommodation at IISER Bhopal, see the{' '}
            <Link to="/accommodation">Accommodation</Link> page. Questions about registration:{' '}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </Callout>
      </Section>
    </Page>
  );
}
