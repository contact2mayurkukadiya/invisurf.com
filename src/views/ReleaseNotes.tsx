'use client';

import { Calendar, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import SEO from '../seo';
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
    <div className="relative bg-black pb-24">
      <SEO
        title="Release Notes - InviSurf Browser Version History"
        description="Explore the latest updates, features, and improvements across InviSurf browser releases."
      />

      <section className="uizard-page-hero-bg pt-20 pb-12 px-4 sm:px-6 lg:px-8 text-center space-y-3">
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.025em] uizard-hero-heading">
          Release Notes
        </h1>
        <p className="text-white/65 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          Updates, fixes, and features shipped across InviSurf browser builds.
        </p>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="relative">
          <div
            className="hidden md:block absolute left-1/2 top-4 bottom-8 -translate-x-1/2 w-px bg-[#a881fe]/45"
            aria-hidden="true"
          />
          <div
            className="md:hidden absolute left-4 top-4 bottom-8 w-px bg-[#a881fe]/45"
            aria-hidden="true"
          />

          <div className="space-y-10 md:space-y-12">
            {releases.map((item, index) => {
              const isEven = index % 2 === 0;
              const isLatest = index === 0;

              return (
                <motion.div
                  key={item.version}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex flex-col md:flex-row items-start md:items-center"
                >
                  <div className="absolute left-4 md:left-1/2 top-7 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-20 flex items-center justify-center">
                    <span
                      className={`w-3 h-3 rounded-full ${
                        isLatest
                          ? 'bg-[#a881fe] ring-4 ring-[#6419ff]/35'
                          : 'bg-[#a881fe]/60 ring-4 ring-black'
                      }`}
                    />
                  </div>

                  <div
                    className={`w-full md:w-1/2 pl-10 md:pl-0 ${
                      isEven ? 'md:pr-10' : 'md:order-2 md:pl-10'
                    }`}
                  >
                    <article
                      className={`${
                        isLatest
                          ? 'uizard-card-purple'
                          : 'rounded-[1.25rem] border border-white/[0.08] bg-white/[0.03] opacity-75'
                      } p-6 sm:p-7 space-y-4`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="text-lg font-bold text-white font-mono tabular-nums tracking-tight">
                            {item.version}
                          </span>
                          {item.tag && (
                            <span
                              className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full border ${
                                isLatest
                                  ? 'text-white bg-white/15 border-white/25'
                                  : 'text-white/65 bg-white/[0.06] border-white/[0.12]'
                              }`}
                            >
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-white/60 tabular-nums">
                          <Calendar className="w-3.5 h-3.5 text-white/45" />
                          <span>{item.date}</span>
                        </div>
                      </div>

                      <h2 className="text-base sm:text-lg font-bold text-white">
                        {item.title}
                      </h2>

                      <ul className="space-y-2 pt-2 border-t border-white/[0.1]">
                        {item.points.map((point, pIndex) => (
                          <li
                            key={pIndex}
                            className="flex items-start gap-2.5 text-[13px] sm:text-sm text-white/80 leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#61b1ff] flex-shrink-0 mt-0.5" strokeWidth={2} />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>

                  <div className={`hidden md:block md:w-1/2 ${isEven ? 'md:order-2' : ''}`} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
