import { useState } from 'react';
import { 
  Shield, 
  Lock, 
  EyeOff, 
  Download, 
  Apple, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  Plus, 
  Minus,
  Layers,
  Video,
  Monitor,
  Laptop
} from 'lucide-react';
import SEO from '../seo';
import Logo from '../components/Logo';
import BrowserFeatures from '../components/BrowserFeatures';

interface HomeProps {
  onNavigate: (path: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [activeFaq, setActiveFaq] = useState<string | null>("faq-1");

  const faqs = [
    {
      id: "faq-1",
      question: "Can other people see my InviSurf window during Zoom, Teams, or video meetings?",
      answer: "No. When you share your screen during meetings or presentations, InviSurf simply stays invisible. Meeting attendees and recorders only see your desktop background wallpaper or whichever other apps you choose to show. Your personal tabs, documents, and notes remain completely private."
    },
    {
      id: "faq-2",
      question: "What is a Ghost Window?",
      answer: "A Ghost Window is a floating browser window that stays always on top of your screen without stealing your typing focus. You can view research, notes, or reference documents while continuing to type smoothly in Word, Excel, PowerPoint, or any other app without having to switch windows."
    },
    {
      id: "faq-3",
      question: "Does InviSurf include normal browser features like tabs, bookmarks, and search?",
      answer: "Yes! InviSurf has all the everyday features you love, including smooth tab dragging, tab pinning, customizable themes, bookmarks, infinite history search, cookie management, visual lens search, and multi-search engine support (Google, DuckDuckGo, Bing, Brave, and more)."
    },
    {
      id: "faq-4",
      question: "What platforms are supported in the Free Trial version?",
      answer: "The free trial is available for Windows (Windows 10 & 11) and Mac (both Apple Silicon M1-M4 and Intel). You can download and start using it immediately with zero setup hassles."
    },
    {
      id: "faq-5",
      question: "When is the Full Commercial Version coming?",
      answer: "The Full Commercial Version is coming soon with centralized team management and multi-device sync. The Free Trial is available right now for individual evaluation."
    }
  ];

  return (
    <div className="bg-[#0A0A0A] min-h-screen text-[#F8F8F8] font-sans relative overflow-x-hidden">
      
      {/* SEO Metadata */}
      <SEO 
        title="InviSurf - Private Browser with Ghost Windows & Screen Share Protection" 
        description="Browse privately during meetings. InviSurf stays hidden from Zoom, Teams, Google Meet, and screen recorders. Enjoy Ghost Windows that stay always on top without stealing focus. Download the free trial."
        schemaType="SoftwareApplication"
      />

      {/* Hero Visual Blur Orbs */}
      <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-purple-600/15 blur-[140px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[-50px] right-[-50px] w-[350px] h-[350px] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none z-0" />

      {/* HERO SECTION */}
      <section className="relative pt-20 pb-14 px-4 sm:px-6 lg:px-8 z-10 max-w-7xl mx-auto text-center space-y-8">
        
        {/* Display Headline */}
        <div className="space-y-4 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
            Browse <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">Invisibly</span>.<br />Share Fearlessly.
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            The private browser that stays completely hidden during Zoom calls, Teams meetings, and screen recordings. Plus, enjoy floating Ghost Windows that stay on top without interrupting your work.
          </p>
        </div>

        {/* Hero Navigation Actions (Download button removed, reserved for Download page) */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-xl mx-auto">
          <button
            onClick={() => onNavigate('/features')}
            className="w-full sm:w-auto px-7 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] hover:from-[#7C3AED] hover:to-[#5B21B6] text-white font-bold rounded-2xl shadow-xl shadow-purple-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer text-sm flex items-center justify-center gap-2.5"
          >
            <span>Explore Browser Features</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => onNavigate('/about')}
            className="w-full sm:w-auto px-7 py-4 bg-[#141416] hover:bg-[#1a1a1e] text-white font-bold rounded-2xl border border-white/10 hover:border-white/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2.5 text-sm"
          >
            <span>Our Mission & Story</span>
          </button>
        </div>

        {/* Trust Points */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-3 text-xs text-zinc-400">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>No Credit Card Required</span>
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Instant Free Trial</span>
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Private & Zero Tracking</span>
          </span>
        </div>

      </section>

      {/* COMPREHENSIVE BROWSER FEATURES SECTION */}
      <BrowserFeatures />

      {/* TWO FLAGSHIP CAPABILITIES HIGHLIGHT */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5 z-10 max-w-7xl mx-auto relative">
        <div className="text-center space-y-3 mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Built for Confident, Frictionless Work
          </h2>
          <p className="text-zinc-400 text-sm">
            Work with total peace of mind, whether you're presenting to clients or multitasking across multiple documents.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Flagship 1: Invisible Window */}
          <div className="bg-[#111111] border border-purple-500/20 p-8 rounded-3xl space-y-4 hover:border-purple-500/40 transition-all shadow-xl shadow-purple-950/10">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <EyeOff className="w-6 h-6" />
            </div>
            <h3 className="text-white font-bold text-xl">Invisible to Other Apps</h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              When presenting your screen in Zoom, Teams, Google Meet, or recording with screen capture software, InviSurf stays completely hidden from view. Attendees only see what you intended to share.
            </p>
            <div className="pt-2 text-xs text-zinc-300 space-y-1.5">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Zero accidental leaks of open tabs, chats, or passwords</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Works smoothly during full-screen or window sharing</span>
              </div>
            </div>
          </div>

          {/* Flagship 2: Ghost Window */}
          <div className="bg-[#111111] border border-purple-500/20 p-8 rounded-3xl space-y-4 hover:border-purple-500/40 transition-all shadow-xl shadow-purple-950/10">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-white font-bold text-xl">Ghost Windows (Always on Top)</h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Ghost window stays on top of other applications without stealing your cursor or typing focus. You can reference research, scripts, or instructions while actively working in Word, spreadsheets, or email.
            </p>
            <div className="pt-2 text-xs text-zinc-300 space-y-1.5">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Never click back and forth between overlapping windows</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Keep your reference notes pinned directly on your display</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* TRIAL VS FULL COMMERCIAL VERSION */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5 z-10 max-w-5xl mx-auto">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-3xl font-extrabold text-white">Trial Version vs Full Version</h2>
          <p className="text-zinc-400 text-xs sm:text-sm">Trial available today for individual evaluation. Full version for teams is coming soon.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Trial Edition Card */}
          <div className="bg-[#111111] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-2xl font-extrabold text-white">Free Trial Version</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Enjoy full invisible browsing and focus-free Ghost Windows on your personal computer. Available on our Download page.
              </p>

              <ul className="space-y-2.5 pt-2 text-xs text-zinc-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Invisible to Zoom, Teams, Meet & recorders</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Always-on-top Ghost Windows</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Infinite history, multi-themes & cookie tools</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Windows 10/11 & macOS Universal builds</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => onNavigate('/features')}
              className="w-full py-3.5 bg-white/10 hover:bg-white/15 text-white text-xs font-bold rounded-xl border border-white/10 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Explore Features</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Full Commercial Edition Card (Coming Soon) */}
          <div className="bg-[#12101a] border border-purple-500/30 rounded-3xl p-6 sm:p-8 space-y-6 flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-4">
              <h3 className="text-2xl font-extrabold text-white">Full Commercial Version</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Designed for teams, advisory firms, and companies requiring centralized management and deployment.
              </p>

              <ul className="space-y-2.5 pt-2 text-xs text-zinc-300">
                <li className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span>Central organization and team administration</span>
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span>Encrypted cross-device bookmark & profile sync</span>
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span>Enterprise multi-user licensing</span>
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span>Priority customer support</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => onNavigate('/contact')}
              className="w-full py-3.5 bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] hover:from-[#7C3AED] text-white text-xs font-bold rounded-xl shadow-lg shadow-purple-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Contact Us About Team Plans</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5 z-10 max-w-4xl mx-auto">
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => {
            const isOpen = activeFaq === faq.id;
            return (
              <div 
                key={faq.id} 
                className="bg-[#111111] border border-white/10 rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold text-white">{faq.question}</span>
                  <div className="w-6 h-6 rounded-lg bg-white/5 flex items-center justify-center text-purple-400 flex-shrink-0">
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </div>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs text-zinc-400 leading-relaxed border-t border-white/5 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* FINAL TRIAL DOWNLOAD CTA BANNER */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 z-10 max-w-5xl mx-auto mb-16">
        <div className="bg-gradient-to-r from-purple-950/40 via-[#14121c] to-[#0e0d13] border border-purple-500/30 rounded-3xl p-8 sm:p-12 text-center space-y-6 relative overflow-hidden shadow-2xl">
          
          <div className="flex justify-center">
            <Logo size={48} />
          </div>

          <div className="space-y-2 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Start Browsing with Confidence
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
              Download the free InviSurf trial version for Windows or macOS today.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => onNavigate('/features')}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] hover:from-[#7C3AED] text-white font-bold text-xs rounded-xl shadow-xl shadow-purple-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Explore All Features</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('/contact')}
              className="w-full sm:w-auto px-6 py-3.5 bg-white/5 hover:bg-white/10 text-white font-semibold text-xs rounded-xl border border-white/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Get in Touch</span>
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
