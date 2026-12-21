import { useState, useEffect } from 'react';
import type React from 'react';
import {
  CheckCircle2,
  ArrowRight,
  Plus,
  Minus,
  RotateCcw,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SEO from '../seo';
import BrowserFeatures from '../components/BrowserFeatures';
import AnimatedLogoStage from '../components/AnimatedLogoStage';
import PromptSlideStage from '../components/PromptSlideStage';
import FeatureVideoStage from '../components/FeatureVideoStage';
import { trackEvent } from '../analytics';

interface HomeProps {
  onNavigate: (path: string) => void;
}

const TYPING_PHRASES = [
  'Hidden from Zoom screen sharing',
  'Hidden from Microsoft Teams calls',
  'Hidden from OBS Studio recordings',
  'Floating Ghost Windows always on top',
];

const COMPATIBLE_APPS = [
  'Zoom',
  'Microsoft Teams',
  'Google Meet',
  'OBS Studio',
  'Discord',
  'Loom',
  'Slack',
];

const FAQS = [
  {
    id: 'faq-1',
    question: 'Can other people see my InviSurf window during Zoom, Teams, or video meetings?',
    answer:
      'No. When you share your screen during meetings or presentations, InviSurf stays invisible. Meeting attendees and recorders only see your desktop background wallpaper or whichever other apps you choose to show. Your personal tabs, documents, and notes remain completely private.',
  },
  {
    id: 'faq-2',
    question: 'What is a Ghost Window?',
    answer:
      'A Ghost Window is a floating browser window that stays always on top of your screen without stealing your typing focus. You can view research, notes, or reference documents while continuing to type smoothly in Word, Excel, PowerPoint, or any other app without having to switch windows.',
  },
  {
    id: 'faq-3',
    question: 'Does InviSurf include normal browser features like tabs, bookmarks, and search?',
    answer:
      'Yes! InviSurf includes all the everyday features you expect, including smooth tab dragging, tab pinning, customizable themes, bookmarks, infinite history search, cookie management, visual lens search, and multi-search engine support (Google, DuckDuckGo, Bing, Brave, and more).',
  },
  {
    id: 'faq-4',
    question: 'What platforms are supported in the Free Trial version?',
    answer:
      'The free trial is available for Windows (Windows 10 & 11) and Mac (both Apple Silicon M1–M4 and Intel). You can download and start using it immediately with zero setup hassles.',
  },
  {
    id: 'faq-5',
    question: 'When is the Full Commercial Version coming?',
    answer:
      'The Full Commercial Version is coming soon with centralized team management and multi-device sync. The Free Trial is available right now for individual evaluation.',
  },
];

const REVEAL_HEADLINE = 'Introducing New Edge of Browsing';

function TypingPrompt() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = TYPING_PHRASES[phraseIndex];
    let delay = isDeleting ? 28 : 52;
    let timer: number;

    if (!isDeleting && displayText.length === currentPhrase.length) {
      delay = 1500;
      timer = window.setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
      return;
    } else {
      timer = window.setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentPhrase.slice(0, displayText.length - 1)
            : currentPhrase.slice(0, displayText.length + 1)
        );
      }, delay);
    }

    return () => window.clearTimeout(timer);
  }, [displayText, isDeleting, phraseIndex]);

  return (
    <div className="flex-1 text-left py-2.5 sm:py-0 min-h-[26px] flex items-center text-[14px] sm:text-[15px] text-zinc-700 font-medium truncate select-none">
      <span>{displayText}</span>
      <span className="prompt-caret inline-block w-[2px] h-4 bg-[#6419ff] ml-0.5 flex-shrink-0" aria-hidden="true" />
    </div>
  );
}

