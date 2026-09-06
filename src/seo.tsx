import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  schemaType?: 'SoftwareApplication' | 'FAQPage' | 'Organization' | 'BlogPosting' | 'WebSite';
  schemaData?: object;
}

export default function SEO({ title, description, canonical, schemaType, schemaData }: SEOProps) {
  useEffect(() => {
    // 1. Update tab title
    const fullTitle = `${title} | InviSurf - The Invisible Screen-Shield Browser`;
    document.title = fullTitle;

    // 2. Manage meta elements
    const updateOrCreateMeta = (attrName: string, attrVal: string, content: string) => {
      let element = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrVal);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateOrCreateMeta('name', 'description', description);
    updateOrCreateMeta('name', 'keywords', 'invisible browser, private browser, anti screen recording browser, secure browser, privacy browser, confidential browsing, screen share safe browser, screen shield browser, anti capture, windows mac trial');

    // Open Graph / Facebook
    updateOrCreateMeta('property', 'og:title', title);
    updateOrCreateMeta('property', 'og:description', description);
    updateOrCreateMeta('property', 'og:type', 'website');
    updateOrCreateMeta('property', 'og:url', canonical || window.location.href);
    updateOrCreateMeta('property', 'og:image', 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80');

    // Twitter Card
    updateOrCreateMeta('name', 'twitter:card', 'summary_large_image');
    updateOrCreateMeta('name', 'twitter:title', title);
    updateOrCreateMeta('name', 'twitter:description', description);
    updateOrCreateMeta('name', 'twitter:image', 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80');

    // Canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonical || window.location.href);

    // 3. Inject JSON-LD Schema
    const scriptId = 'invisurf-jsonld-schema';
    let scriptTag = document.getElementById(scriptId) as HTMLScriptElement | null;
    
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = scriptId;
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }

    // Prepare default schemas
    const defaultOrgSchema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "InviSurf",
      "url": "https://invisurf.com",
      "logo": "https://invisurf.com/assets/logo.png",
      "description": "Enterprise-grade secure workspace browser excluding presentation recordings and meeting frame grabs.",
      "sameAs": [
        "https://twitter.com/invisurf_app",
        "https://github.com/invisurf"
      ]
    };

    const defaultSoftwareSchema = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "InviSurf",
      "operatingSystem": "Windows 10, Windows 11, macOS Sierra+, Linux",
      "applicationCategory": "BusinessApplication, PrivacyApplication",
      "offers": {
        "@type": "Offer",
        "price": "12.00",
        "priceCurrency": "USD"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "1420"
      }
    };

    let selectedSchema: object = defaultOrgSchema;

    if (schemaType === 'SoftwareApplication') {
      selectedSchema = { ...defaultSoftwareSchema, ...schemaData };
    } else if (schemaType === 'FAQPage' && schemaData) {
      selectedSchema = schemaData;
    } else if (schemaType === 'BlogPosting' && schemaData) {
      selectedSchema = schemaData;
    } else if (schemaData) {
      selectedSchema = schemaData;
    }

    scriptTag.textContent = JSON.stringify(selectedSchema, null, 2);

    return () => {
      // Cleanup schemas if needed, or leave it for the next screen to replace
    };
  }, [title, description, canonical, schemaType, schemaData]);

  return null;
}
