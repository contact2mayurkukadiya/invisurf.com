import React from 'react';
import Contact from '../../views/Contact';
import { buildPageMetadata, getPageSchemas } from '../../lib/seoMetadata';

export const metadata = buildPageMetadata('/contact');

export default function Page() {
  const schemas = getPageSchemas('/contact');
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <Contact />
    </>
  );
}
