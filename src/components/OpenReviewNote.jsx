import React from 'react';
import { Callout } from './ui';
import { site } from '../site';

// All NCVPRIPG 2027 submissions (papers, proposals, applications, blog posts)
// are handled through OpenReview. Set OPENREVIEW_URL once the venue page exists
// and every call page will show the link.
export const OPENREVIEW_URL = '';

export default function OpenReviewNote({ what = 'Submissions' }) {
  return (
    <Callout title="Submission through OpenReview">
      <p>
        {what} for NCVPRIPG 2027 will be made through{' '}
        <a href="https://openreview.net/" target="_blank" rel="noopener noreferrer">OpenReview</a>.{' '}
        {OPENREVIEW_URL ? (
          <a href={OPENREVIEW_URL} target="_blank" rel="noopener noreferrer">Open the NCVPRIPG 2027 submission page</a>
        ) : (
          <>The NCVPRIPG 2027 submission link will be posted here.</>
        )}
      </p>
      <p>
        Questions: <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </Callout>
  );
}
