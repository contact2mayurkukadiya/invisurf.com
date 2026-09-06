import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import FeaturesPage from './pages/FeaturesPage';
import Download from './pages/Download';
import About from './pages/About';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import ReleaseNotes from './pages/ReleaseNotes';

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps = {}) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) {
      if (initialPath === '/screenshots') return '/features';
      if (initialPath === '/releases') return '/release-notes';
      return initialPath;
    }
    if (typeof window !== 'undefined' && window.location.pathname) {
      const p = window.location.pathname;
      if (['/', '/features', '/screenshots', '/download', '/about', '/contact', '/privacy', '/release-notes', '/releases'].includes(p)) {
        if (p === '/screenshots') return '/features';
        if (p === '/releases') return '/release-notes';
        return p;
      }
    }
    return '/';
  });

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const p = window.location.pathname;
      if (['/', '/features', '/screenshots', '/download', '/about', '/contact', '/privacy', '/release-notes', '/releases'].includes(p)) {
        if (p === '/screenshots') setCurrentPath('/features');
        else if (p === '/releases') setCurrentPath('/release-notes');
        else setCurrentPath(p);
      } else {
        setCurrentPath('/');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (path: string) => {
    let targetPath = path;
    if (path === '/screenshots') targetPath = '/features';
    if (path === '/releases') targetPath = '/release-notes';
    setCurrentPath(targetPath);
    try {
      window.history.pushState({}, '', targetPath);
    } catch {
      // In case iframe restricts pushState
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveContact = (name: string, email: string, subject: string, description: string) => {
    console.log('Contact inquiry received:', { name, email, subject, description, recipient: 'invisibalsurface@gmail.com' });
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <Home onNavigate={handleNavigate} />;
      case '/features':
      case '/screenshots':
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
      case '/releases':
        return <ReleaseNotes />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="bg-[#0A0A0A] min-h-screen text-[#F8F8F8] flex flex-col justify-between font-sans selection:bg-purple-600/40 selection:text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-[-120px] left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-purple-600/15 blur-[150px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[-80px] right-[-80px] w-[350px] h-[350px] bg-purple-900/20 blur-[130px] rounded-full pointer-events-none z-0" />

      {/* Main Header */}
      <Navigation
        currentPath={currentPath}
        onNavigate={handleNavigate}
      />

      {/* Main Page Canvas */}
      <main className="flex-grow relative z-10">
        {renderPage()}
      </main>

      {/* Main Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
