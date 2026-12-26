import { useState, useRef } from 'react';
import type React from 'react';

function PictureImage({
  src,
  alt,
  className,
  ...rest
}: React.ImgHTMLAttributes<HTMLImageElement> & { src: string }) {
  const webpSrc = src
    .replace('/Images/Ghost window dark.png', '/Images/Ghost-window-dark.webp')
    .replace('/Images/Ghost window.png', '/Images/Ghost-window.webp')
    .replace(/\.png$/i, '.webp');

  return (
    <picture>
      <source srcSet={webpSrc} type="image/webp" />
      <img src={src} alt={alt} className={className} {...rest} />
    </picture>
  );
}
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
  MoveHorizontal,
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
  previewImage?: {
    light: string;
    dark: string;
    alt: string;
    layout?: 'edge-bleed' | 'full-fade-top' | 'right-fade-left' | 'bottom-blue-fade';
    showHeaderInline?: boolean;
    darkHeightClass?: string;
    lightHeightClass?: string;
  };
  compareImages?: {
    left: string;
    leftLabel: string;
    leftAlt: string;
    right: string;
    rightLabel: string;
    rightAlt: string;
  };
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
    compareImages: {
      left: '/Images/invisurf.png',
      leftLabel: 'You see · InviSurf',
      leftAlt: 'InviSurf browser visible on your screen',
      right: '/Images/chrome.png',
      rightLabel: 'Others see · Meet',
      rightAlt: 'Google Meet screen share showing only Chrome without InviSurf',
    },
  },
  {
    id: 'ghost',
    title: 'Ghost Windows',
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
    previewImage: {
      light: '/Images/Ghost window.png',
      dark: '/Images/Ghost window dark.png',
      alt: 'InviSurf Ghost Window staying always on top without interrupting typing',
    },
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
    previewImage: {
      light: '/Images/history-light.png',
      dark: '/Images/history-dark.png',
      alt: 'InviSurf Infinite History timeline with instant search',
      layout: 'full-fade-top',
      lightHeightClass: 'h-[95.7%]',
    },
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
    previewImage: {
      light: '/Images/cookie-light.png',
      dark: '/Images/cookie-dark.png',
      alt: 'InviSurf simple cookie management and tracker control',
      layout: 'full-fade-top',
      showHeaderInline: true,
      darkHeightClass: 'h-[130%]',
      lightHeightClass: 'h-[130%]',
    },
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
    title: 'Theme Settings',
    tagline: 'Personalize your browser',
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
    previewImage: {
      light: '/Images/theme-light.png',
      dark: '/Images/theme-dark.png',
      alt: 'InviSurf multi-theme customization panel with light, dark, and accent presets',
      layout: 'right-fade-left',
    },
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
    previewImage: {
      light: '/Images/search-engine-light.png',
      dark: '/Images/search-engine-dark.png',
      alt: 'InviSurf multi-search engine settings showing Google, Bing, Brave Search, and DuckDuckGo',
      layout: 'bottom-blue-fade',
    },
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
    previewImage: {
      light: '/Images/lense-light.png',
      dark: '/Images/Lense-dark.png',
      alt: 'InviSurf Visual Lens Search directly on any webpage image',
      layout: 'bottom-blue-fade',
    },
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

function InvisibleCompareSlider({
  left,
  leftLabel,
  leftAlt,
  right,
  rightLabel,
  rightAlt,
}: NonNullable<BentoFeature['compareImages']>) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(10, Math.min(90, next)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(10, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(90, p + 5));
    }
  };

  const feather = 1.6;
  const start = Math.max(0, position - feather);
  const end = Math.min(100, position + feather);
  const leftMask = `linear-gradient(to right, #000 0%, #000 ${start}%, transparent ${end}%, transparent 100%)`;

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Compare what you see with InviSurf versus what others see on screen share"
      aria-valuemin={10}
      aria-valuemax={90}
      aria-valuenow={Math.round(position)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className="relative flex-1 min-h-[260px] sm:min-h-[300px] w-full overflow-hidden rounded-tl-2xl border-t border-l border-white/[0.12] bg-black/50 shadow-[0_12px_32px_rgba(15,23,42,0.14)] select-none touch-none cursor-ew-resize group focus-visible:outline-2 focus-visible:outline-[#a881fe]"
    >
      {/* Base right image: what others see (1.5x scale, top-left pinned, bleeding off right & bottom) */}
      <PictureImage
        src={right}
        alt={rightAlt}
        draggable={false}
        loading="lazy"
        className="absolute top-0 left-0 w-[150%] max-w-none h-auto block pointer-events-none"
      />

      {/* Overlapping left image wrapped in a 100%-wide layer so the mask aligns exactly to the border */}
      <div
        aria-hidden="true"
        style={{
          WebkitMaskImage: leftMask,
          maskImage: leftMask,
        }}
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <PictureImage
          src={left}
          alt={leftAlt}
          draggable={false}
          loading="lazy"
          className="absolute top-0 left-0 w-[150%] max-w-none h-auto block pointer-events-none"
        />
      </div>

      {/* Frosted fold depth shadow on both sides */}
      <div
        aria-hidden="true"
        style={{ left: `${position}%`, transform: 'translateX(-100%)' }}
        className="absolute inset-y-0 w-10 pointer-events-none bg-gradient-to-l from-black/45 via-black/15 to-transparent"
      />
      <div
        aria-hidden="true"
        style={{ left: `${position}%` }}
        className="absolute inset-y-0 w-10 pointer-events-none bg-gradient-to-r from-black/45 via-black/15 to-transparent"
      />

      {/* Tight frosted blur fold seam */}
      <div
        aria-hidden="true"
        style={{
          left: `${position}%`,
          transform: 'translateX(-50%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, #000 35%, #000 65%, transparent 100%)',
          maskImage:
            'linear-gradient(to right, transparent 0%, #000 35%, #000 65%, transparent 100%)',
        }}
        className="absolute inset-y-0 w-6 pointer-events-none backdrop-blur-[10px]"
      />

      {/* Crisp luminous hairline along the fold */}
      <div
        aria-hidden="true"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
        className="absolute inset-y-0 w-[2px] pointer-events-none bg-gradient-to-b from-white/30 via-white/90 to-white/30 shadow-[0_0_12px_rgba(168,129,254,0.65)]"
      />

      {/* Draggable central knob (kept comfortably inside the card) */}
      <div
        aria-hidden="true"
        style={{ left: `${position}%`, transform: 'translate(-50%, -50%)' }}
        className="absolute top-1/2 w-10 h-10 rounded-full bg-white text-[#18181b] border border-white/90 shadow-[0_8px_24px_rgba(0,0,0,0.45),0_0_0_4px_rgba(100,25,255,0.28)] flex items-center justify-center pointer-events-none transition-transform duration-150 group-hover:scale-105 group-active:scale-95"
      >
        <MoveHorizontal className="w-4 h-4" strokeWidth={2.2} />
      </div>

      {/* Vertical text labels hugging the slider's white border (no background) */}
      <span
        aria-hidden="true"
        style={{
          left: `${position}%`,
          transform: 'translateX(calc(-100% - 4px)) rotate(180deg)',
          writingMode: 'vertical-rl',
          textShadow: '0 1px 6px rgba(0, 0, 0, 0.85)',
        }}
        className="pointer-events-none absolute top-3 text-[9.5px] font-light tracking-[0.1em] uppercase text-[#f8fafc]/90 whitespace-nowrap"
      >
        {leftLabel}
      </span>
      <span
        aria-hidden="true"
        style={{
          left: `${position}%`,
          transform: 'translateX(4px)',
          writingMode: 'vertical-rl',
          textShadow: '0 1px 6px rgba(0, 0, 0, 0.85)',
        }}
        className="pointer-events-none absolute bottom-3 text-[9.5px] font-light tracking-[0.1em] uppercase text-[#f8fafc]/90 whitespace-nowrap"
      >
        {rightLabel}
      </span>
    </div>
  );
}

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
        <h2 className="text-[1.65rem] sm:text-[2.65rem] font-bold tracking-[-0.03em] leading-[1.15] uizard-purple-heading">
          Everything you need in a modern browser
        </h2>

        <p className="text-white/65 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Invisible windows and focus-free Ghost Windows paired with the speed and everyday conveniences you already know.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter browser features"
        className="grid grid-cols-2 sm:inline-flex sm:items-center sm:justify-center gap-1 sm:gap-1.5 mb-12 p-1.5 rounded-xl bg-[#070709] border border-white/[0.1] w-full max-w-sm sm:max-w-none sm:w-fit mx-auto"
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
              className={`relative px-2.5 sm:px-4 py-2 rounded-lg text-[12px] sm:text-[13px] font-semibold text-center whitespace-nowrap transition-colors duration-150 cursor-pointer ${isActive ? 'text-white' : 'text-white/60 hover:text-white'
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
                className={`${cardSpan} ${isPurple ? 'uizard-card-purple' : 'uizard-card-dark'
                  } ${feat.id === 'incognito' ? 'uizard-card-gradient-purple' : ''} ${feat.previewImage?.layout === 'full-fade-top' ||
                    feat.previewImage?.layout === 'bottom-blue-fade'
                    ? 'pt-7 sm:pt-8 px-0 pb-0 flex flex-col justify-between gap-6'
                    : feat.previewImage?.layout === 'right-fade-left'
                      ? 'p-0 flex flex-col sm:flex-row items-stretch'
                      : feat.previewImage || feat.compareImages
                        ? 'pt-7 sm:pt-8 pl-7 sm:pl-8 pr-0 pb-0 flex flex-col justify-between gap-6'
                        : 'p-7 sm:p-8 flex flex-col justify-between gap-6'
                  }`}
              >
                {feat.compareImages ? (
                  <>
                    <div className="space-y-2.5 pr-7 sm:pr-8">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center border flex-shrink-0 ${isPurple
                            ? 'bg-white/10 border-white/20 text-white'
                            : 'bg-[#6419ff]/15 border-[#a881fe]/30 text-[#c7afff]'
                            }`}
                        >
                          <Icon className="w-5 h-5" strokeWidth={1.85} />
                        </div>
                        <h3 className="text-[18px] sm:text-[22px] lg:text-[24px] font-bold text-white tracking-[-0.02em] leading-[1.25]">
                          {feat.title}
                        </h3>
                      </div>

                      <p className="text-[14px] sm:text-[15px] text-white/70 leading-relaxed">
                        {feat.description}
                      </p>
                    </div>

                    <InvisibleCompareSlider {...feat.compareImages} />
                  </>
                ) : feat.previewImage ? (
                  feat.previewImage.layout === 'right-fade-left' ? (
                    <>
                      <div aria-hidden="true" className="uizard-card-center-blob" />
                      <div className="relative z-10 flex flex-col justify-between gap-5 p-7 sm:p-8 sm:pr-4 sm:w-[48%] flex-shrink-0">
                        <div className="space-y-3">
                          <div className="flex items-center gap-3.5">
                            <div
                              className={`w-10 h-10 rounded-xl flex items-center justify-center border flex-shrink-0 ${isPurple
                                  ? 'bg-white/10 border-white/20 text-white'
                                  : 'bg-[#6419ff]/15 border-[#a881fe]/30 text-[#c7afff]'
                                }`}
                            >
                              <Icon className="w-5 h-5" strokeWidth={1.85} />
                            </div>
                            <div className="flex flex-col min-w-0">
                              <h3 className="text-[18px] sm:text-[22px] lg:text-[24px] font-bold text-white tracking-[-0.02em] leading-[1.25]">
                                {feat.title}
                              </h3>
                              <p
                                className={`text-[13px] font-semibold leading-snug ${isPurple ? 'text-white/85' : 'text-[#a881fe]'
                                  }`}
                              >
                                {feat.tagline}
                              </p>
                            </div>
                          </div>
                          <p className="text-[14px] sm:text-[15px] text-white/75 leading-relaxed">
                            {feat.description}
                          </p>
                        </div>

                        <ul className="space-y-2 pt-4 border-t border-white/[0.1]">
                          {feat.highlights.map((h) => (
                            <li key={h} className="flex items-center gap-2.5 text-[13px] text-white/85">
                              <CheckCircle2 className="w-4 h-4 text-[#61b1ff] flex-shrink-0" strokeWidth={2} />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div
                        style={{
                          WebkitMaskImage:
                            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 10%, #000 24%, #000 100%)',
                          maskImage:
                            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 10%, #000 24%, #000 100%)',
                        }}
                        className="relative flex-1 min-h-[260px] sm:min-h-[320px] w-full overflow-hidden"
                      >
                        <PictureImage
                          src={feat.previewImage.dark}
                          alt={feat.previewImage.alt}
                          loading="lazy"
                          className="theme-img-dark absolute top-0 right-0 w-[108%] max-w-none h-auto block"
                        />
                        <PictureImage
                          src={feat.previewImage.light}
                          alt={feat.previewImage.alt}
                          loading="lazy"
                          className="theme-img-light absolute top-0 right-0 w-[108%] max-w-none h-auto block"
                        />
                      </div>
                    </>
                  ) : feat.previewImage.layout === 'bottom-blue-fade' ? (
                    <>
                      <div className="space-y-3 px-7 sm:px-8">
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center border flex-shrink-0 ${
                              isPurple
                                ? 'bg-white/10 border-white/20 text-white'
                                : 'bg-[#6419ff]/15 border-[#a881fe]/30 text-[#c7afff]'
                            }`}
                          >
                            <Icon className="w-5 h-5" strokeWidth={1.85} />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <h3 className="text-[18px] sm:text-[22px] lg:text-[24px] font-bold text-white tracking-[-0.02em] leading-[1.25]">
                              {feat.title}
                            </h3>
                            <p
                              className={`text-[13px] font-semibold leading-snug ${
                                isPurple ? 'text-white/85' : 'text-[#a881fe]'
                              }`}
                            >
                              {feat.tagline}
                            </p>
                          </div>
                        </div>
                        <p className="text-[14px] sm:text-[15px] text-white/75 leading-relaxed">
                          {feat.description}
                        </p>
                      </div>

                      <div className="relative flex-1 min-h-[220px] sm:min-h-[260px] w-full overflow-hidden">
                        <PictureImage
                          src={feat.previewImage.dark}
                          alt={feat.previewImage.alt}
                          loading="lazy"
                          className="theme-img-dark absolute top-0 left-1/2 -translate-x-1/2 w-[130%] max-w-none h-auto block"
                          style={{
                            WebkitMaskImage:
                              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 12%, #000 28%, #000 100%)',
                            maskImage:
                              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 12%, #000 28%, #000 100%)',
                          }}
                        />
                        <PictureImage
                          src={feat.previewImage.light}
                          alt={feat.previewImage.alt}
                          loading="lazy"
                          className="theme-img-light absolute top-0 left-1/2 -translate-x-1/2 w-[130%] max-w-none h-auto block"
                          style={{
                            WebkitMaskImage:
                              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 14%, #000 32%, #000 100%)',
                            maskImage:
                              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 14%, #000 32%, #000 100%)',
                          }}
                        />
                      </div>
                    </>
                  ) : feat.previewImage.layout === 'full-fade-top' ? (
                    <>
                      <div className="space-y-3 px-7 sm:px-8">
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center border flex-shrink-0 ${isPurple
                              ? 'bg-white/10 border-white/20 text-white'
                              : 'bg-[#6419ff]/15 border-[#a881fe]/30 text-[#c7afff]'
                              }`}
                          >
                            <Icon className="w-5 h-5" strokeWidth={1.85} />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <h3 className="text-[18px] sm:text-[22px] lg:text-[24px] font-bold text-white tracking-[-0.02em] leading-[1.25]">
                              {feat.title}
                            </h3>
                            <p
                              className={`text-[13px] font-semibold leading-snug ${isPurple ? 'text-white/85' : 'text-[#a881fe]'
                                }`}
                            >
                              {feat.tagline}
                            </p>
                          </div>
                        </div>
                        <p className="text-[14px] sm:text-[15px] text-white/75 leading-relaxed">
                          {feat.description}
                        </p>
                      </div>

                      <div
                        style={{
                          WebkitMaskImage:
                            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 14%, #000 30%, #000 100%)',
                          maskImage:
                            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 14%, #000 30%, #000 100%)',
                        }}
                        className="relative flex-1 min-h-[220px] sm:min-h-[250px] w-full overflow-hidden"
                      >
                        <PictureImage
                          src={feat.previewImage.dark}
                          alt={feat.previewImage.alt}
                          loading="lazy"
                          className={`theme-img-dark absolute left-0 -bottom-[4%] ${feat.previewImage.darkHeightClass ?? 'h-[112%]'
                            } w-auto max-w-none block`}
                        />
                        <PictureImage
                          src={feat.previewImage.light}
                          alt={feat.previewImage.alt}
                          loading="lazy"
                          className={`theme-img-light absolute left-0 -bottom-[4%] ${feat.previewImage.lightHeightClass ?? 'h-[112%]'
                            } w-auto max-w-none block`}
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="space-y-3 pr-7 sm:pr-8">
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center border flex-shrink-0 ${isPurple
                              ? 'bg-white/10 border-white/20 text-white'
                              : 'bg-[#6419ff]/15 border-[#a881fe]/30 text-[#c7afff]'
                              }`}
                          >
                            <Icon className="w-5 h-5" strokeWidth={1.85} />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <h3 className="text-[18px] sm:text-[22px] lg:text-[24px] font-bold text-white tracking-[-0.02em] leading-[1.25]">
                              {feat.title}
                            </h3>
                            <p
                              className={`text-[13px] font-semibold leading-snug ${isPurple ? 'text-white/85' : 'text-[#a881fe]'
                                }`}
                            >
                              {feat.tagline}
                            </p>
                          </div>
                        </div>
                        <p className="text-[14px] sm:text-[15px] text-white/75 leading-relaxed">
                          {feat.description}
                        </p>
                      </div>

                      <div className="relative flex-1 min-h-[240px] sm:min-h-[270px] w-full overflow-hidden rounded-tl-2xl border-t border-l border-white/[0.12] bg-black/45 shadow-[0_12px_32px_rgba(15,23,42,0.14)]">
                        <PictureImage
                          src={feat.previewImage.dark}
                          alt={feat.previewImage.alt}
                          loading="lazy"
                          className="theme-img-dark absolute top-0 left-0 w-[118%] max-w-none h-auto block"
                        />
                        <PictureImage
                          src={feat.previewImage.light}
                          alt={feat.previewImage.alt}
                          loading="lazy"
                          className="theme-img-light absolute top-0 left-0 w-[118%] max-w-none h-auto block"
                        />
                      </div>
                    </>
                  )
                ) : (
                  <>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center border flex-shrink-0 ${isPurple
                            ? 'bg-white/10 border-white/20 text-white'
                            : 'bg-[#6419ff]/15 border-[#a881fe]/30 text-[#c7afff]'
                            }`}
                        >
                          <Icon className="w-5 h-5" strokeWidth={1.85} />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <h3 className="text-[18px] sm:text-[22px] lg:text-[24px] font-bold text-white tracking-[-0.02em] leading-[1.25]">
                            {feat.title}
                          </h3>
                          <p
                            className={`text-[13px] font-semibold leading-snug ${isPurple ? 'text-white/85' : 'text-[#a881fe]'
                              }`}
                          >
                            {feat.tagline}
                          </p>
                        </div>
                      </div>

                      <p className="text-[14px] sm:text-[15px] text-white/70 leading-relaxed">
                        {feat.description}
                      </p>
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
                  </>
                )}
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
