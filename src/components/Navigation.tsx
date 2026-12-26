import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown, Sun, Moon } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Logo from './Logo';
import type { ThemeMode } from '../App';

interface NavigationProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  theme?: ThemeMode;
  onToggleTheme?: () => void;
}

interface DropdownItem {
  title: string;
  subtitle: string;
  path: string;
}

interface NavMenu {
  id: string;
  label: string;
  accent?: boolean;
  path?: string;
  items?: DropdownItem[];
}

const LEFT_MENUS: NavMenu[] = [
  {
    id: 'product',
    label: 'Product',
    items: [
      {
        title: 'All Browser Features',
        subtitle: 'Invisible windows, Ghost Windows, themes & search',
        path: '/features',
      },
      {
        title: 'Download Free Trial',
        subtitle: 'Windows 10/11 (x64) and macOS Universal builds',
        path: '/download',
      },
      {
        title: 'Release Notes',
        subtitle: 'Latest browser updates, fixes, and improvements',
        path: '/release-notes',
      },
    ],
  },
  {
    id: 'privacy',
    label: 'Stealth Mode',
    accent: true,
    items: [
      {
        title: 'Screen Share Protection',
        subtitle: 'Stay hidden from Zoom, Teams, Meet & OBS Studio',
        path: '/features',
      },
      {
        title: 'Ghost Windows',
        subtitle: 'Float always on top without stealing typing focus',
        path: '/features',
      },
      {
        title: 'Privacy Policy',
        subtitle: 'Zero telemetry and 100% local device storage',
        path: '/privacy',
      },
    ],
  },
  {
    id: 'company',
    label: 'Company',
    items: [
      {
        title: 'About InviSurf',
        subtitle: 'Our mission for calm, private presentations',
        path: '/about',
      },
      {
        title: 'Contact Support',
        subtitle: 'Questions about trials, compatibility, or teams',
        path: '/contact',
      },
    ],
  },
  {
    id: 'releases',
    label: 'Releases',
    path: '/release-notes',
  },
];

export default function Navigation({
  currentPath,
  onNavigate,
  theme = 'dark',
  onToggleTheme,
}: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleMouseEnter = (id: string) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(id);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 120);
  };

  const handleLinkClick = (path: string) => {
    onNavigate(path);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    handleLinkClick(path);
  };

  return (
    <header ref={headerRef} className="fixed top-0 inset-x-0 z-50 w-full bg-black border-b border-white/[0.08] select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
        {/* Left: Brand + Primary Menus */}
        <div className="flex items-center gap-7 lg:gap-9">
          <a
            href="/"
            onClick={(e) => handleAnchorClick(e, '/')}
            className="flex items-center gap-2.5 cursor-pointer text-left p-1 -ml-1 rounded-lg group transition-opacity hover:opacity-90"
            id="brand_logo"
            aria-label="InviSurf Home"
          >
            <div
              className={`w-8 h-8 rounded-[7px] flex items-center justify-center overflow-hidden flex-shrink-0 ${theme === 'light' ? 'ring-1 ring-black/10 shadow-sm' : 'shadow-sm'
                }`}
            >
              <Logo size={32} theme={theme} />
            </div>
            <span className="font-display text-white font-semibold text-xl tracking-[-0.02em] leading-none">
              InviSurf
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {LEFT_MENUS.map((menu) => {
              const hasItems = Boolean(menu.items?.length);
              const isOpen = openDropdown === menu.id;
              const isActive = menu.path === currentPath;

              return (
                <div
                  key={menu.id}
                  className="relative"
                  onMouseEnter={() => hasItems && handleMouseEnter(menu.id)}
                  onMouseLeave={() => hasItems && handleMouseLeave()}
                >
                  <button
                    type="button"
                    onClick={() => (menu.path ? handleLinkClick(menu.path) : setOpenDropdown(isOpen ? null : menu.id))}
                    aria-expanded={hasItems ? isOpen : undefined}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[15px] font-bold tracking-[-0.01em] whitespace-nowrap transition-colors duration-150 cursor-pointer ${menu.accent
                      ? 'text-[#a881fe] hover:text-[#c7afff]'
                      : isActive || isOpen
                        ? 'text-white'
                        : 'text-white/90 hover:text-white'
                      }`}
                  >
                    <span>{menu.label}</span>
                    {hasItems && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                          }`}
                      />
                    )}
                  </button>

                  <AnimatePresence>
                    {hasItems && isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 top-full pt-2 w-[290px] z-50"
                      >
                        <div className="bg-[#0e0e11] border border-white/[0.11] rounded-xl p-2 shadow-[0_12px_32px_rgba(15,23,42,0.14)]">
                          {menu.items!.map((item) => (
                            <a
                              key={item.title}
                              href={item.path}
                              onClick={(e) => handleAnchorClick(e, item.path)}
                              className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-white/[0.06] transition-colors duration-150 cursor-pointer block group"
                            >
                              <span className="block text-[14px] font-bold text-white group-hover:text-[#c7afff] transition-colors">
                                {item.title}
                              </span>
                              <span className="block text-[12px] text-white/55 mt-0.5 leading-snug">
                                {item.subtitle}
                              </span>
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>
        </div>

        {/* Right: Secondary Links + Theme Toggle */}
        <div className="hidden lg:flex items-center gap-5">
          <a
            href="/about"
            onClick={(e) => handleAnchorClick(e, '/about')}
            className="text-[15px] font-bold tracking-[-0.01em] text-white/85 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            About
          </a>
          <a
            href="/contact"
            onClick={(e) => handleAnchorClick(e, '/contact')}
            className="text-[15px] font-bold tracking-[-0.01em] text-white/85 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Contact
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 rounded-lg border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.1] text-white/85 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile Theme Toggle + Hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-lg border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.1] text-white/85 hover:text-white transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile Navigation"
            className="lg:hidden bg-[#0a0a0d] border-b border-white/[0.1] px-4 pt-2 pb-5 space-y-1 shadow-[0_12px_32px_rgba(15,23,42,0.14)]"
          >
            {[
              { name: 'Home', path: '/' },
              { name: 'Features', path: '/features' },
              { name: 'Download Free Trial', path: '/download' },
              { name: 'Release Notes', path: '/release-notes' },
              { name: 'About', path: '/about' },
              { name: 'Contact', path: '/contact' },
              { name: 'Privacy Policy', path: '/privacy' },
            ].map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleAnchorClick(e, item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`block w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${active
                    ? 'bg-[#6419ff]/20 text-white border border-[#a881fe]/30'
                    : 'text-white/75 hover:text-white hover:bg-white/[0.05] border border-transparent'
                    }`}
                >
                  {item.name}
                </a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
