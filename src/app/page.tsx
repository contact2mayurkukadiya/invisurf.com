import React from 'react';
import HomeClient from '../components/HomeClient';
import { buildPageMetadata, getPageSchemas } from '../lib/seoMetadata';

export const metadata = buildPageMetadata('/');

export default function Page() {
  const schemas = getPageSchemas('/');
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <HomeClient />
    </>
  );
}
