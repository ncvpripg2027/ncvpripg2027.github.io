import React from 'react';
import { Page, Section, DataTable, Callout, ExtLink } from '../components/ui';
import { site } from '../site';

// On-campus facts: IISER Bhopal Visitors' Hostel website
// (https://vh.iiserb.ac.in/, /facilities and /guidelines pages).
// Hostel note: ACES 2026 accommodation page, IISER Bhopal
// (https://conf.iiserb.ac.in/ACES2026/accommodation.html).
// No NCVPRIPG 2027 booking procedure or rates have been announced yet.

const VH_URL = 'https://vh.iiserb.ac.in/';

const vhRooms = [
  { type: 'Single bed rooms', count: '16' },
  { type: 'Double bed rooms', count: '22' },
  { type: 'Suites', count: '14' },
  { type: 'Studio apartments', count: '10' },
  { type: 'Total', count: '62' },
];

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;

export default function Accommodation() {
  return (
    <Page
      title="Accommodation"
      lede={`Information on places to stay for ${site.short} ${site.year} at IISER Bhopal, ${site.dates}.`}
    >
      <Section id="status" variant="tight">
        <Callout title="Booking details will be announced">
          <p>
            Accommodation arrangements for {site.short} {site.year}, including any on-campus rooms, the booking
            procedure and rates, have not been announced yet. They will be posted on this page. In the meantime,
            please send accommodation questions to {mail}.
          </p>
        </Callout>
      </Section>

      <Section id="on-campus" title="On-campus accommodation">
        <div className="prose">
          <h3>Visitors' Hostel</h3>
          <p>
            IISER Bhopal's Visitors' Hostel is a short walk from the institute's main gate. It is a three-storey
            building set among lawns and walkways, and it provides boarding and lodging for guests of the institute.
            It has two air-conditioned dining halls. A separate building, the Community Centre, has eight furnished
            rooms that are currently used as an extension of the guest house.
          </p>
          <p>
            Rooms at the Visitors' Hostel are intended mainly for academic and research activities and are allotted
            subject to availability. Whether rooms can be set aside for {site.short} {site.year} participants will be
            confirmed when accommodation details are announced.
          </p>
        </div>
        <div className="stack" style={{ marginTop: 'var(--s-5)' }}>
          <DataTable
            caption="Visitors' Hostel rooms"
            columns={[
              { key: 'type', label: 'Room type' },
              { key: 'count', label: 'Number of rooms', className: 'num' },
            ]}
            rows={vhRooms}
          />
          <p className="small">
            More about the facility: <ExtLink href={VH_URL}>IISER Bhopal Visitors' Hostel</ExtLink>
          </p>
        </div>

        <div className="prose" style={{ marginTop: 'var(--s-6)' }}>
          <h3>Student hostels</h3>
          <p>
            IISER Bhopal has student hostels on campus. Whether hostel rooms will be offered to student participants
            of {site.short} {site.year} will be announced on this page.
          </p>
        </div>
      </Section>

      <Section id="hotels" title="Hotels in Bhopal">
        <div className="prose">
          <p>
            A list of hotels convenient for the campus will be added to this page. Questions about accommodation can
            be sent to {mail}.
          </p>
        </div>
      </Section>
    </Page>
  );
}