export default function Home({ onNavigate }: HomeProps) {
  const [activeFaq, setActiveFaq] = useState<string | null>('faq-1');
  const [heroStage, setHeroStage] = useState<'video' | 'text' | 'logo' | 'prompt' | 'showcase' | 'showcase2' | 'showcase3'>('text');
  const [showShowcase, setShowShowcase] = useState(false);
  // Temporary dev replay controls (easy to remove when video animation is finalized)
  const [devPhaseInput, setDevPhaseInput] = useState<number>(1);
  const [replayKey, setReplayKey] = useState(0);

  const handleDevReplay = () => {
    const phaseMap: Record<number, 'text' | 'logo' | 'prompt' | 'showcase' | 'showcase2' | 'showcase3'> = {
      1: 'text',
      2: 'logo',
      3: 'prompt',
      4: 'showcase',
      5: 'showcase2',
      6: 'showcase3',
    };
    const clamped = Math.max(1, Math.min(6, devPhaseInput || 1));
    setDevPhaseInput(clamped);
    setShowShowcase(clamped >= 4);
    setHeroStage(phaseMap[clamped]);
    setReplayKey((k) => k + 1);
  };

  useEffect(() => {
    if (heroStage === 'text') {
      // Immediately advance to Phase 2 (logo) once Phase 1 text finishes vanishing
      const timer = window.setTimeout(() => setHeroStage('logo'), 3650);
      return () => window.clearTimeout(timer);
    }
    if (heroStage === 'logo') {
      // Advance to Phase 3 (sliding prompt box) once Phase 2 logo finishes exiting
      const timer = window.setTimeout(() => setHeroStage('prompt'), 5450);
      return () => window.clearTimeout(timer);
    }
  }, [heroStage, replayKey]);

  return (
    <div className="relative bg-black">
      <SEO
        title="InviSurf - Private Browser with Ghost Windows & Screen Share Protection"
        description="Browse privately during meetings. InviSurf stays hidden from Zoom, Teams, Google Meet, and screen recorders. Enjoy Ghost Windows that stay always on top without stealing focus. Download the free trial."
        schemaType="SoftwareApplication"
      />

      {/* HERO + VIDEO + COMPATIBILITY STRIP (Dark Purple Atmospheric Gradient) */}
      <section className="uizard-hero-bg relative pt-20 sm:pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-x-clip">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 space-y-6"
          >
            <h1 className="font-display text-[2.75rem] sm:text-[4rem] lg:text-[4.5rem] font-medium tracking-[-0.025em] leading-[1.03] uizard-hero-heading">
              Browse invisibly.
              <br />
              Share fearlessly.
            </h1>

            <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
              The private browser that stays completely hidden during Zoom calls, Teams meetings, and screen recordings, plus floating Ghost Windows that stay on top without interrupting your work.
            </p>

            {/* Uizard-style white rounded bar with animated text + flush glossy purple button */}
            <div className="pt-3 max-w-2xl mx-auto">
              <div className="bg-white rounded-[12px] p-1.5 pl-4 sm:pl-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shadow-[0_14px_40px_rgba(100,25,255,0.28)]">
                <TypingPrompt />
                <button
                  type="button"
                  onClick={() => onNavigate('/download')}
                  className="btn-uizard-purple h-[48px] px-6 rounded-[10px] text-[15px] flex-shrink-0"
                >
                  <span>Download Free Trial</span>
                </button>
              </div>
            </div>

            {/* Subtle Trust Line */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-1 text-[13px] text-white/65">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#61b1ff]" strokeWidth={2} />
                <span>No credit card required</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#61b1ff]" strokeWidth={2} />
                <span>Windows &amp; macOS</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#61b1ff]" strokeWidth={2} />
                <span>Private &amp; zero tracking</span>
              </span>
            </div>
          </motion.div>

          {/* DEDICATED VIDEO PLACEHOLDER FRAME (Uizard purple glass frame) */}
          <div className="relative mt-14 max-w-5xl mx-auto">
            {/* Full-bleed vibrant violet curved light sweeps behind the video */}
            <div
              className="hero-video-glow pointer-events-none select-none"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 1440 680"
                preserveAspectRatio="xMidYMin slice"
                className="w-full h-full block"
              >
                <defs>
                  {/* Deep center-top ambient purple wash */}
                  <radialGradient id="heroGlowTopLeft" cx="8%" cy="42%" r="48%">
                    <stop offset="0%" stopColor="#9d5cff" stopOpacity="0.92" />
                    <stop offset="35%" stopColor="#6f25ff" stopOpacity="0.58" />
                    <stop offset="72%" stopColor="#2e0a78" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#090118" stopOpacity="0" />
                  </radialGradient>

                  <radialGradient id="heroGlowRightWing" cx="95%" cy="42%" r="52%">
                    <stop offset="0%" stopColor="#9a56ff" stopOpacity="0.95" />
                    <stop offset="32%" stopColor="#7026ff" stopOpacity="0.72" />
                    <stop offset="68%" stopColor="#3c0e9e" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#090118" stopOpacity="0" />
                  </radialGradient>

                  {/* Left diagonal sweeping curve body */}
                  <linearGradient id="heroLeftSweep" x1="0%" y1="15%" x2="88%" y2="85%">
                    <stop offset="0%" stopColor="#a060ff" stopOpacity="0.95" />
                    <stop offset="28%" stopColor="#7c33ff" stopOpacity="0.88" />
                    <stop offset="65%" stopColor="#4c14bf" stopOpacity="0.48" />
                    <stop offset="100%" stopColor="#0a021a" stopOpacity="0" />
                  </linearGradient>

                  {/* Bright luminous ridge along left diagonal */}
                  <linearGradient id="heroLeftRidge" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c9a8ff" stopOpacity="0.82" />
                    <stop offset="40%" stopColor="#9a5cff" stopOpacity="0.72" />
                    <stop offset="100%" stopColor="#6419ff" stopOpacity="0" />
                  </linearGradient>

                  {/* Soft purple haze above left ridge */}
                  <linearGradient id="heroLeftHaze" x1="0%" y1="0%" x2="80%" y2="100%">
                    <stop offset="0%" stopColor="#8440ff" stopOpacity="0.48" />
                    <stop offset="55%" stopColor="#4e16b8" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#090118" stopOpacity="0" />
                  </linearGradient>

                  {/* Right rising sweeping curve */}
                  <linearGradient id="heroRightSweep" x1="100%" y1="10%" x2="12%" y2="92%">
                    <stop offset="0%" stopColor="#9d5aff" stopOpacity="0.98" />
                    <stop offset="32%" stopColor="#792eff" stopOpacity="0.92" />
                    <stop offset="68%" stopColor="#4611b3" stopOpacity="0.46" />
                    <stop offset="100%" stopColor="#090118" stopOpacity="0" />
                  </linearGradient>

                  <filter id="heroSoftBlur" x="-25%" y="-25%" width="150%" height="150%">
                    <feGaussianBlur stdDeviation="38" />
                  </filter>

                  <filter id="heroRidgeBlur" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="12" />
                  </filter>
                </defs>

                {/* Atmospheric wide blooms on both sides */}
                <rect x="0" y="0" width="1440" height="680" fill="url(#heroGlowTopLeft)" />
                <rect x="0" y="0" width="1440" height="680" fill="url(#heroGlowRightWing)" />

                {/* Left upper diagonal soft haze */}
                <path
                  d="M-60 -20 L520 340 L480 420 L-60 220 Z"
                  fill="url(#heroLeftHaze)"
                  filter="url(#heroSoftBlur)"
                />

                {/* Left vibrant curved wing */}
                <path
                  d="M-40 165 C150 225, 290 295, 505 420 L505 680 L-40 680 Z"
                  fill="url(#heroLeftSweep)"
                />

                {/* Crisp luminous ridge slicing down-right along the left curve */}
                <path
                  d="M-40 160 C150 220, 290 290, 515 418 L470 432 C265 316, 132 246, -40 198 Z"
                  fill="url(#heroLeftRidge)"
                  filter="url(#heroRidgeBlur)"
                />

                {/* Right vibrant curved wing */}
                <path
                  d="M1480 28 C1260 155, 1085 280, 915 445 L915 680 L1480 680 Z"
                  fill="url(#heroRightSweep)"
                  filter="url(#heroSoftBlur)"
                />

                {/* Sharper bright inner core on the right curve */}
                <path
                  d="M1480 95 C1295 205, 1140 320, 980 480 L980 680 L1480 680 Z"
                  fill="url(#heroRightSweep)"
                  opacity="0.78"
                />

                {/* Dark deep-violet center pocket right behind the video top edge */}
                <ellipse
                  cx="720"
                  cy="240"
                  rx="360"
                  ry="200"
                  fill="#0b021d"
                  opacity="0.72"
                  filter="url(#heroSoftBlur)"
                />
              </svg>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              <div className="uizard-video-frame">
                <div className="hero-video-viewport relative aspect-video w-full rounded-[16px] bg-black border border-white/[0.08] overflow-hidden">
                  {/*
                  VIDEO SLOT (temporarily disabled — change initial heroStage back to 'video' to re-enable):
                  {heroStage === 'video' && (
                    <video
                      src="/invisurf-logo-animation.mp4"
                      autoPlay
                      muted
                      playsInline
                      onEnded={() => setHeroStage('text')}
                      className="w-full h-full object-cover"
                    />
                  )}
                */}

                  {heroStage === 'text' && (
                    <div
                      key={`text-${replayKey}`}
                      className="video-reveal-overlay absolute inset-0 bg-black flex items-center justify-center px-6 sm:px-12 overflow-hidden"
                    >
                      <div className="video-reveal-stage relative max-w-5xl mx-auto text-center select-none">
                        <span className="font-display block whitespace-nowrap text-2xl sm:text-4xl lg:text-[3.75rem] font-light tracking-[-0.015em] leading-[1.1]">
                          {Array.from(REVEAL_HEADLINE).map((char, index) => (
                            <span
                              key={`${char}-${index}`}
                              className="video-reveal-char"
                              style={{ '--char-index': index } as React.CSSProperties}
                            >
                              {char === ' ' ? '\u00A0' : char}
                            </span>
                          ))}
                        </span>
                      </div>
                    </div>
                  )}

                  {heroStage === 'logo' && <AnimatedLogoStage key={`logo-${replayKey}`} />}

                  {(showShowcase || heroStage === 'showcase' || heroStage === 'showcase2' || heroStage === 'showcase3') && (
                    <FeatureVideoStage
                      key={`showcase-${replayKey}`}
                      initialPhase={heroStage === 'showcase3' ? 6 : heroStage === 'showcase2' ? 5 : 4}
                    />
                  )}

                  {heroStage === 'prompt' && (
                    <PromptSlideStage
                      key={`prompt-${replayKey}`}
                      onFadeOutStart={() => setShowShowcase(true)}
                      onComplete={() => setHeroStage('showcase')}
                    />
                  )}
                </div>
              </div>

              {/* Temporary dev replay bar — remove once animation is finalized */}
              <div className="mt-3 flex items-center justify-center gap-2 text-xs text-white/70">
                <label htmlFor="dev-phase-input" className="font-medium">
                  Phase
                </label>
                <input
                  id="dev-phase-input"
                  type="number"
                  min={1}
                  max={6}
                  value={devPhaseInput}
                  onChange={(e) => setDevPhaseInput(Number(e.target.value))}
                  className="w-12 h-8 rounded-lg bg-white/[0.06] border border-white/[0.14] text-center text-white font-semibold focus:outline-none focus:border-[#a881fe]"
                />
                <button
                  type="button"
                  onClick={handleDevReplay}
                  className="h-8 px-3 rounded-lg bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.14] text-white font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Replay</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* COMPATIBILITY STRIP (smooth infinite marquee with edge fades) */}
          <div className="mt-16 space-y-6">
            <p className="text-[14px] font-medium text-white/60">
              Stays invisible during screen sharing and recording on the apps you use every day
            </p>
            <div className="marquee-viewport edge-fade-x max-w-5xl mx-auto">
              <div className="marquee-track py-2">
                {[0, 1].map((dupIndex) => (
                  <div
                    key={dupIndex}
                    className="flex items-center flex-shrink-0"
                    aria-hidden={dupIndex === 1 ? 'true' : undefined}
                  >
                    {COMPATIBLE_APPS.map((app) => (
                      <span
                        key={`${dupIndex}-${app}`}
                        className="px-7 sm:px-10 text-white/75 hover:text-white transition-colors duration-200 font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] whitespace-nowrap select-none"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ASYMMETRIC BENTO FEATURE GRID */}
      <BrowserFeatures onNavigate={onNavigate} showHeaderCta />

      {/* TRIAL VS FULL VERSION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/[0.08] max-w-5xl mx-auto">
        <div className="text-center space-y-2.5 mb-12">
          <h2 className="text-3xl sm:text-[2.5rem] font-bold tracking-[-0.03em] text-white">
            Trial vs Full Version
          </h2>
          <p className="text-white/60 text-sm sm:text-base">
            Trial available today for individual evaluation. Full version for teams is coming soon.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="uizard-card-dark p-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white tracking-[-0.02em]">Free Trial Version</h3>
              <p className="text-[14px] text-white/65 leading-relaxed">
                Full invisible browsing and focus-free Ghost Windows on your personal computer. Available on the Download page.
              </p>

              <ul className="space-y-2.5 pt-2 text-[14px] text-white/80">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#61b1ff] flex-shrink-0" strokeWidth={2} />
                  <span>Invisible to Zoom, Teams, Meet &amp; recorders</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#61b1ff] flex-shrink-0" strokeWidth={2} />
                  <span>Always-on-top Ghost Windows</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#61b1ff] flex-shrink-0" strokeWidth={2} />
                  <span>Infinite history, multi-themes &amp; cookie tools</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#61b1ff] flex-shrink-0" strokeWidth={2} />
                  <span>Windows 10/11 &amp; macOS Universal builds</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/download')}
              className="btn-uizard-blue h-[46px] w-full rounded-[10px] text-[15px]"
            >
              <span>Download Free Trial</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="uizard-card-purple p-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-2xl font-bold text-white tracking-[-0.02em]">Full Commercial</h3>
                <span className="text-[11px] font-bold uppercase tracking-wide text-white bg-white/15 border border-white/25 px-2.5 py-0.5 rounded-full">
                  Coming soon
                </span>
              </div>
              <p className="text-[14px] text-white/75 leading-relaxed">
                Designed for teams, advisory firms, and companies requiring centralized management and deployment.
              </p>

              <ul className="space-y-2.5 pt-2 text-[14px] text-white/90">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#d8c7ff] flex-shrink-0" strokeWidth={2} />
                  <span>Central organization and team administration</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#d8c7ff] flex-shrink-0" strokeWidth={2} />
                  <span>Encrypted cross-device bookmark &amp; profile sync</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#d8c7ff] flex-shrink-0" strokeWidth={2} />
                  <span>Enterprise multi-user licensing</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#d8c7ff] flex-shrink-0" strokeWidth={2} />
                  <span>Priority customer support</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="btn-uizard-purple h-[46px] w-full rounded-[10px] text-[15px]"
            >
              <span>Contact About Team Plans</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/[0.08] max-w-3xl mx-auto">
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-3xl sm:text-[2.25rem] font-bold tracking-[-0.03em] text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-white/[0.1] border-y border-white/[0.1]">
          {FAQS.map((faq) => {
            const isOpen = activeFaq === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => {
                    const nextState = isOpen ? null : faq.id;
                    trackEvent('faq_toggle', {
                      faq_id: faq.id,
                      action: isOpen ? 'close' : 'open',
                    });
                    setActiveFaq(nextState);
                  }}
                  className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer group"
                  aria-expanded={isOpen}
                  aria-controls={`${faq.id}-panel`}
                >
                  <span className="text-[15px] sm:text-base font-bold text-white/95 group-hover:text-white transition-colors">
                    {faq.question}
                  </span>
                  <span className="w-7 h-7 rounded-lg bg-white/[0.06] group-hover:bg-[#6419ff]/30 flex items-center justify-center text-white/80 flex-shrink-0 transition-colors">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${faq.id}-panel`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-10 text-[14px] sm:text-[15px] text-white/65 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto mb-8">
        <div className="uizard-card-purple p-10 sm:p-14 text-center space-y-6">
          <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-white">
            Start browsing with confidence
          </h2>
          <p className="text-white/75 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Download the free InviSurf trial for Windows or macOS today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('/download')}
              className="btn-uizard-blue h-[46px] px-7 rounded-[10px] text-[15px] w-full sm:w-auto"
            >
              Download Free Trial
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="h-[46px] px-7 rounded-[10px] bg-white/10 hover:bg-white/15 border border-white/20 text-white text-[15px] font-bold transition-colors cursor-pointer w-full sm:w-auto"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
