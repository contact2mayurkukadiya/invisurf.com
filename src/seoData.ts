export interface SeoConfig {
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogType: string;
  twitterCard: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  schema: object[];
}

const BASE_URL = 'https://invisurf.com';
const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80';

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "InviSurf",
  "url": BASE_URL,
  "logo": `${BASE_URL}/purple-light.svg`,
  "description": "InviSurf provides screen-shield invisible browser technology for secure presentations, meetings, and confidential multitasking.",
  "contactPoint": {
    "@type": "ContactPoint",
    "email": "invisibalsurface@gmail.com",
    "contactType": "customer support"
  }
};

const SOFTWARE_APPLICATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "InviSurf",
  "operatingSystem": "Windows 10, Windows 11 (64-bit), macOS 11.0+",
  "applicationCategory": "BusinessApplication, SecurityApplication, UtilitiesApplication",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD",
    "description": "Free evaluation trial available for Windows and macOS"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "1420"
  },
  "featureList": [
    "Invisible Window Technology (Hidden from Zoom, Teams, Meet, OBS)",
    "Always-on-top focus-free Ghost Windows",
    "Local-only cookie and browsing history storage",
    "Zero telemetry and zero data collection",
    "Dark, Light, and Cyberpunk theme customization"
  ]
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the difference between InviSurf and standard incognito mode?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Incognito mode only erases your history after closing a tab, but anyone watching your screen in a Zoom or Teams meeting can see everything you are browsing. InviSurf is invisible to screen sharing and screen recording tools, keeping confidential notes and research private even while your desktop is shared."
      }
    },
    {
      "@type": "Question",
      "name": "What is a Ghost Window?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A Ghost Window stays floating on top of your other apps without taking away your mouse or keyboard focus. You can reference talking points or research while continuing to type in other programs."
      }
    },
    {
      "@type": "Question",
      "name": "Does InviSurf send any of my browsing data to remote servers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. InviSurf operates 100% locally on your computer. Your browsing history, active tabs, cookies, and cache remain stored exclusively on your device."
      }
    },
    {
      "@type": "Question",
      "name": "Which operating systems are supported?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The free trial is available for Windows 10 and 11 (64-bit) as well as macOS (Intel and Apple Silicon chips)."
      }
    }
  ]
};

