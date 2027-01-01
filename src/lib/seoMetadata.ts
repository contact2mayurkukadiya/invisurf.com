import type { Metadata } from 'next';
import { getPageSeo } from '../seoData';

export function buildPageMetadata(path: string): Metadata {
  const seo = getPageSeo(path);
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: seo.canonical,
    },
    openGraph: {
      title: seo.ogTitle,
      description: seo.ogDescription,
      type: (seo.ogType as 'website') || 'website',
      url: seo.canonical,
      siteName: 'InviSurf',
      images: [{ url: seo.ogImage }],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.twitterTitle,
      description: seo.twitterDescription,
      images: [seo.twitterImage],
    },
  };
}

export function getPageSchemas(path: string): object[] {
  return getPageSeo(path).schema;
}
