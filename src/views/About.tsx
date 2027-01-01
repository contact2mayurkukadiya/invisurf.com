'use client';

import { Shield, HeartHandshake, EyeOff, Lock, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import SEO from '../seo';

export default function About() {
  return (
    <div className="relative bg-black pb-24">
      <SEO
        title="About InviSurf - Our Mission for Private Browsing & Peace of Mind"
        description="Learn why we created InviSurf: to help professionals and everyday users browse with complete confidence, keeping private windows protected during meetings and presentations."
      />

      <section className="uizard-page-hero-bg pt-20 pb-12 px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="max-w-4xl mx-auto space-y-4">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.025em] leading-[1.08] uizard-hero-heading">
            Confidence and privacy
            <br />
            in every meeting.
          </h1>
          <p className="text-white/70 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            What is on your screen should stay yours. We build desktop software that gives you peace of mind during virtual meetings, presentations, and daily multitasking.
          </p>
        </div>
      </section>

      <section className="py-6 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="uizard-card-dark p-7 sm:p-10 space-y-6"
        >
          <div className="space-y-4 text-[15px] text-white/75 leading-relaxed max-w-[65ch]">
            <h2 className="text-white font-bold text-2xl tracking-[-0.02em]">
              Why InviSurf was created
            </h2>
            <p>
              Almost everyone has experienced that moment of anxiety right before hitting &ldquo;Share Screen&rdquo; on a video call. Did you leave a private banking tab open? Will a confidential client note appear? Is an unexpected notification about to pop up in front of colleagues?
            </p>
            <p>
              Standard private windows only delete your history after you close them. They do nothing while your screen is actively broadcast during meetings or recorded for a tutorial.
            </p>
            <p>
              That is why we created InviSurf. It stays invisible to screen sharing and recording software, letting you keep reading personal tabs, checking research, or keeping reference notes open while others only see what you intended to share.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/[0.1]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#a881fe]">
                <Shield className="w-4 h-4" strokeWidth={2} />
                <h3 className="text-white font-bold text-sm">Our Vision</h3>
              </div>
              <p className="text-[13px] text-white/60 leading-relaxed">
                A calm, private digital workspace where you can present, teach, and collaborate without worrying about accidental leaks.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#a881fe]">
                <HeartHandshake className="w-4 h-4" strokeWidth={2} />
                <h3 className="text-white font-bold text-sm">User-First Commitment</h3>
              </div>
              <p className="text-[13px] text-white/60 leading-relaxed">
                No telemetry logging, no selling of browsing habits, and zero intrusive ads. Your computer belongs to you.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-[-0.02em]">
            Built for everyday peace of mind
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: EyeOff,
              title: 'Invisible Presentations',
              body: 'Present slideshows and share your screen without fear. InviSurf stays hidden from meeting software and video recorders.',
              purple: true,
            },
            {
              icon: Layers,
              title: 'Focus-Free Multitasking',
              body: 'With Ghost Windows, keep your notes and research pinned on top without taking focus away from your active documents.',
              purple: false,
            },
            {
              icon: Lock,
              title: 'Local Data Privacy',
              body: 'Bookmarks, history, and passwords stay stored directly on your computer. Nothing is sent to external telemetry servers.',
              purple: false,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`${item.purple ? 'uizard-card-purple' : 'uizard-card-dark'} p-6 space-y-3`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#6419ff]/15 border border-[#a881fe]/30 flex items-center justify-center text-[#c7afff] flex-shrink-0">
                    <Icon className="w-4 h-4" strokeWidth={1.9} />
                  </div>
                  <h3 className="text-white font-bold text-[15px] leading-snug">{item.title}</h3>
                </div>
                <p className="text-[13px] text-white/65 leading-relaxed">{item.body}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
