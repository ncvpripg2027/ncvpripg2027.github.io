import React from 'react';
import { Page, Section, WithToc, Callout } from '../components/ui';
import { site } from '../site';

const workshopTopics = [
  'Applications of Transformers in vision, medical imaging or other related areas',
  'Applications of Generative modeling using diffusion models',
  'Applications of Deep Reinforcement techniques for various vision and image-related works.',
];

const proposalRequirements = [
  'Title of the workshop',
  'Workshop Organizers (names, affiliation, and contact information)',
  'Scope and topics of the workshop (max 1 page)',
  'Planned format of the workshop, including a tentative schedule',
  'Plenary Speaker Info: Mention name/affiliation if the duration extends to 4 hours.',
];

const toc = [
  { id: 'topics', label: 'Suggested topics' },
  { id: 'format', label: 'Proposal format' },
  { id: 'submission', label: 'Proposal submission' },
  { id: 'timeline', label: 'Timeline' },
];

export default function CallForWorkshops() {
  return (
    <Page
      title="Call for Workshops"
      lede="The NCVPRIPG 2027 workshops will highlight current topics related to technical and business issues in computer vision, pattern recognition, and image processing. We invite proposals for 3-hour-long workshops (extendable to 4 hours with a plenary speaker)."
    >
      <Section>
        <WithToc items={toc}>
          <div className="prose">
            <h2 id="topics">Suggested Topics</h2>
            <ul>
              {workshopTopics.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <Callout tone="alert">
              <p>
                <strong>Note:</strong> It is possible to propose a combined Workshop + Challenge (within the 3-hour
                limit). Please refer to the challenge guidelines and mention this configuration in your proposal.
              </p>
            </Callout>

            <h2 id="format">Workshop Proposal Format (PDF)</h2>
            <p>Each proposal must follow this order:</p>
            <ol>
              {proposalRequirements.map((r) => <li key={r}>{r}</li>)}
            </ol>

            <h2 id="submission">Proposal Submission</h2>
            <p>
              Email your proposal PDF to: <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p className="small muted">
              * All abstracts/presentations will be archived online. No publisher proceedings are planned for workshops.
            </p>

            <h2 id="timeline">Workshop Timeline</h2>
            <Callout>
              <p>Workshop dates for NCVPRIPG 2027 will be announced.</p>
            </Callout>
          </div>
        </WithToc>
      </Section>
    </Page>
  );
}
