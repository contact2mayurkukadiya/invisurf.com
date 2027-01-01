import React from 'react';
import FeaturesClient from '../../components/FeaturesClient';
import { buildPageMetadata, getPageSchemas } from '../../lib/seoMetadata';

export const metadata = buildPageMetadata('/features');

export default function Page() {
  const schemas = getPageSchemas('/features');
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <FeaturesClient />
    </>
  );
}
