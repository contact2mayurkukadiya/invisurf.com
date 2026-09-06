import React from 'react';
import { Sparkles, Calendar, CheckCircle2 } from 'lucide-react';
import SEO from '../seo';
import Logo from '../components/Logo';
import releasesData from '../data/releases.json';

interface ReleaseItem {
  version: string;
  date: string;
  tag?: string;
  title: string;
  points: string[];
}

export default function ReleaseNotes() {
  const releases: ReleaseItem[] = releasesData;

  return (
    <div className="bg-[#0A0A0A] min-h-screen text-[#F8F8F8] font-sans relative pb-24 overflow-x-hidden">
      <SEO 
        title="Release Notes - InviSurf Browser Version History" 
        description="Explore the latest updates, features, and improvements across InviSurf browser releases."
      />

      {/* Ambient background glow */}
      <div className="absolute top-[-160px] left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-purple-950/20 blur-[140px] rounded-full pointer-events-none z-0" />

      {/* Page Header - No unnecessary chips */}
      <section className="relative pt-20 pb-12 px-4 sm:px-6 lg:px-8 z-10 max-w-4xl mx-auto text-center space-y-3">
        <div className="flex justify-center mb-3">
          <Logo size={48} />
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Release Notes
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          Stay informed with every new update, enhancement, and feature added to the InviSurf browser.
        </p>
      </section>

      {/* Centered Vertical Timeline */}
      <section className="relative px-4 sm:px-6 lg:px-8 z-10 max-w-5xl mx-auto">
        <div className="relative">
          
          {/* Center Vertical Spine Line */}
          <div 
            className="hidden md:block absolute left-1/2 top-4 bottom-8 -translate-x-1/2 w-0.5 bg-gradient-to-b from-purple-500 via-purple-600/40 to-white/5" 
            aria-hidden="true" 
          />
          {/* Mobile left spine line */}
          <div 
            className="md:hidden absolute left-5 top-4 bottom-8 w-0.5 bg-gradient-to-b from-purple-500 via-purple-600/40 to-white/5" 
            aria-hidden="true" 
          />

          {/* Timeline Items */}
          <div className="space-y-12 md:space-y-16">
            {releases.map((item, index) => {
              const isEven = index % 2 === 0;
              const isLatest = index === 0;

              return (
                <div 
                  key={item.version} 
                  className="relative flex flex-col md:flex-row items-center"
                >
                  
                  {/* Center Node Dot (on the spine) */}
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      isLatest 
                        ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50 ring-4 ring-purple-950' 
                        : 'bg-[#181622] border border-purple-500/40 text-purple-300'
                    }`}>
                      <span className="w-2.5 h-2.5 rounded-full bg-white" />
                    </div>
                  </div>

                  {/* Left Column (Desktop) */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pr-12 md:text-right' : 'md:order-2 md:pl-12 md:text-left'}`}>
                    <div className="bg-[#111111] border border-white/10 hover:border-purple-500/30 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl transition-all">
                      
                      {/* Release Version Header */}
                      <div className={`flex flex-wrap items-center gap-2.5 ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
                        <span className="text-lg sm:text-xl font-extrabold text-white font-mono tracking-tight">
                          {item.version}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                          <Calendar className="w-3.5 h-3.5 text-purple-400" />
                          <span>{item.date}</span>
                        </div>
                      </div>

                      {/* Release Title */}
                      <h3 className="text-base sm:text-lg font-bold text-purple-300">
                        {item.title}
                      </h3>

                      {/* Pointwise List of Descriptions */}
                      <ul className="space-y-2.5 pt-1 text-left">
                        {item.points.map((point, pIndex) => (
                          <li key={pIndex} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                    </div>
                  </div>

                  {/* Empty placeholder for the other side on desktop */}
                  <div className={`hidden md:block md:w-1/2 ${isEven ? 'md:order-2' : ''}`} />

                </div>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
}
