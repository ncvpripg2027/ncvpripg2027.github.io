import React from 'react';
import { Page, Section, Callout, Button } from '../components/ui';

export default function Industry() {
  return (
    <Page title="Industry Speakers">
      <Section narrow>
        <Callout title="Industry Insights">
          <p>
            Learn from industry professionals and explore real-world applications of Computer Vision, Image Processing,
            and Pattern Recognition in cutting-edge products and services.
          </p>
        </Callout>
        <div className="prose" style={{ marginTop: 'var(--s-7)' }}>
          <h2>Industry Track Program</h2>
          <p>
            Our industry speakers bring decades of combined experience from leading tech companies, startups, and
            research organizations. They will share insights on:
          </p>
          <ul>
            <li>Current trends and challenges in industry applications</li>
            <li>Deployment of AI/ML and Computer Vision solutions</li>
            <li>Career opportunities and internship programs</li>
            <li>Innovation and R&amp;D practices</li>
            <li>Best practices for scaling vision systems</li>
          </ul>
          <h3>Benefits of Attending Industry Sessions:</h3>
          <ul>
            <li>Network with industry professionals</li>
            <li>Explore job and internship opportunities</li>
            <li>Learn about industry best practices</li>
            <li>Understand market demands and trends</li>
          </ul>
          <p>For more details, check the conference schedule</p>
        </div>
        <div className="btn-row" style={{ marginTop: 'var(--s-5)' }}>
          <Button to="/program">View Conference Schedule</Button>
        </div>
      </Section>
    </Page>
  );
}
