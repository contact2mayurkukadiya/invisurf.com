import { useState } from 'react';
import {
  EyeOff,
  Layers,
  History,
  Palette,
  Cookie,
  ShieldCheck,
  Search,
  Scan,
  Bookmark,
  Pin,
  Move,
  CheckCircle2,
  ArrowRight,
  Monitor,
  Laptop,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { trackEvent } from '../analytics';

type FeatureCategory = 'all' | 'flagship' | 'productivity' | 'privacy';

const FILTER_TABS: { id: FeatureCategory; label: string }[] = [
  { id: 'all', label: 'All Features' },
  { id: 'flagship', label: 'Flagship' },
  { id: 'privacy', label: 'Privacy & Security' },
  { id: 'productivity', label: 'Productivity' },
];

interface BentoFeature {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  category: Exclude<FeatureCategory, 'all'>;
  isStar: boolean;
  icon: typeof EyeOff;
  variant: 'purple' | 'dark';
  spanClass: string;
  noteTitle: string;
  noteBody: string;
}

const BENTO_FEATURES: BentoFeature[] = [
  {
    id: 'invisible',
    title: 'Invisible to Other Apps',
    tagline: 'Private during calls and screen recording',
    description:
      'Your browser stays completely hidden from Zoom, Microsoft Teams, Google Meet, screen recording software, and desktop grabbers. Browse normally while others only see your clean desktop.',
    highlights: [
      'Hidden from Zoom, Teams & Google Meet',
      'Hidden from screen recorders & screenshot tools',
      'No accidental leaks of private tabs or passwords',
    ],
    category: 'flagship',
    isStar: true,
    icon: EyeOff,
    variant: 'purple',
    spanClass: 'lg:col-span-7',
    noteTitle: 'Screen Sharing Protection',
    noteBody: 'When sharing your screen in meetings, InviSurf simply does not appear in the video feed.',
  },
  {
    id: 'ghost',
    title: 'Ghost Windows (Always on Top)',
    tagline: 'Stays on top without interrupting typing',
    description:
      'Float research, meeting notes, or reference sheets over your work without stealing mouse or keyboard focus from Word, Excel, or PowerPoint.',
    highlights: [
      'Stays pinned on top of all windows',
      'Never steals mouse or keyboard focus',
      'Type uninterrupted without switching apps',
    ],
    category: 'flagship',
    isStar: true,
    icon: Layers,
    variant: 'dark',
    spanClass: 'lg:col-span-5',
    noteTitle: 'Float & Reference',
    noteBody: 'Keep notes in view while actively working in your main app.',
  },
  {
    id: 'history',
    title: 'Infinite History',
    tagline: 'Find any page you visited instantly',
    description:
      'Unlimited timeline storage with instant keyword search so you can rediscover any past tab, paper, or article in seconds.',
    highlights: [
      'Unlimited timeline storage',
      'Instant search by title or keywords',
      'Organized by date and frequency',
    ],
    category: 'productivity',
    isStar: false,
    icon: History,
    variant: 'dark',
    spanClass: 'lg:col-span-5',
    noteTitle: 'Instant Search',
    noteBody: 'Jump back to any webpage from days or months ago.',
  },
  {
    id: 'cookies',
    title: 'Simple Cookie Management',
    tagline: 'Total control over site data & trackers',
    description:
      'Inspect cookies left by websites, clear site data with one click, and stop unwanted third-party trackers from following you across the web.',
    highlights: [
      'One-click cookie cleanup for any website',
      'Block third-party tracking cookies',
      'View stored site data simply',
    ],
    category: 'privacy',
    isStar: false,
    icon: Cookie,
    variant: 'dark',
    spanClass: 'lg:col-span-7',
    noteTitle: 'Control Your Footprint',
    noteBody: 'Clear cookies and tracking files anytime with one click.',
  },
  {
    id: 'incognito',
    title: 'Incognito Windows',
    tagline: 'Zero trace browsing whenever you need it',
    description:
      'Open an isolated session for private searches, banking, or shopping. Close the window and all cookies, temp files, and history disappear automatically.',
    highlights: [
      'Leaves zero history or cache on your device',
      'Separate isolated session from normal tabs',
      'Closes cleanly with one shortcut',
    ],
    category: 'privacy',
    isStar: false,
    icon: ShieldCheck,
    variant: 'dark',
    spanClass: 'lg:col-span-6',
    noteTitle: 'Ephemeral Sessions',
    noteBody: 'Close the window and session data is gone instantly.',
  },
  {
    id: 'themes',
    title: 'Multi-Theme Settings',
    tagline: 'Personalize your browser appearance',
    description:
      'Switch between dark mode, crisp light mode, and custom accent themes to reduce eye fatigue during late nights and match your desktop setup.',
    highlights: [
      'Dark mode and clean light mode',
      'Custom accent color highlights',
      'Comfortable day and night reading',
    ],
    category: 'productivity',
    isStar: false,
    icon: Palette,
    variant: 'purple',
    spanClass: 'lg:col-span-6',
    noteTitle: 'Built for Comfort',
    noteBody: 'Tailor tab headers, borders, and reading contrast.',
  },
  {
    id: 'multisearch',
    title: 'Multi-Search Engine Support',
    tagline: 'Choose your favorite way to explore the web',
    description:
      'Easily switch between Google, DuckDuckGo, Bing, Brave, Ecosia, and other providers right from the address bar with one click.',
    highlights: [
      'Google, DuckDuckGo, Bing, Brave & Ecosia',
      'Instant switching with shortcuts',
      'Clean address bar with smart suggestions',
    ],
    category: 'productivity',
    isStar: false,
    icon: Search,
    variant: 'dark',
    spanClass: 'lg:col-span-6',
    noteTitle: 'Search Your Way',
    noteBody: 'Pick the search engine that respects your preferences.',
  },
  {
    id: 'lens',
    title: 'Visual Lens Search',
    tagline: 'Search with images directly on any page',
    description:
      'Right-click or drag any image to run an instant visual search across the web for similar photos, product sources, and related articles.',
    highlights: [
      'Right-click any photo to search visually',
      'Identify objects, products, and landmarks',
      'Find higher-resolution original pages',
    ],
    category: 'productivity',
    isStar: false,
    icon: Scan,
    variant: 'dark',
    spanClass: 'lg:col-span-6',
    noteTitle: 'Visual Discovery',
    noteBody: 'Explore what you see without typing long queries.',
  },
];

const STANDARD_ESSENTIALS = [
  { name: 'Smooth Tab Dragging', desc: 'Reorder, tear off, or combine tabs seamlessly', icon: Move },
  { name: 'Tab Pinning', desc: 'Keep your most important web apps locked and tidy', icon: Pin },
  { name: 'Smart Bookmarks Bar', desc: 'Organize favorite links into folders with quick access', icon: Bookmark },
  { name: 'Fast Downloads Hub', desc: 'Pause, resume, and locate downloaded files instantly', icon: ArrowRight },
  { name: 'Zoom & Font Scaling', desc: 'Make web text as large or comfortable as you need', icon: Monitor },
  { name: 'Keyboard Shortcuts', desc: 'Standard familiar hotkeys for rapid browsing', icon: Laptop },
];

interface BrowserFeaturesProps {
  onNavigate?: (path: string) => void;
  showHeaderCta?: boolean;
}

export default function BrowserFeatures({ onNavigate, showHeaderCta = true }: BrowserFeaturesProps) {
  const [activeTab, setActiveTab] = useState<FeatureCategory>('all');

  const filteredFeatures =
    activeTab === 'all'
      ? BENTO_FEATURES
      : BENTO_FEATURES.filter((f) => f.category === activeTab || (activeTab === 'flagship' && f.isStar));

  return (
    <section className="w-full py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative bg-black" id="features">
      {/* Centered Uizard Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-5 mb-12">
        <div className="uizard-eyebrow-pill mx-auto">
          <Sparkles className="w-3.5 h-3.5 text-[#a881fe]" />
          <span>Built for private presentations</span>
        </div>

        <h2 className="text-3xl sm:text-[2.65rem] font-bold tracking-[-0.03em] leading-[1.15] uizard-purple-heading">
          Everything you need in a modern browser
        </h2>

        <p className="text-white/65 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Invisible windows and focus-free Ghost Windows paired with the speed and everyday conveniences you already know.
        </p>

        {showHeaderCta && onNavigate && (
          <div className="pt-1">
            <button
              type="button"
              onClick={() => onNavigate('/download')}
              className="btn-uizard-purple h-[46px] px-6 rounded-[10px] text-[15px]"
            >
              <span>Download Free Trial</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter browser features"
        className="flex flex-wrap items-center justify-center gap-1.5 mb-12 p-1.5 rounded-xl bg-[#070709] border border-white/[0.1] w-fit mx-auto"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                trackEvent('feature_filter', {
                  category: tab.id,
                  page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
                });
                setActiveTab(tab.id);
              }}
              className={`relative px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors duration-150 cursor-pointer ${
                isActive ? 'text-white' : 'text-white/60 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="features-tab-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-lg bg-[#6419ff]/80 border border-[#a881fe]/40"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3-Row Asymmetric Bento Grid (Row 1: 7/5 purple+dark, Row 2: 5/7 dark+dark, Row 3: 6/6 dark+purple) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <AnimatePresence mode="popLayout">
          {filteredFeatures.map((feat) => {
            const Icon = feat.icon;
            const isPurple = feat.variant === 'purple';
            const cardSpan = activeTab === 'all' ? feat.spanClass : 'lg:col-span-6';

            return (
              <motion.article
                key={`${activeTab}-${feat.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className={`${cardSpan} ${
                  isPurple ? 'uizard-card-purple' : 'uizard-card-dark'
                } p-7 sm:p-8 flex flex-col justify-between gap-6`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center border ${
                        isPurple
                          ? 'bg-white/10 border-white/20 text-white'
                          : 'bg-[#6419ff]/15 border-[#a881fe]/30 text-[#c7afff]'
                      }`}
                    >
                      <Icon className="w-5 h-5" strokeWidth={1.85} />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-[22px] sm:text-[24px] font-bold text-white tracking-[-0.02em] leading-[1.3]">
                      {feat.title}
                    </h3>
                    <p
                      className={`text-[13px] font-semibold ${
                        isPurple ? 'text-white/85' : 'text-[#a881fe]'
                      }`}
                    >
                      {feat.tagline}
                    </p>
                    <p className="text-[14px] sm:text-[15px] text-white/70 leading-relaxed pt-1">
                      {feat.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <ul className="space-y-2 pt-4 border-t border-white/[0.1]">
                    {feat.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2.5 text-[13px] text-white/85">
                        <CheckCircle2 className="w-4 h-4 text-[#61b1ff] flex-shrink-0" strokeWidth={2} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="rounded-xl bg-black/45 border border-white/[0.1] px-4 py-3 text-[12px]">
                    <span className="font-bold text-white">{feat.noteTitle}: </span>
                    <span className="text-white/65">{feat.noteBody}</span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Everyday Browser Essentials */}
      <div className="mt-20 uizard-card-dark p-7 sm:p-10 space-y-8">
        <div className="max-w-xl mx-auto text-center space-y-2">
          <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-[-0.02em]">
            All the familiar tools you expect
          </h3>
          <p className="text-sm sm:text-[15px] text-white/60 leading-relaxed">
            InviSurf feels natural from the first click, with zero learning curve for daily browsing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7">
          {STANDARD_ESSENTIALS.map((item) => {
            const ItemIcon = item.icon;
            return (
              <div key={item.name} className="flex items-start gap-3.5 group">
                <div className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/[0.12] group-hover:border-[#a881fe]/40 flex items-center justify-center text-[#c7afff] flex-shrink-0 transition-colors duration-200">
                  <ItemIcon className="w-4 h-4" strokeWidth={1.8} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-white">{item.name}</h4>
                  <p className="text-[13px] text-white/60 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
