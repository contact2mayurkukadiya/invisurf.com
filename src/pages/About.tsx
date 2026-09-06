import { Shield, Sparkles, HeartHandshake, EyeOff, Lock, Layers } from 'lucide-react';
import SEO from '../seo';
import Logo from '../components/Logo';

export default function About() {
  return (
    <div className="bg-[#0A0A0A] min-h-screen text-[#F8F8F8] font-sans relative overflow-x-hidden">
      
      <SEO 
        title="About InviSurf - Our Mission for Private Browsing & Peace of Mind" 
        description="Learn why we created InviSurf: to help professionals and everyday users browse with complete confidence, keeping private windows protected during meetings and presentations."
      />

      {/* Hero Visual Blur Orbs */}
      <div className="absolute top-[-200px] left-1/3 w-[600px] h-[500px] bg-purple-950/20 blur-[130px] rounded-full pointer-events-none z-0" />

      {/* Header story hero */}
      <section className="relative pt-20 pb-16 px-4 sm:px-6 lg:px-8 z-10 max-w-4xl mx-auto text-center space-y-4">
        <div className="flex justify-center mb-4">
          <Logo size={56} />
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Confidence and Privacy<br />
          in Every Meeting.
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          We believe what's on your screen should stay yours. We build software that gives you peace of mind during virtual meetings, client presentations, and daily multitasking.
        </p>
      </section>

      {/* Deep Dive Story section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto z-10 relative">
        <div className="bg-[#111111] border border-white/10 rounded-3xl p-6 sm:p-10 space-y-6 shadow-xl">
          
          <div className="space-y-4 font-sans text-sm text-zinc-300 leading-relaxed">
            <h2 className="text-white font-bold text-xl">Why InviSurf Was Created</h2>
            <p>
              Almost everyone has experienced that moment of anxiety right before hitting "Share Screen" on a video call. Did you leave a private banking tab open? Will a confidential client note appear? Is an unexpected notification about to pop up in front of dozens of colleagues?
            </p>
            <p>
              Standard private windows only delete your history after you close them. They do nothing while your screen is actively being broadcast during meetings or recorded for a tutorial.
            </p>
            <p>
              That is why we created InviSurf. InviSurf simply stays invisible to screen sharing and recording software. You can continue reading your personal tabs, checking confidential research, or keeping reference notes open, while others on the call only see what you actually intended to share.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/10">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-purple-400">
                <Shield className="w-5 h-5" />
                <h3 className="text-white font-semibold text-sm">Our Vision</h3>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                To create a calm, private digital workspace where you can present, teach, and collaborate without ever worrying about accidental leaks.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-purple-400">
                <HeartHandshake className="w-5 h-5" />
                <h3 className="text-white font-semibold text-sm">User-First Commitment</h3>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                No telemetry logging, no selling of user browsing habits, and zero intrusive ads. Your computer belongs to you.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Core Principles */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto z-10 relative mb-16">
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-xl sm:text-3xl font-bold text-white tracking-tight">Built for Everyday Peace of Mind</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#111111] p-6 rounded-2xl border border-white/10 space-y-3">
            <EyeOff className="w-8 h-8 text-purple-400" />
            <h3 className="text-white font-medium text-sm">1. Invisible Presentations</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Present slideshows and share your screen without fear. InviSurf stays completely hidden from meeting software and video recorders.
            </p>
          </div>

          <div className="bg-[#111111] p-6 rounded-2xl border border-white/10 space-y-3">
            <Layers className="w-8 h-8 text-purple-400" />
            <h3 className="text-white font-medium text-sm">2. Focus-Free Multitasking</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              With Ghost Windows, keep your notes and research pinned on top of your screen without taking focus away from your active documents.
            </p>
          </div>

          <div className="bg-[#111111] p-6 rounded-2xl border border-white/10 space-y-3">
            <Lock className="w-8 h-8 text-purple-400" />
            <h3 className="text-white font-medium text-sm">3. Local Data Privacy</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Your bookmarks, history, and passwords stay stored directly on your computer. Nothing is transmitted to external telemetry servers.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