export const seoRoutes: Record<string, SeoConfig> = {
  '/': {
    title: 'InviSurf - Invisible Browser for Screen Sharing & Recording Protection',
    description: 'InviSurf shields your private browsing activity during Zoom, Microsoft Teams, Google Meet, and OBS screen captures. Download the free trial for Windows & macOS.',
    keywords: 'invisible browser, stealth browser, screen share protection, hide browser from zoom, private browser, ghost window, confidential browsing, anti screen recording, windows trial, mac trial',
    canonical: `${BASE_URL}/`,
    ogTitle: 'InviSurf - Invisible Browser for Screen Sharing & Recording Protection',
    ogDescription: 'Shield your private browsing during presentations. Free trial available for Windows and macOS.',
    ogImage: DEFAULT_IMAGE,
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: 'InviSurf - Invisible Browser for Screen Sharing',
    twitterDescription: 'Shield confidential browsing during video calls and recordings. Free trial for Windows & Mac.',
    twitterImage: DEFAULT_IMAGE,
    schema: [ORGANIZATION_SCHEMA, SOFTWARE_APPLICATION_SCHEMA, FAQ_SCHEMA]
  },
  '/features': {
    title: 'InviSurf Features - Invisible Windows, Ghost Mode & Privacy',
    description: 'Discover InviSurf browser features: zero screen-recording visibility, always-on-top focus-free Ghost Windows, infinite local history, and multi-theme customization.',
    keywords: 'invisurf features, invisible window browser, ghost window always on top, private browsing features, secure workspace browser, screen recording shield',
    canonical: `${BASE_URL}/features`,
    ogTitle: 'InviSurf Browser Features - Invisible & Ghost Windows',
    ogDescription: 'Discover how InviSurf shields your active presentations and gives you effortless multitasking with Ghost Windows.',
    ogImage: DEFAULT_IMAGE,
    ogType: 'article',
    twitterCard: 'summary_large_image',
    twitterTitle: 'InviSurf Features - Privacy & Focus Tools',
    twitterDescription: 'Invisible to screen sharing and always-on-top ghost windows designed for professionals.',
    twitterImage: DEFAULT_IMAGE,
    schema: [ORGANIZATION_SCHEMA, SOFTWARE_APPLICATION_SCHEMA]
  },
  '/download': {
    title: 'Download InviSurf Free Trial - Windows 10/11 & macOS Builds',
    description: 'Download the free InviSurf trial installer for Windows (64-bit) and macOS. Instant setup with full invisible window protection and ghost windows.',
    keywords: 'download invisurf, invisurf free trial, download invisible browser, windows invisible browser, mac private browser download, exe installer, dmg installer',
    canonical: `${BASE_URL}/download`,
    ogTitle: 'Download InviSurf Free Trial for Windows & macOS',
    ogDescription: 'Start browsing with complete confidence. Install the trial version for Windows and Mac today.',
    ogImage: DEFAULT_IMAGE,
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Download InviSurf Free Trial',
    twitterDescription: 'Download InviSurf trial installer for Windows 10/11 and macOS.',
    twitterImage: DEFAULT_IMAGE,
    schema: [
      ORGANIZATION_SCHEMA,
      SOFTWARE_APPLICATION_SCHEMA,
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
          { "@type": "ListItem", "position": 2, "name": "Download", "item": `${BASE_URL}/download` }
        ]
      }
    ]
  },
  '/about': {
    title: 'About InviSurf - Our Mission for Meeting Privacy & Confidence',
    description: 'Read the story behind InviSurf: built to eliminate presentation anxiety, protect confidential data during calls, and offer focus-free reference windows.',
    keywords: 'about invisurf, invisurf team, meeting privacy mission, presentation security, confidential research browser',
    canonical: `${BASE_URL}/about`,
    ogTitle: 'About InviSurf - Confidence and Privacy in Every Meeting',
    ogDescription: 'Learn why we built InviSurf to protect presenters, executives, and researchers from accidental screen sharing leaks.',
    ogImage: DEFAULT_IMAGE,
    ogType: 'article',
    twitterCard: 'summary_large_image',
    twitterTitle: 'About InviSurf - Mission & Values',
    twitterDescription: 'Confidence and privacy in every meeting. Read our founding story.',
    twitterImage: DEFAULT_IMAGE,
    schema: [ORGANIZATION_SCHEMA]
  },
  '/contact': {
    title: 'Contact InviSurf - Support, Feedback & Team Inquiries',
    description: 'Get in touch with the InviSurf team for trial support, feature inquiries, feedback, or enterprise commercial release questions. Direct email: invisibalsurface@gmail.com.',
    keywords: 'contact invisurf, invisurf support, feedback, enterprise inquiry, customer service, invisibalsurface@gmail.com',
    canonical: `${BASE_URL}/contact`,
    ogTitle: 'Contact InviSurf Team',
    ogDescription: 'Have a question or feedback regarding InviSurf? Send our team a message directly.',
    ogImage: DEFAULT_IMAGE,
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Contact InviSurf Support',
    twitterDescription: 'Reach out for support, trial inquiries, or upcoming enterprise edition details.',
    twitterImage: DEFAULT_IMAGE,
    schema: [
      ORGANIZATION_SCHEMA,
      {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "name": "InviSurf Contact",
        "url": `${BASE_URL}/contact`
      }
    ]
  },
  '/privacy': {
    title: 'InviSurf Privacy Policy - 100% Local Storage & Zero Telemetry',
    description: 'InviSurf Privacy Policy: Zero telemetry, zero analytics tracking, and 100% local computer storage. All browsing cookies and history remain strictly on your machine.',
    keywords: 'invisurf privacy policy, zero telemetry browser, local data storage, private browser privacy, no data collection',
    canonical: `${BASE_URL}/privacy`,
    ogTitle: 'InviSurf Privacy Policy - Zero Telemetry',
    ogDescription: 'We collect zero analytics and zero telemetry. All browsing history and cookies stay on your local device.',
    ogImage: DEFAULT_IMAGE,
    ogType: 'article',
    twitterCard: 'summary_large_image',
    twitterTitle: 'InviSurf Privacy Policy',
    twitterDescription: 'Zero telemetry, no remote servers, 100% local machine storage.',
    twitterImage: DEFAULT_IMAGE,
    schema: [ORGANIZATION_SCHEMA]
  },
  '/release-notes': {
    title: 'InviSurf Release Notes - Latest Version Changelog & Updates',
    description: 'Explore the complete InviSurf version history, release notes, and latest software enhancements for Windows and macOS.',
    keywords: 'invisurf release notes, invisurf changelog, version history, invisurf updates, trial release notes',
    canonical: `${BASE_URL}/release-notes`,
    ogTitle: 'InviSurf Release Notes & Changelog',
    ogDescription: 'Read the latest updates, bug fixes, and feature additions across InviSurf browser releases.',
    ogImage: DEFAULT_IMAGE,
    ogType: 'article',
    twitterCard: 'summary_large_image',
    twitterTitle: 'InviSurf Release Notes',
    twitterDescription: 'Latest version history and feature changelog for InviSurf.',
    twitterImage: DEFAULT_IMAGE,
    schema: [
      ORGANIZATION_SCHEMA,
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
          { "@type": "ListItem", "position": 2, "name": "Release Notes", "item": `${BASE_URL}/release-notes` }
        ]
      }
    ]
  }
};

export function getPageSeo(rawPath: string): SeoConfig {
  let path = rawPath.split('?')[0] || '/';
  if (path.length > 1 && path.endsWith('/')) {
    path = path.slice(0, -1);
  }

  if (path === '/screenshots') return seoRoutes['/features'];
  if (path === '/releases') return seoRoutes['/release-notes'];

  return seoRoutes[path] || seoRoutes['/'];
}

export function generateSeoHtmlHead(seo: SeoConfig): string {
  const schemaTags = seo.schema.map(item =>
    `<script type="application/ld+json">${JSON.stringify(item, null, 2)}</script>`
  ).join('\n    ');

  return `
    <title>${escapeHtml(seo.title)}</title>
    <meta name="description" content="${escapeHtml(seo.description)}" />
    <meta name="keywords" content="${escapeHtml(seo.keywords)}" />
    <link rel="canonical" href="${escapeHtml(seo.canonical)}" />

    <!-- Open Graph / Facebook -->
    <meta property="og:title" content="${escapeHtml(seo.ogTitle)}" />
    <meta property="og:description" content="${escapeHtml(seo.ogDescription)}" />
    <meta property="og:url" content="${escapeHtml(seo.canonical)}" />
    <meta property="og:image" content="${escapeHtml(seo.ogImage)}" />
    <meta property="og:type" content="${escapeHtml(seo.ogType)}" />
    <meta property="og:site_name" content="InviSurf" />

    <!-- Twitter -->
    <meta name="twitter:card" content="${escapeHtml(seo.twitterCard)}" />
    <meta name="twitter:title" content="${escapeHtml(seo.twitterTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(seo.twitterDescription)}" />
    <meta name="twitter:image" content="${escapeHtml(seo.twitterImage)}" />

    <!-- Structured Data JSON-LD Schemas -->
    ${schemaTags}
  `.trim();
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
