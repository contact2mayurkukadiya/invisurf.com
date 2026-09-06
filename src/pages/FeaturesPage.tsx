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
    <div className="bg-[#0A0A0A] min-h-screen text-[#F8F8F8] font-sans relative pb-20 overflow-x-hidden">
      <SEO 
        title="InviSurf Browser Features - Invisible & Ghost Windows, Themes, Privacy" 
        description="Explore InviSurf browser features: Invisible window protection during screen share, focus-free Ghost Windows, infinite history, multi-theme personalization, and cookie management."
      />

      {/* Ambient background glow */}
      <div className="absolute top-[-160px] left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-purple-950/20 blur-[140px] rounded-full pointer-events-none z-0" />

      {/* Page Header */}
      <section className="relative pt-20 pb-8 px-4 sm:px-6 lg:px-8 z-10 max-w-4xl mx-auto text-center space-y-4">
        <div className="flex justify-center mb-2">
          <Logo size={50} />
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Designed for Privacy & Productivity
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Discover how InviSurf shields your active presentations and gives you effortless multitasking with always-on-top Ghost Windows.
        </p>
      </section>

      {/* Main Browser Features Component */}
      <BrowserFeatures />
    </div>
  );
}
