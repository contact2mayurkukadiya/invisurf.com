import React from 'react';
import PrivacyPolicy from '../../views/PrivacyPolicy';
import { buildPageMetadata, getPageSchemas } from '../../lib/seoMetadata';

export const metadata = buildPageMetadata('/privacy');

export default function Page() {
  const schemas = getPageSchemas('/privacy');
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <PrivacyPolicy />
    </>
  );
}
