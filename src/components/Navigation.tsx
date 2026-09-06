import { useState } from 'react';
import { Menu, X, Download, Shield } from 'lucide-react';
import Logo from './Logo';

interface NavigationProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export default function Navigation({
  currentPath,
  onNavigate
}: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // SEO wrapping site navigation links
  const primaryLinks = [
    { name: 'Home', path: '/' },
    { name: 'Features', path: '/features' },
    { name: 'Download', path: '/download' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  const handleLinkClick = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full flex flex-col font-sans select-none">
      
      {/* Primary Navigation Bar */}
      <div className="w-full bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16">
          
          {/* Logo container */}
          <button 
            onClick={() => handleLinkClick('/')}
            className="flex items-center gap-2.5 cursor-pointer text-left bg-transparent border-none p-0 focus:outline-none"
            id="brand_logo"
            aria-label="InviSurf Home"
          >
            <Logo size={34} />
            <span className="text-white font-extrabold text-lg sm:text-xl tracking-tight leading-none">
              InviSurf
            </span>
          </button>

          {/* Desktop Navigation links */}
          <nav className="hidden md:flex items-center gap-1.5" aria-label="Main Navigation">
            {primaryLinks.map((item) => {
              const active = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => handleLinkClick(item.path)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30'
                      : 'text-zinc-400 hover:text-white border border-transparent hover:bg-white/5'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0F0F12] border-b border-white/10 px-4 pt-3 pb-5 space-y-2 shadow-2xl animate-fade-in">
          {primaryLinks.map((item) => {
            const active = currentPath === item.path;
            return (
              <button
                key={item.path}
                onClick={() => handleLinkClick(item.path)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer flex items-center justify-between ${
                  active
                    ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>
      )}

    </header>
  );
}
