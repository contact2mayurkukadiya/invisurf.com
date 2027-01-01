import React from 'react';
import About from '../../views/About';
import { buildPageMetadata, getPageSchemas } from '../../lib/seoMetadata';

export const metadata = buildPageMetadata('/about');

export default function Page() {
  const schemas = getPageSchemas('/about');
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <About />
    </>
  );
}
