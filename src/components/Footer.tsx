import React, { useState } from 'react';
import { Shield, Sparkles, Send, CheckCircle, Mail, Lock } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [newsEmail, setNewsEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubscribed(true);
      setNewsEmail('');
    }, 900);
  };

  const footerLinks = {
    product: [
      { name: 'Home Browser', path: '/' },
      { name: 'Browser Features', path: '/features' },
      { name: 'Release Notes', path: '/release-notes' },
      { name: 'Download Free Trial', path: '/download' },
      { name: 'About InviSurf', path: '/about' },
    ],
    platform: [
      { name: 'Windows 10 & 11 Build', path: '/download' },
      { name: 'macOS Universal Build', path: '/download' },
      { name: 'Ghost Windows & Privacy', path: '/features' },
      { name: 'Direct Support', path: '/contact' },
    ],
    legal: [
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Release Notes', path: '/release-notes' },
      { name: 'Contact Inquiries', path: '/contact' },
    ]
  };

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/10 text-zinc-400 py-16 px-4 sm:px-6 lg:px-8 font-sans relative overflow-hidden">
      
      {/* Background ambient glow */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-900/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 relative z-10">
        
        {/* Brand sector */}
        <div className="lg:col-span-2 space-y-4">
          <button 
            onClick={() => onNavigate('/')}
            className="flex items-center gap-2.5 cursor-pointer text-left bg-transparent border-none p-0 focus:outline-none"
          >
            <Logo size={32} />
            <span className="text-white font-extrabold text-lg tracking-tight">InviSurf</span>
          </button>
          
          <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
            The private browser that stays invisible during screen sharing and video calls. Keep your confidential windows, notes, and research completely protected.
          </p>
        </div>

        {/* Product Navigation */}
        <div>
          <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-4 font-mono">Product</h4>
          <ul className="space-y-2.5 text-xs">
            {footerLinks.product.map((link) => (
              <li key={link.name}>
                <button 
                  onClick={() => onNavigate(link.path)}
                  className="hover:text-purple-400 transition-colors text-zinc-400 text-left cursor-pointer"
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Platform Downloads */}
        <div>
          <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-4 font-mono">Platforms</h4>
          <ul className="space-y-2.5 text-xs">
            {footerLinks.platform.map((link) => (
              <li key={link.name}>
                <button 
                  onClick={() => onNavigate(link.path)}
                  className="hover:text-purple-400 transition-colors text-zinc-400 text-left cursor-pointer"
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter / Launch Alerts */}
        <div className="space-y-4">
          <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-4 font-mono">Release Alerts</h4>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Receive updates on the upcoming Full Version release, security improvements, and patches.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-2">
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-zinc-500" />
              <input
                type="email"
                required
                value={newsEmail}
                onChange={(e) => setNewsEmail(e.target.value)}
                placeholder="your.email@company.com"
                className="w-full bg-[#111111] border border-white/10 hover:border-white/20 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-xl py-2.5 pl-10 pr-10 text-xs text-white focus:outline-none transition-all placeholder:text-zinc-600"
              />
              <button 
                type="submit" 
                disabled={isSubmitting || subscribed}
                className="absolute right-2 top-2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Subscribe to updates"
              >
                <Send className="w-4 h-4 text-purple-400 hover:text-purple-300" />
              </button>
            </div>

            {subscribed && (
              <div className="flex items-center gap-1.5 text-[10px] text-purple-400 animate-fade-in font-mono mt-2">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Subscription Confirmed!</span>
              </div>
            )}
          </form>
        </div>

      </div>

      {/* Bottom copyright & legal */}
      <div className="max-w-7xl mx-auto pt-10 mt-10 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10 text-[11px] font-mono text-zinc-500">
        <div>
          <span>© {new Date().getFullYear()} InviSurf. All rights reserved. Free Trial & Evaluation Portal.</span>
        </div>
        <div className="flex items-center gap-5">
          <button onClick={() => onNavigate('/privacy')} className="hover:text-zinc-300 cursor-pointer transition-colors">
            Privacy Policy
          </button>
          <button onClick={() => onNavigate('/release-notes')} className="hover:text-zinc-300 cursor-pointer transition-colors">
            Release Notes
          </button>
          <button onClick={() => onNavigate('/contact')} className="hover:text-zinc-300 cursor-pointer transition-colors">
            Contact Support
          </button>
        </div>
      </div>
    </footer>
  );
}
