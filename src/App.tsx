import { useState, useEffect } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import FeaturesPage from './pages/FeaturesPage';
import Download from './pages/Download';
import About from './pages/About';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import ReleaseNotes from './pages/ReleaseNotes';
import { initAnalytics, trackPageView } from './analytics';

interface AppProps {
  initialPath?: string;
}

const VALID_PATHS = [
  '/',
  '/features',
  '/screenshots',
  '/download',
  '/about',
  '/contact',
  '/privacy',
  '/release-notes',
  '/releases',
];

function normalizePath(path: string): string {
  if (path === '/screenshots') return '/features';
  if (path === '/releases') return '/release-notes';
  return VALID_PATHS.includes(path) ? path : '/';
}

export type ThemeMode = 'dark' | 'light';
const THEME_STORAGE_KEY = 'invisurf-theme';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'dark';
}

export default function App({ initialPath }: AppProps = {}) {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) return normalizePath(initialPath);
    if (typeof window !== 'undefined' && window.location.pathname) {
      return normalizePath(window.location.pathname);
    }
    return '/';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.style.colorScheme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    const cleanup = initAnalytics();
    return cleanup;
  }, []);

  useEffect(() => {
    trackPageView(currentPath);
  }, [currentPath]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Windows Fluent-style cursor-tracking spotlight gradient on all cards (zero React re-renders)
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

  const handleNavigate = (path: string) => {
    const targetPath = normalizePath(path);
    setCurrentPath(targetPath);
    try {
      window.history.pushState({}, '', targetPath);
    } catch {
      // In case iframe restricts pushState
    }
    window.scrollTo(0, 0);
  };

  const handleSaveContact = (name: string, email: string, subject: string, description: string) => {
    console.log('Contact inquiry received:', {
      name,
      email,
      subject,
      description,
      recipient: 'invisibalsurface@gmail.com',
    });
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <Home onNavigate={handleNavigate} />;
      case '/features':
        return <FeaturesPage onNavigate={handleNavigate} />;
      case '/download':
        return <Download />;
      case '/about':
        return <About />;
      case '/contact':
        return <Contact onAddContact={handleSaveContact} />;
      case '/privacy':
        return <PrivacyPolicy />;
      case '/release-notes':
        return <ReleaseNotes />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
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

        <main className="flex-grow relative z-10 pt-[72px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentPath}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
