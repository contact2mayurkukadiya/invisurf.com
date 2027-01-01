'use client';

// Metadata and JSON-LD are rendered server-side by Next.js App Router pages.
// Kept as a no-op component so existing page components require minimal changes.
export default function SEO(_props: {
  title?: string;
  description?: string;
  canonical?: string;
  schemaType?: string;
  schemaData?: object;
}) {
  return null;
}
