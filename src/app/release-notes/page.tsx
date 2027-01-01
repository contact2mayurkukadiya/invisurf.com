import React from 'react';
import ReleaseNotes from '../../views/ReleaseNotes';
import { buildPageMetadata, getPageSchemas } from '../../lib/seoMetadata';

export const metadata = buildPageMetadata('/release-notes');

export default function Page() {
  const schemas = getPageSchemas('/release-notes');
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ReleaseNotes />
    </>
  );
}
