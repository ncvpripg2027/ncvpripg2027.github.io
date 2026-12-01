import React from 'react';
import { Page, Section, Button } from '../components/ui';

export default function NotFound() {
  return (
    <Page title="Page not found" lede="The page you are looking for does not exist or has moved.">
      <Section><Button to="/">Back to home</Button></Section>
    </Page>
  );
}
