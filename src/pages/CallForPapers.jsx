import React from 'react';
import { Link } from 'react-router-dom';
import { Page, Section, Button } from '../components/ui';
import OpenReviewNote from '../components/OpenReviewNote';
import ImportantDates from '../components/ImportantDates';
import { site } from '../site';

const topics = [
  'Deep Learning for Computer Vision', 'Generative AI for Vision', 'Pattern Recognition',
  'Indian Datasets for Computer Vision', 'Segmentation', 'Texture, Shape, Color',
  'Restoration, Enhancement', 'Visual Tracking', 'Motion and Video Analysis',
  'Explainable Vision Systems', 'Compressive Sensing', '3D Reconstruction',
  'Object and Pattern Recognition', 'Machine Learning for Vision and Graphics',
  'Medical Image Analysis', 'Biometrics, Forensics', 'Virtual/Augmented Reality',
  'Human-Computer Interaction', 'Computational Imaging', 'Vision for Robotics and Autonomous Vehicles',
  'Underwater Image Processing', 'Sensors and Modelling', 'Vision-Based Graphics',
  'Activity Recognition', 'Shape from X', 'Vision for Digital Heritage',
  'Shape Analysis', 'Real-Time Graphics', 'Animation and Rendering',
  'Scientific Visualization', 'Document Image Analysis', 'Remote Sensing',
  'Scene Understanding', 'Vision and Language', 'Statistical Methods & Optimization',
  'Vision and Graphics for Society',
];

// Example areas for the AI for Science track (indicative, not exhaustive).
const scienceTopics = [
  'Vision and imaging for physics, chemistry and materials science',
  'Bioimaging, microscopy and computational biology',
  'Medical and healthcare imaging for scientific discovery',
  'Earth observation, climate, weather and environmental science',
  'Astronomy and astrophysics imaging',
  'Scientific foundation models and multimodal learning for science',
  'Physics-informed and simulation-based learning',
  'Inverse problems and computational imaging in the sciences',
  'Scientific datasets, benchmarks and reproducibility',
  'Scientific visualization and graphics for simulation data',
];

export default function CallForPapers() {
  return (
    <Page
      title="Call for Papers"
      lede="We invite papers to be organized as part of NCVPRIPG 2027 at IISER Bhopal, India (30 June – 2 July 2027). Papers can be submitted to one of two tracks: the Main Track and the AI for Science Track."
    >
      <Section id="tracks" title="Tracks">
        <div className="grid grid--2">
          <div className="card">
            <h3>Main Track</h3>
            <p>
              Original research in computer vision, pattern recognition, image processing and graphics: new methods,
              theory, systems, datasets and applications. See the <a href="#topics">list of topics</a> below.
            </p>
          </div>
          <div className="card">
            <h3>AI for Science Track</h3>
            <p>
              Research where vision, imaging, pattern recognition or graphics methods help answer questions in the
              natural sciences, and work where scientific problems lead to new methods. Hosted at IISER Bhopal, a
              science institute, this track aims to bring vision researchers and domain scientists together. See the{' '}
              <a href="#ai-for-science">example areas</a> below.
            </p>
          </div>
        </div>
        <div className="prose" style={{ marginTop: 'var(--s-4)' }}>
          <ul>
            <li>Authors choose one track at the time of submission. A paper must not be submitted to both tracks.</li>
            <li>
              Both tracks follow the same <a href="#dates">important dates</a>, paper format and{' '}
              <Link to="/author-guidelines">author guidelines</Link>, and are submitted through OpenReview.
            </li>
          </ul>
        </div>
      </Section>

      <Section id="topics" title="Main Track: Topics">
        <ul className="topic-list">
          {topics.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </Section>

      <Section id="ai-for-science" title="AI for Science Track: Example Areas"
        intro="The track welcomes submissions including, but not limited to, the following areas.">
        <ul className="topic-list">
          {scienceTopics.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </Section>

      <Section id="preparing" title="Preparing Your Paper" variant="surface"
        intro="Download the structured guidelines and official templates for your proceedings paper:">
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
      </Section>

      <Section id="submission" title="Manuscript Submission">
        <div className="prose">
          <p>
            Submissions for both tracks open on <strong>February 15, 2027</strong> and close on{' '}
            <strong>March 15, 2027</strong>.
          </p>
          <OpenReviewNote what="Paper submissions (Main Track and AI for Science Track)" />
        </div>
      </Section>

      <Section id="dates" title="Important Dates" variant="surface">
        <ImportantDates only={['Papers', 'Registration']} />
      </Section>
    </Page>
  );
}
