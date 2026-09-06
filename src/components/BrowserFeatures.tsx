import React, { useState } from 'react';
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
  Sparkles,
  ArrowRight,
  Monitor,
  Laptop
} from 'lucide-react';

export default function BrowserFeatures() {
  const [activeTab, setActiveTab] = useState<'all' | 'flagship' | 'productivity' | 'privacy'>('all');

  const mainFeatures = [
    {
      id: 'invisible',
      title: 'Invisible to Other Apps',
      badge: 'Main Feature',
      isStar: true,
      category: 'flagship',
      icon: EyeOff,
      color: 'from-purple-500 to-indigo-500',
      tagline: 'Private during calls and screen recording',
      description: 'Your browser stays completely hidden from Zoom, Microsoft Teams, Google Meet, screen recording software, and desktop grabbers. You browse normally on your monitor, while others simply see your clean desktop wallpaper.',
      highlights: [
        'Hidden from Zoom, Teams & Google Meet',
        'Hidden from screen recorders & screenshot tools',
        'No accidental leaks of private tabs or passwords'
      ],
      previewContent: {
        heading: 'Screen Sharing Protection',
        note: 'When sharing your screen during meetings, InviSurf simply does not appear in the video feed.'
      }
    },
    {
      id: 'ghost',
      title: 'Ghost Windows (Always on Top)',
      badge: 'Main Feature',
      isStar: true,
      category: 'flagship',
      icon: Layers,
      color: 'from-violet-500 to-purple-600',
      tagline: 'Stays on top without interrupting your typing',
      description: 'Ghost windows float over your work without stealing focus. Keep research, meeting notes, or cheat-sheets visible on screen while you type uninterrupted in Word, Excel, PowerPoint, or any other app.',
      highlights: [
        'Stays pinned on top of all other windows',
        'Accessible without stealing mouse or keyboard focus',
        'Type in your main app without window switching'
      ],
      previewContent: {
        heading: 'Float & Reference Effortlessly',
        note: 'Never toggle between apps again. Your notes stay in view while you work.'
      }
    },
    {
      id: 'history',
      title: 'Infinite History',
      badge: 'Popular',
      isStar: false,
      category: 'productivity',
      icon: History,
      color: 'from-blue-500 to-purple-500',
      tagline: 'Find any page you visited instantly',
      description: 'Never lose an article, research paper, or product again. Infinite history saves your browsing timeline with fast, instant keyword search so you can rediscover any past tab in seconds.',
      highlights: [
        'Unlimited timeline storage',
        'Instant search by title or keywords',
        'Organized by date and frequency'
      ],
      previewContent: {
        heading: 'Lightning History Search',
        note: 'Type a keyword to jump back to any webpage from days or months ago.'
      }
    },
    {
      id: 'themes',
      title: 'Multi-Theme Settings',
      badge: 'Customizable',
      isStar: false,
      category: 'productivity',
      icon: Palette,
      color: 'from-fuchsia-500 to-purple-500',
      tagline: 'Personalize your browser appearance',
      description: 'Switch easily between Elegant Dark mode, Crisp Light mode, and custom accent themes. Tailor the colors to match your mood, reduce eye fatigue during late nights, and complement your desktop setup.',
      highlights: [
        'Sleek Dark Mode and clean Light Mode',
        'Custom accent color highlights',
        'Gentle on your eyes day and night'
      ],
      previewContent: {
        heading: 'Themes for Every Setup',
        note: 'Personalize tab headers, window borders, and reading comfort.'
      }
    },
    {
      id: 'cookies',
      title: 'Simple Cookie Management',
      badge: 'Privacy',
      isStar: false,
      category: 'privacy',
      icon: Cookie,
      color: 'from-amber-500 to-purple-500',
      tagline: 'Total control over site data & trackers',
      description: 'Keep your browser clean and fast. Easily view cookies left by websites, clear site data with a single click, and stop unwanted web trackers from following you across the internet.',
      highlights: [
        'One-click cookie cleanup for any website',
        'Block third-party tracking cookies',
        'View stored site data simply'
      ],
      previewContent: {
        heading: 'Control Your Data Footprint',
        note: 'Clear site cookies and tracking files anytime with one simple click.'
      }
    },
    {
      id: 'incognito',
      title: 'Incognito Windows',
      badge: 'Privacy',
      isStar: false,
      category: 'privacy',
      icon: ShieldCheck,
      color: 'from-emerald-500 to-teal-500',
      tagline: 'Zero trace browsing whenever you need it',
      description: 'Open a fresh incognito window for quick private searches, personal banking, or shopping. As soon as you close the window, all session cookies, temporary files, and search history automatically disappear from your computer.',
      highlights: [
        'Leaves zero history or cache on your device',
        'Separate isolated session from your normal tabs',
        'Closes cleanly with one shortcut'
      ],
      previewContent: {
        heading: 'Ephemeral Browsing Sessions',
        note: 'Close the window and everything from that session is gone instantly.'
      }
    },
    {
      id: 'multisearch',
      title: 'Multi-Search Engine Support',
      badge: 'Search',
      isStar: false,
      category: 'productivity',
      icon: Search,
      color: 'from-indigo-500 to-cyan-500',
      tagline: 'Choose your favorite way to explore the web',
      description: 'Easily switch between Google, DuckDuckGo, Bing, Brave, Ecosia, and other top search providers. Choose your default search engine with one click right from the address bar.',
      highlights: [
        'Support for Google, DuckDuckGo, Bing, Brave & Ecosia',
        'Switch search engines instantly with shortcuts',
        'Clean address bar with smart suggestions'
      ],
      previewContent: {
        heading: 'Search Your Way',
        note: 'Pick the search engine that respects your preferences.'
      }
    },
    {
      id: 'lens',
      title: 'Visual Lens Search',
      badge: 'Smart Tool',
      isStar: false,
      category: 'productivity',
      icon: Scan,
      color: 'from-purple-500 to-pink-500',
      tagline: 'Search with images directly on any page',
      description: 'Found a picture or chart you want to know more about? Simply right-click or drag any image to run an instant visual search across the web to find similar photos, product sources, and related articles.',
      highlights: [
        'Right-click any web photo to search visually',
        'Identify objects, products, and landmarks',
        'Find higher-resolution sources and original pages'
      ],
      previewContent: {
        heading: 'Discover More With Visual Search',
        note: 'Explore what you see without typing long search descriptions.'
      }
    }
  ];

  const standardEssentials = [
    { name: 'Smooth Tab Dragging', desc: 'Reorder, tear off, or combine tabs seamlessly', icon: Move },
    { name: 'Tab Pinning', desc: 'Keep your most important web apps locked and tidy', icon: Pin },
    { name: 'Smart Bookmarks Bar', desc: 'Organize favorite links into folders with quick access', icon: Bookmark },
    { name: 'Fast Downloads Hub', desc: 'Pause, resume, and locate downloaded files instantly', icon: ArrowRight },
    { name: 'Zoom & Font Scaling', desc: 'Make web text as large or comfortable as you need', icon: Monitor },
    { name: 'Keyboard Shortcuts', desc: 'Standard familiar hotkeys for rapid browsing', icon: Laptop },
  ];

  const filteredFeatures = activeTab === 'all' 
    ? mainFeatures 
    : mainFeatures.filter(f => f.category === activeTab || (activeTab === 'flagship' && f.isStar));

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans relative" id="features">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Everything You Need in a Modern Browser
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
          InviSurf gives you groundbreaking privacy with invisible windows and always-on-top ghost windows, plus all the everyday speed and conveniences of a premium browser.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
            activeTab === 'all'
              ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-500/20'
              : 'bg-[#111111] text-zinc-400 border-white/10 hover:border-white/20 hover:text-white'
          }`}
        >
          All Features
        </button>
        <button
          onClick={() => setActiveTab('flagship')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
            activeTab === 'flagship'
              ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-500/20'
              : 'bg-[#111111] text-zinc-400 border-white/10 hover:border-white/20 hover:text-white'
          }`}
        >
          Main Features (Invisible & Ghost)
        </button>
        <button
          onClick={() => setActiveTab('privacy')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
            activeTab === 'privacy'
              ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-500/20'
              : 'bg-[#111111] text-zinc-400 border-white/10 hover:border-white/20 hover:text-white'
          }`}
        >
          Privacy & Security
        </button>
        <button
          onClick={() => setActiveTab('productivity')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
            activeTab === 'productivity'
              ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-500/20'
              : 'bg-[#111111] text-zinc-400 border-white/10 hover:border-white/20 hover:text-white'
          }`}
        >
          Productivity & Search
        </button>
      </div>

      {/* Grid of Main Features with Slow Turtle-Pace Circular Gradient Border */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {filteredFeatures.map((feat) => {
          const Icon = feat.icon;
          return (
            <div 
              key={feat.id}
              className="turtle-border-container flex flex-col h-full group"
            >
              <div className="turtle-border-inner p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  {/* Card top: Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${feat.color} text-white shadow-md`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2 mb-6">
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {feat.title}
                    </h3>
                    <p className="text-xs font-medium text-purple-400">
                      {feat.tagline}
                    </p>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed pt-1">
                      {feat.description}
                    </p>
                  </div>

                  {/* Bullet highlights */}
                  <div className="pt-4 border-t border-white/5 space-y-2 mb-5">
                    {feat.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Practical note */}
                <div className="p-3.5 rounded-xl bg-black/50 border border-white/5 text-xs text-zinc-300">
                  <span className="font-semibold text-purple-300 block mb-0.5">{feat.previewContent.heading}</span>
                  <span className="text-zinc-400 text-[11px] leading-relaxed">{feat.previewContent.note}</span>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* Everyday Browser Essentials Block */}
      <div className="mt-16 bg-[#111111] border border-white/10 rounded-3xl p-6 sm:p-10 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            All the Familiar Tools You Love
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
            InviSurf feels completely natural from your very first click. You get every essential feature you expect from a world-class browser without any learning curve.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          {standardEssentials.map((item, index) => {
            const ItemIcon = item.icon;
            return (
              <div key={index} className="bg-black/40 border border-white/5 p-4 rounded-2xl flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 flex-shrink-0 mt-0.5">
                  <ItemIcon className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-xs font-bold text-white">{item.name}</h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}
