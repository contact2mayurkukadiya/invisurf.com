import React, { useState } from 'react';
import { Send, CheckCircle, Mail } from 'lucide-react';
import Logo from './Logo';
import { trackEvent } from '../analytics';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [newsEmail, setNewsEmail] = useState('');
  const [subscribedMessage, setSubscribedMessage] = useState<string | null>(null);
  const [subscribeError, setSubscribeError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail || isSubmitting) return;

    setIsSubmitting(true);
    setSubscribeError(null);
    setSubscribedMessage(null);

    try {
      const response = await fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: newsEmail.trim(),
          topic: 'release_alerts',
          source: typeof window !== 'undefined' ? window.location.pathname : '/',
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.success) {
        trackEvent('notify_submit', {
          topic: 'release_alerts',
          status: data.alreadySubscribed ? 'already_subscribed' : 'success',
          page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
        });
        setSubscribedMessage(data.alreadySubscribed ? 'Already subscribed.' : 'Subscribed!');
        setNewsEmail('');
      } else {
        trackEvent('notify_submit', { topic: 'release_alerts', status: 'error' });
        setSubscribeError(data.message || 'Could not subscribe. Please try again.');
      }
    } catch {
      setSubscribeError('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-black border-t border-white/[0.1] text-[#f5f5f5] pt-14 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Row: Brand Lockup + Glossy Blue CTA */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-10 border-b border-white/[0.1]">
          <div className="space-y-2.5">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="flex items-center gap-2.5 cursor-pointer p-0 group w-fit"
            >
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center p-1 transition-transform duration-200 group-hover:scale-105">
                <Logo size={22} />
              </div>
              <span className="font-display text-white font-semibold text-xl tracking-[-0.02em]">
                InviSurf
              </span>
            </a>
            <p className="text-[14px] text-white/60 max-w-sm">
              Browse invisibly during meetings and screen recordings with peace of mind.
            </p>
          </div>

          <a
            href="/download"
            onClick={(e) => handleLinkClick(e, '/download')}
            className="btn-uizard-blue h-[42px] px-5 rounded-[8px] text-[15px]"
          >
            Download Free Trial
          </a>
        </div>

        {/* Main Multi-Column Links (real crawlable anchor tags for SEO) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-10 py-12">
          <div>
            <h4 className="text-white font-bold text-[14px] mb-4">InviSurf</h4>
            <ul className="space-y-2.5 text-[14px] text-white/60">
              <li>
                <a href="/" onClick={(e) => handleLinkClick(e, '/')} className="hover:text-white transition-colors">
                  Home Browser
                </a>
              </li>
              <li>
                <a href="/features" onClick={(e) => handleLinkClick(e, '/features')} className="hover:text-white transition-colors inline-flex items-center gap-2">
                  <span>Ghost Windows</span>
                  <span className="text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded bg-[#6419ff]/30 border border-[#a881fe]/40 text-[#d8c7ff]">
                    Core
                  </span>
                </a>
              </li>
              <li>
                <a href="/features" onClick={(e) => handleLinkClick(e, '/features')} className="hover:text-white transition-colors">
                  All Features
                </a>
              </li>
              <li>
                <a href="/release-notes" onClick={(e) => handleLinkClick(e, '/release-notes')} className="hover:text-white transition-colors">
                  Release Notes
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-[14px] mb-4">Platforms</h4>
            <ul className="space-y-2.5 text-[14px] text-white/60">
              <li>
                <a href="/download" onClick={(e) => handleLinkClick(e, '/download')} className="hover:text-white transition-colors">
                  Windows 10 &amp; 11
                </a>
              </li>
              <li>
                <a href="/download" onClick={(e) => handleLinkClick(e, '/download')} className="hover:text-white transition-colors">
                  macOS Universal
                </a>
              </li>
              <li>
                <a href="/download" onClick={(e) => handleLinkClick(e, '/download')} className="hover:text-white transition-colors">
                  Free Trial Build
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-[14px] mb-4">Resources</h4>
            <ul className="space-y-2.5 text-[14px] text-white/60">
              <li>
                <a href="/about" onClick={(e) => handleLinkClick(e, '/about')} className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleLinkClick(e, '/contact')} className="hover:text-white transition-colors">
                  Direct Support
                </a>
              </li>
              <li>
                <a href="/release-notes" onClick={(e) => handleLinkClick(e, '/release-notes')} className="hover:text-white transition-colors">
                  Version History
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-[14px] mb-4">Legal</h4>
            <ul className="space-y-2.5 text-[14px] text-white/60">
              <li>
                <a href="/privacy" onClick={(e) => handleLinkClick(e, '/privacy')} className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleLinkClick(e, '/contact')} className="hover:text-white transition-colors">
                  Contact Inquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Release Alerts Input */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1 space-y-3">
            <h4 className="text-white font-bold text-[14px]">Release Alerts</h4>
            <p className="text-[13px] text-white/55 leading-relaxed">
              Get updates on the upcoming Full Version and security patches.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/35 pointer-events-none" />
                <input
                  type="email"
                  required
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  placeholder="you@company.com"
                  aria-label="Email address for release alerts"
                  className="w-full bg-[#0a0a0d] border border-white/[0.12] hover:border-white/[0.24] focus:border-[#a881fe] rounded-lg py-2.5 pl-9 pr-10 text-[13px] text-white focus:outline-none transition-colors placeholder:text-white/35"
                />
                <button
                  type="submit"
                  disabled={isSubmitting || Boolean(subscribedMessage)}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-[#a881fe] hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer disabled:opacity-50"
                  aria-label="Subscribe to release updates"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribedMessage && (
                <div className="flex items-center gap-1.5 text-xs text-emerald-400 animate-fade-in">
                  <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{subscribedMessage}</span>
                </div>
              )}
              {subscribeError && (
                <p className="text-xs text-red-300" role="alert">
                  {subscribeError}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright Divider */}
        <div className="pt-8 border-t border-white/[0.1] text-center">
          <p className="text-[13px] text-white/45 tabular-nums">
            © {new Date().getFullYear()} InviSurf. All rights reserved. Free Trial &amp; Evaluation Portal.
          </p>
        </div>
      </div>
    </footer>
  );
}
