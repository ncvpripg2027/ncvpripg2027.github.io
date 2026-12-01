import React from 'react';
import { Page, Section, WithToc, Button, Callout } from '../components/ui';
import { Link } from 'react-router-dom';
import ImportantDates from '../components/ImportantDates';
import OpenReviewNote from '../components/OpenReviewNote';
import { site } from '../site';

const toc = [
  { id: 'instructions', label: 'Preparing manuscripts' },
  { id: 'templates', label: 'Templates' },
  { id: 'submission', label: 'Manuscript submission' },
  { id: 'dates', label: 'Important dates' },
  { id: 'queries', label: 'Queries' },
];

export default function AuthorGuidelines() {
  return (
    <Page
      title="Author Guidelines"
      lede="Prospective authors are invited to submit full-length original research papers. In submitting a manuscript to NCVPRIPG 2027, authors acknowledge that no paper substantially similar in content has been or will be submitted elsewhere."
    >
      <Section>
        <WithToc items={toc}>
          <div className="prose">
            <h2 id="instructions">Instructions for Preparing Manuscripts</h2>
            <p>
              Authors should prepare their manuscripts of <strong>10-15 pages</strong> (including all text, figures, and
              references). The manuscript must be submitted in <strong>PDF format only</strong>.
            </p>
            <ul>
              <li>File size must not exceed 10 MB.</li>
              <li>Use scalable fonts with all fonts embedded.</li>
              <li>No transparent pixels/alpha-channels in images.</li>
              <li>Disable Adobe Document Protection/Security.</li>
            </ul>
            <Callout tone="alert">
              <p>If the final manuscript in conference format exceeds 15 pages, additional charges will apply for each extra page.</p>
            </Callout>

            <h2 id="templates">Preparing Your Paper</h2>
            <p>Download the structured guidelines and official templates for your proceedings paper:</p>
            <div className="btn-row">
              <Button variant="secondary" href="https://www.springer.com/gp/computer-science/lncs/conference-proceedings-guidelines">
                Guidelines PDF
              </Button>
              <Button variant="secondary" href="https://www.overleaf.com/latex/templates/springer-lecture-notes-in-computer-science/kzwwpvhwnvfj#.WuA4JS5uZpi">
                Overleaf Template
              </Button>
              <Button variant="secondary" href="https://ncvpripg25.github.io/ncvpripg25/files/Latexcvip.zip">
                LaTeX Template
              </Button>
              <Button variant="secondary" href="https://ncvpripg25.github.io/ncvpripg25/files/Microsoftcvip.zip">
                Word Template
              </Button>
            </div>

            <h2 id="submission">Manuscript Submission</h2>
            <p>
              NCVPRIPG 2027 has two tracks, the <strong>Main Track</strong> and the{' '}
              <strong>AI for Science Track</strong>. Choose one track when you submit; the format and deadlines are
              the same for both. See the <Link to="/call-for-papers">Call for Papers</Link> for the scope of each track.
            </p>
            <OpenReviewNote what="Paper submissions (Main Track and AI for Science Track)" />

            <h2 id="dates">Important Dates</h2>
            <ImportantDates only={['Papers', 'Registration']} />

            <h2 id="queries">Any Queries?</h2>
            <p>
              Please contact us at: <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
        </WithToc>
      </Section>
    </Page>
  );
}
