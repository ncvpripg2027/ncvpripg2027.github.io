import React from 'react';
import { Page, Section, DataTable, Callout, ExtLink } from '../components/ui';
import { site } from '../site';

// Distances and driving times: ACES 2026 "How to Reach" page, IISER Bhopal
// (https://conf.iiserb.ac.in/ACES2026/how-to-reach.html).
// Address: IISER Bhopal contact page (https://www.iiserb.ac.in/contact).

const CAMPUS = 'IISER Bhopal, Bhauri, Bhopal, Madhya Pradesh';
const directionsFrom = (origin) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}` +
  `&destination=${encodeURIComponent(CAMPUS)}&travelmode=driving`;
const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(CAMPUS)}&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CAMPUS)}`;

const arrivals = [
  {
    mode: 'Air',
    place: 'Raja Bhoj Airport, Bhopal',
    distance: 'approx. 11 km',
    time: '15–20 min',
    origin: 'Raja Bhoj Airport, Bhopal, Madhya Pradesh',
  },
  {
    mode: 'Rail',
    place: 'Bhopal Junction',
    distance: 'approx. 21 km',
    time: 'about 40 min',
    origin: 'Bhopal Junction Railway Station, Bhopal, Madhya Pradesh',
  },
  {
    mode: 'Rail',
    place: 'Rani Kamlapati Railway Station',
    distance: 'approx. 27 km',
    time: 'about 50 min',
    origin: 'Rani Kamlapati Railway Station, Bhopal, Madhya Pradesh',
  },
];

const columns = [
  { key: 'mode', label: 'Mode' },
  { key: 'place', label: 'Arrival point' },
  { key: 'distance', label: 'Distance to campus', className: 'nowrap' },
  { key: 'time', label: 'Time by road', className: 'nowrap' },
  {
    key: 'directions',
    label: 'Route',
    render: (r) => <ExtLink href={directionsFrom(r.origin)}>Directions</ExtLink>,
  },
];

export default function TravelInfo() {
  return (
    <Page
      title="Travel"
      lede={`${site.short} ${site.year} will be held at the Indian Institute of Science Education and Research (IISER) Bhopal, ${site.dates}. The campus is at Bhauri, on the Bhopal Bypass Road.`}
    >
      <Section id="venue" title="Venue address">
        <div className="prose">
          <p>
            Indian Institute of Science Education and Research Bhopal (IISER Bhopal)<br />
            Bhopal Bypass Road, Bhauri<br />
            Bhopal 462 066, Madhya Pradesh, India
          </p>
          <p>
            Institute website: <ExtLink href={site.hostUrl}>www.iiserb.ac.in</ExtLink>
          </p>
        </div>
      </Section>

      <Section
        id="getting-there"
        title="Getting to the campus"
        intro="The nearest airport and railway stations are listed below. Distances and times are by road to IISER Bhopal; they are approximate and depend on traffic and route."
      >
        <div className="stack-lg">
          <DataTable columns={columns} rows={arrivals} />

          <div className="prose">
            <h3>By air</h3>
            <p>
              The nearest airport is Raja Bhoj Airport, Bhopal, about 11 km from the campus. The drive takes roughly 15
              to 20 minutes.
            </p>

            <h3>By rail</h3>
            <p>
              Two railway stations in Bhopal are convenient for the campus. Bhopal Junction is about 21 km away (around
              40 minutes by road), and Rani Kamlapati Railway Station is about 27 km away (around 50 minutes by road).
              Check which of the two your train stops at before you travel.
            </p>

            <h3>By road and local transport</h3>
            <p>
              IISER Bhopal is on the Bhopal Bypass Road at Bhauri. Taxis, app-based cab services and auto-rickshaws
              are available in Bhopal for the trip from the airport, the railway stations or the city to the campus.
            </p>
          </div>
        </div>
      </Section>

      <Section id="map" title="Map">
        <div className="stack">
          <div className="card card--media">
            <iframe
              title="Map showing the location of IISER Bhopal, Bhauri, Bhopal"
              src={MAP_EMBED}
              width="100%"
              height="450"
              frameBorder="0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <p className="small">
            <ExtLink href={MAP_LINK}>Open IISER Bhopal in Google Maps</ExtLink>
          </p>
        </div>
      </Section>

      <Section id="contact" title="Travel questions">
        <Callout>
          <p>
            For questions about reaching the venue, write to{' '}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </Callout>
      </Section>
    </Page>
  );
}
