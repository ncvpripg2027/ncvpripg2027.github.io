import React from 'react';
import { Link } from 'react-router-dom';
import { site } from '../site';
import { asset } from '../lib/base';
import ImportantDates from '../components/ImportantDates';
import { news } from '../data/news';
import { committee } from '../data/committee';
import { pastEditions } from '../data/pastEditions';
import CountUp from '../components/CountUp';
import NextDeadline from '../components/NextDeadline';

const committeeCount = new Set(
  committee.flatMap(({ members }) => members.filter(({ pending }) => !pending).map(({ name }) => name)),
).size;
const stats = [
  { value: parseInt(site.edition, 10), suffix: 'th', label: 'edition of NCVPRIPG' },
  { value: 3, label: 'days of talks, tutorials and challenges' },
  { value: committeeCount, label: 'researchers on the organising committee' },
  { value: pastEditions.length, label: 'previous editions since 2008' },
];

// Photo credit for the banner image (keep the licence attribution if the photo is replaced).
const BANNER_CREDIT = (
  <>
    IISER Bhopal entrance gate. Photo:{' '}
    <a href="https://commons.wikimedia.org/wiki/File:IISER_Bhopal_Entrance_Gate.jpg" target="_blank" rel="noopener noreferrer">
      Suyash.dwivedi
    </a>
    , <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>,
    via Wikimedia Commons.
  </>
);

function NewsLink({ link, children }) {
  if (!link) return children;
  if (/^https?:/.test(link)) return <a href={link} target="_blank" rel="noopener noreferrer">{children}</a>;
  return <Link to={link}>{children}</Link>;
}

export default function Home() {
  return (
    <div className="container">
      {/* Banner: real photo + title strip */}
      <figure className="banner" style={{ margin: 'var(--s-5) 0 0' }}>
        <img
          className="banner__photo"
          src={asset('/assets/img/banner-iiserb.jpg')}
          srcSet={`${asset('/assets/img/banner-iiserb-1000.jpg')} 1000w, ${asset('/assets/img/banner-iiserb.jpg')} 2000w`}
          sizes="(max-width: 1100px) 100vw, 1060px"
          fetchpriority="high"
          decoding="async"
          alt="Entrance gate of IISER Bhopal, venue of NCVPRIPG 2027"
          width="2000"
          height="800"
        />
        <div className="banner__title">
          <h1>
            {site.short} {site.year}{' '}
            <span className="say" title="How to say it">/n-cvpr-ipg/</span>
            <span className="banner__fullname">The {site.edition} {site.fullName}</span>
          </h1>
          <p>{site.hostShort}, {site.city} &nbsp;|&nbsp; {site.dates}</p>
        </div>
        <figcaption className="banner__caption">{BANNER_CREDIT}</figcaption>
      </figure>

      <section className="stats" aria-label="NCVPRIPG 2027 in numbers">
        {stats.map((st) => (
          <div className="stat" key={st.label}>
            <span className="stat__value">
              <CountUp value={st.value} />
              {st.suffix}
            </span>
            <span className="stat__label">{st.label}</span>
          </div>
        ))}
      </section>

      <NextDeadline />

      <div className="home-cols">
        <div className="home-main">
          <section aria-labelledby="news-title">
            <h2 id="news-title">News &amp; Updates</h2>
            <ul className="news-list">
              {news.map((n) => (
                <li key={n.date + n.text}>
                  <span className="news-date">{n.date}</span>
                  {n.tag && <span className="tag">{n.tag}</span>}
                  <NewsLink link={n.link}>{n.text}</NewsLink>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="about-title">
            <h2 id="about-title">About <em>{site.short}</em></h2>
            <div className="prose">
              <p>
                The 12th National Conference on Computer Vision, Pattern Recognition, Image Processing, and Graphics
                (NCVPRIPG 2027) will be held at the Indian Institute of Science Education and Research (IISER) Bhopal,
                Madhya Pradesh, India, from 30 June to 2 July 2027, in association with the Indian Unit for Pattern
                Recognition and Artificial Intelligence (IUPRAI). NCVPRIPG aims to bring together researchers and
                practitioners from the allied areas of computer vision, graphics, image processing, and pattern
                recognition, in order to promote community-wide discussions of ideas that will influence and foster
                continued research in the field.
              </p>
              <p>
                Over the years, the conference has grown into a vibrant national event with participation from students
                and researchers across the country. The conference covers topics including Image-Based Rendering, Real
                Time Vision, Industrial Vision Systems, Motion and Video Analysis, Image and Video Retrieval, Medical
                Image Analysis, Aerial and Satellite Image Analysis, and Deep Learning.
              </p>
              <p>
                The proceedings of previous editions have been published by Springer in the Communications in Computer
                and Information Science (CCIS) series. Information about earlier editions is available under{' '}
                <em>Past Editions</em> in the menu.
              </p>
            </div>
          </section>

          <section id="important-dates" aria-labelledby="dates-title">
            <h2 id="dates-title">Important Dates</h2>
            <ImportantDates />
          </section>

          <section aria-labelledby="contact-title">
            <h2 id="contact-title">Contact</h2>
            <p>
              For inquiries, please contact us at: <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </section>
        </div>

        <aside className="sidebar" aria-label="Conference information">
          <div>
            <h2>Hosted by</h2>
            <div className="logo-col" style={{ marginBottom: 'var(--s-2)' }}>
              <img src={site.hostLogo} alt="IISER Bhopal logo" />
            </div>
            <p>
              <a href={site.hostUrl} target="_blank" rel="noopener noreferrer">{site.host}</a>
            </p>
          </div>
          <div>
            <h2>In association with</h2>
            <div className="logo-col">
              <img src={asset('/assets/img/logo.png')} alt="IUPRAI logo" />
            </div>
            <p style={{ marginTop: 'var(--s-2)' }}>{site.association}</p>
          </div>
          <div>
            <h2>Proceedings of previous editions</h2>
            <div className="logo-col">
              <img src={asset('/assets/img/springer-trimmed.png')} alt="Springer" />
              <img src={asset('/assets/img/ccis-logo.png')} alt="Communications in Computer and Information Science (CCIS)" />
            </div>
          </div>
          <div>
            <h2>Quick links</h2>
            <ul>
              <li><Link to="/call-for-papers">Call for Papers</Link></li>
              <li><Link to="/calls">All Calls (Challenges, Tutorials, Demos…)</Link></li>
              <li><Link to="/important-dates">Important Dates</Link></li>
              <li><Link to="/author-guidelines">Author Guidelines</Link></li>
              <li><Link to="/registration">Registration</Link></li>
              <li><Link to="/program">Schedule</Link></li>
              <li><Link to="/committee">Committee</Link></li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
