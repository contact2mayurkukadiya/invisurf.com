import { useEffect } from 'react';
import { getPageSeo } from './seoData';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  schemaType?: 'SoftwareApplication' | 'FAQPage' | 'Organization' | 'BlogPosting' | 'WebSite';
  schemaData?: object;
}

export default function SEO({ title, description, canonical }: SEOProps) {
  useEffect(() => {
    const seo = getPageSeo(window.location.pathname);

    const resolvedTitle = title && !title.includes('|') ? seo.title : (title || seo.title);
    const resolvedDescription = description || seo.description;
    const resolvedCanonical = canonical || seo.canonical;

    document.title = resolvedTitle;

    const updateOrCreateMeta = (attrName: string, attrVal: string, content: string) => {
      let element = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrVal);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateOrCreateMeta('name', 'description', resolvedDescription);
    updateOrCreateMeta('name', 'keywords', seo.keywords);

    // Open Graph
    updateOrCreateMeta('property', 'og:title', seo.ogTitle);
    updateOrCreateMeta('property', 'og:description', seo.ogDescription);
    updateOrCreateMeta('property', 'og:type', seo.ogType);
    updateOrCreateMeta('property', 'og:url', resolvedCanonical);
    updateOrCreateMeta('property', 'og:image', seo.ogImage);
    updateOrCreateMeta('property', 'og:site_name', 'InviSurf');

    // Twitter Card
    updateOrCreateMeta('name', 'twitter:card', seo.twitterCard);
    updateOrCreateMeta('name', 'twitter:title', seo.twitterTitle);
    updateOrCreateMeta('name', 'twitter:description', seo.twitterDescription);
    updateOrCreateMeta('name', 'twitter:image', seo.twitterImage);

    // Canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', resolvedCanonical);

    // Replace runtime JSON-LD scripts cleanly from single source of truth (seoData.ts)
    document
      .querySelectorAll('script[type="application/ld+json"]')
      .forEach((el) => el.remove());

    seo.schema.forEach((item) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(item);
      document.head.appendChild(script);
    });
  }, [title, description, canonical]);

  return null;
}
