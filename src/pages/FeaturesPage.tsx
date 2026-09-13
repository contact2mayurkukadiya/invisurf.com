import React from 'react';
import { Download, Sparkles, ArrowRight } from 'lucide-react';
import SEO from '../seo';
import Logo from '../components/Logo';
import BrowserFeatures from '../components/BrowserFeatures';

interface FeaturesPageProps {
  onNavigate: (path: string) => void;
}

export default function FeaturesPage({ onNavigate }: FeaturesPageProps) {
  return (
    <div className="relative pb-20">
      <SEO 
        title="InviSurf Browser Features - Invisible & Ghost Windows, Themes, Privacy" 
        description="Explore InviSurf browser features: Invisible window protection during screen share, focus-free Ghost Windows, infinite history, multi-theme personalization, and cookie management."
      />

      {/* Ambient background glow */}
      <div className="absolute top-[-160px] left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-purple-950/20 blur-[140px] rounded-full pointer-events-none z-0" />

      {/* Main Browser Features Component */}
      <BrowserFeatures />
    </div>
  );
}
