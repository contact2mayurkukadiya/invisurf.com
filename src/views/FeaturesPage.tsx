'use client';

import SEO from '../seo';
import BrowserFeatures from '../components/BrowserFeatures';

interface FeaturesPageProps {
  onNavigate?: (path: string) => void;
}

export default function FeaturesPage({ onNavigate }: FeaturesPageProps) {
  return (
    <div className="relative bg-black pb-16">
      <SEO
        title="InviSurf Browser Features - Invisible & Ghost Windows, Themes, Privacy"
        description="Explore InviSurf browser features: Invisible window protection during screen share, focus-free Ghost Windows, infinite history, multi-theme personalization, and cookie management."
      />

      <div className="uizard-page-hero-bg pt-6">
        <BrowserFeatures onNavigate={onNavigate} showHeaderCta />
      </div>
    </div>
  );
}
