'use client';

import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { MotionConfig } from 'motion/react';
import Navigation from './Navigation';
import Footer from './Footer';
import { initAnalytics, trackPageView } from '../analytics';

export type ThemeMode = 'dark' | 'light';
const THEME_STORAGE_KEY = 'invisurf-theme';

const VALID_PATHS = new Set([
  '/',
  '/features',
  '/screenshots',
  '/download',
  '/about',
  '/contact',
  '/privacy',
  '/release-notes',
  '/releases',
]);

function normalizePath(path: string): string {
  if (path === '/screenshots') return '/features';
  if (path === '/releases') return '/release-notes';
  return VALID_PATHS.has(path) ? path : '/';
}

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'dark';
}

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  const currentPath = normalizePath(pathname);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.style.colorScheme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const cleanup = initAnalytics();
    return cleanup;
  }, []);

  useEffect(() => {
    trackPageView(currentPath);
  }, [currentPath]);

  // Windows Fluent-style cursor-tracking spotlight gradient on all cards
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const card = target?.closest<HTMLElement>('.uizard-card-dark, .uizard-card-purple');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleNavigate = (path: string) => {
    const target = normalizePath(path);
    router.push(target);
    window.scrollTo(0, 0);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-black min-h-screen text-[#f5f5f5] flex flex-col justify-between font-sans relative overflow-x-clip">
        <Navigation
          currentPath={currentPath}
          onNavigate={handleNavigate}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />
        <main className="flex-grow relative z-10 pt-[72px]">{children}</main>
        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
