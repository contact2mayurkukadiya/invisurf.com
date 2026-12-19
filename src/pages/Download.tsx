import React, { useState, useEffect } from 'react';
import {
  Download as DownloadIcon,
  Shield,
  CheckCircle,
  Apple,
  Monitor,
  Bell,
  CheckCircle2,
  Sparkles,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SEO from '../seo';
import { trackEvent } from '../analytics';

const WINDOWS_INSTALLER_URL =
  'https://github.com/contact2mayurkukadiya/invisurf.com/releases/download/w_v1.0.0/W_InviSurf_1.0.0.exe';
const WINDOWS_INSTALLER_FILENAME = 'W_InviSurf_1.0.0.exe';

export default function Download() {
  const [selectedOS, setSelectedOS] = useState<'windows' | 'mac'>('windows');
  const [downloadStarted, setDownloadStarted] = useState<string | null>(null);
  const [showMacModal, setShowMacModal] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifyLoading, setNotifyLoading] = useState(false);
  const [notifySubmitted, setNotifySubmitted] = useState<string | null>(null);
  const [notifyError, setNotifyError] = useState<string | null>(null);
  const [macNotifyEmail, setMacNotifyEmail] = useState('');
  const [macNotifyLoading, setMacNotifyLoading] = useState(false);
  const [macNotifySubmitted, setMacNotifySubmitted] = useState<string | null>(null);
  const [macNotifyError, setMacNotifyError] = useState<string | null>(null);

  useEffect(() => {
    const ua = window.navigator.userAgent.toLowerCase();
    setSelectedOS(ua.includes('mac') ? 'mac' : 'windows');
  }, []);

  // Close macOS modal on Escape key
  useEffect(() => {
    if (!showMacModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowMacModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showMacModal]);

  const builds = {
    windows: {
      title: 'Windows 10 & 11 (64-bit)',
      platform: 'Windows',
      fileName: WINDOWS_INSTALLER_FILENAME,
      size: '110 MB',
      version: 'v1.0.0-trial',
      requirements: 'Windows 10 or Windows 11 (64-bit)',
      steps: [
        'Download and open the InviSurf trial installer',
        'Follow the quick setup steps to complete installation',
        'Open InviSurf to enjoy private, invisible browsing and Ghost Windows',
      ],
    },
    mac: {
      title: 'macOS Universal (Apple Silicon & Intel)',
      platform: 'macOS',
      fileName: 'InviSurf-mac-universal.dmg',
      size: 'Coming soon',
      version: 'In development',
      requirements: 'macOS 11.0 or newer (Apple M1–M4 & Intel)',
      steps: [
        'macOS installer (.dmg) is currently being finalized',
        'Leave your email to get notified as soon as it launches',
        'Windows users can download and try InviSurf right away',
      ],
    },
  };

  const handleTriggerDownload = (os: 'windows' | 'mac') => {
    if (os === 'mac') {
      trackEvent('mac_modal_open', { page_path: '/download' });
      trackEvent('download_click', { os: 'mac', status: 'coming_soon' });
      setShowMacModal(true);
      return;
    }

    trackEvent('download_click', {
      os: 'windows',
      file_name: WINDOWS_INSTALLER_FILENAME,
      version: 'v1.0.0-trial',
    });

    const link = document.createElement('a');
    link.href = WINDOWS_INSTALLER_URL;
    link.rel = 'noopener noreferrer';
    link.download = WINDOWS_INSTALLER_FILENAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloadStarted(WINDOWS_INSTALLER_FILENAME);
  };

  const submitNotification = async (
    email: string,
    topic: 'mac_launch' | 'full_version'
  ): Promise<{ ok: boolean; message: string }> => {
    try {
      const response = await fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), topic, source: '/download' }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.success) {
        trackEvent('notify_submit', {
          topic,
          status: data.alreadySubscribed ? 'already_subscribed' : 'success',
          page_path: '/download',
        });
        return {
          ok: true,
          message:
            data.message ||
            'You are on the list! We will notify you as soon as there is an update.',
        };
      }
      trackEvent('notify_submit', { topic, status: 'error', page_path: '/download' });
      return {
        ok: false,
        message: data.message || 'Could not save your email. Please try again.',
      };
    } catch {
      return {
        ok: false,
        message: 'Network error. Please check your connection and try again.',
      };
    }
  };

  const handleNotifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyEmail || notifyLoading) return;
    setNotifyLoading(true);
    setNotifyError(null);
    const result = await submitNotification(notifyEmail, 'full_version');
    setNotifyLoading(false);
    if (result.ok) {
      setNotifySubmitted(result.message);
      setNotifyEmail('');
    } else {
      setNotifyError(result.message);
    }
  };

  const handleMacNotifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!macNotifyEmail || macNotifyLoading) return;
    setMacNotifyLoading(true);
    setMacNotifyError(null);
    const result = await submitNotification(macNotifyEmail, 'mac_launch');
    setMacNotifyLoading(false);
    if (result.ok) {
      setMacNotifySubmitted(result.message);
      setMacNotifyEmail('');
    } else {
      setMacNotifyError(result.message);
    }
  };

  const currentBuild = builds[selectedOS];

  return (
    <div className="relative bg-black pb-24">
      <SEO
        title="Download InviSurf Free Trial - Windows & macOS Builds"
        description="Download the InviSurf trial version for Windows and macOS. Shield your active browsing windows from Zoom, Microsoft Teams, Google Meet, and OBS Studio screen sharing."
      />

      <section className="uizard-page-hero-bg pt-20 pb-12 px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="max-w-4xl mx-auto space-y-4">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.025em] uizard-hero-heading leading-[1.08]">
            Download InviSurf Trial
          </h1>
          <p className="text-white/70 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Get the free evaluation version with full screen-sharing invisibility enabled on Windows. macOS build is launching soon.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-8">
        <div className="uizard-card-dark p-6 sm:p-9">
          {/* OS Switcher */}
          <div className="flex items-center justify-center gap-1.5 mb-8 p-1.5 rounded-xl bg-black border border-white/[0.1] w-fit mx-auto">
            {(['windows', 'mac'] as const).map((os) => {
              const isActive = selectedOS === os;
              return (
                <button
                  key={os}
                  type="button"
                  onClick={() => {
                    trackEvent('os_tab_switch', { os, page_path: '/download' });
                    setSelectedOS(os);
                  }}
                  aria-pressed={isActive}
                  className={`relative flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold text-[13px] transition-colors duration-150 cursor-pointer ${
                    isActive ? 'text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="os-active-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-[#6419ff]/80 border border-[#a881fe]/40"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    {os === 'windows' ? <Monitor className="w-4 h-4" /> : <Apple className="w-4 h-4" />}
                    <span>{os === 'windows' ? 'Windows (x64)' : 'macOS Universal'}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Build Row */}
          <div className="bg-black/70 border border-white/[0.1] rounded-2xl p-6 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center md:text-left">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-[-0.02em]">
                  {currentBuild.title}
                </h2>
                {selectedOS === 'mac' && (
                  <span className="text-[11px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full bg-[#6419ff]/25 border border-[#a881fe]/40 text-[#d8c7ff]">
                    Launching soon
                  </span>
                )}
              </div>
              <p className="text-xs text-white/65 tabular-nums">
                <span className="font-mono text-white/90">{currentBuild.fileName}</span> ({currentBuild.size}) · {currentBuild.version}
              </p>
              <p className="text-xs text-white/45">
                Requires {currentBuild.requirements}
              </p>
            </div>

            <div className="flex flex-col items-center md:items-end gap-2 w-full md:w-auto">
              <button
                type="button"
                onClick={() => handleTriggerDownload(selectedOS)}
                className="btn-uizard-blue h-[48px] px-7 rounded-[10px] text-[15px] w-full md:w-auto"
              >
                {selectedOS === 'mac' ? (
                  <>
                    <Apple className="w-4 h-4" />
                    <span>Download for macOS</span>
                  </>
                ) : (
                  <>
                    <DownloadIcon className="w-4 h-4" />
                    <span>Download for Windows</span>
                  </>
                )}
              </button>

              <span className="text-xs text-white/50 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-[#61b1ff]" />
                <span>
                  {selectedOS === 'mac'
                    ? 'macOS build coming soon'
                    : 'Zero telemetry · 14-day free evaluation'}
                </span>
              </span>
            </div>
          </div>

          {downloadStarted && selectedOS === 'windows' && (
            <div className="mt-5 p-4 bg-[#1e90ff]/10 border border-[#61b1ff]/30 rounded-xl flex items-center gap-3 text-white/90 text-xs animate-fade-in">
              <CheckCircle className="w-4 h-4 flex-shrink-0 text-[#61b1ff]" />
              <div>
                <strong className="text-white">Download started:</strong>{' '}
                <code className="font-mono">{downloadStarted}</code> is downloading. Follow the steps below to install.
              </div>
            </div>
          )}

          {/* Installation Steps */}
          <div className="mt-9 pt-7 border-t border-white/[0.1]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/55 mb-4">
              {selectedOS === 'mac' ? 'macOS Availability' : 'Quick install (Windows)'}
            </h3>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {currentBuild.steps.map((step, index) => (
                <li
                  key={step}
                  className="bg-black/60 border border-white/[0.08] p-4 rounded-xl space-y-2"
                >
                  <span className="w-6 h-6 rounded-full bg-[#6419ff]/25 border border-[#a881fe]/40 text-white text-xs font-bold font-mono tabular-nums flex items-center justify-center">
                    {index + 1}
                  </span>
                  <p className="text-[13px] text-white/80 leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Full Version Early Access */}
        <div className="uizard-card-purple p-6 sm:p-9 space-y-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-[-0.02em]">
              Full Commercial Version (Coming Soon)
            </h2>
            <p className="text-white/75 text-sm sm:text-[15px] leading-relaxed">
              Central fleet management, encrypted cross-device profile sync, remote security policies, and audit logs for teams.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
            <div className="bg-black/45 border border-white/[0.12] p-5 rounded-xl space-y-3">
              <span className="font-bold text-white block">Free Trial (Available now)</span>
              <ul className="space-y-2 text-white/75">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#61b1ff] flex-shrink-0" />
                  <span>Full Zoom, Teams &amp; OBS invisibility</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#61b1ff] flex-shrink-0" />
                  <span>Single workstation installation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#61b1ff] flex-shrink-0" />
                  <span>14-day full feature evaluation</span>
                </li>
              </ul>
            </div>

            <div className="bg-black/45 border border-[#a881fe]/35 p-5 rounded-xl space-y-3">
              <span className="font-bold text-[#e2d4ff] block">Full Version (Coming soon)</span>
              <ul className="space-y-2 text-white/90">
                <li className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#c7afff] flex-shrink-0" />
                  <span>Central fleet deployment &amp; MDM config</span>
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#c7afff] flex-shrink-0" />
                  <span>Multi-device team licenses &amp; SSO</span>
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#c7afff] flex-shrink-0" />
                  <span>Compliance audit logging &amp; priority support</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-2 space-y-2.5">
            {notifySubmitted ? (
              <div className="p-4 bg-black/50 border border-white/20 rounded-xl text-white text-xs flex items-center gap-2.5 animate-fade-in">
                <CheckCircle className="w-4 h-4 text-[#61b1ff] flex-shrink-0" />
                <span>{notifySubmitted}</span>
              </div>
            ) : (
              <form onSubmit={handleNotifySubmit} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-white rounded-[12px] p-1.5 pl-4 max-w-xl">
                <input
                  type="email"
                  required
                  value={notifyEmail}
                  onChange={(e) => setNotifyEmail(e.target.value)}
                  placeholder="Enter your email for launch updates"
                  aria-label="Email address for Full Version launch updates"
                  className="flex-1 bg-transparent py-2.5 sm:py-0 text-[14px] text-zinc-900 placeholder:text-zinc-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={notifyLoading}
                  className="btn-uizard-purple h-[44px] px-5 rounded-[9px] text-[14px]"
                >
                  <Bell className="w-4 h-4" />
                  <span>{notifyLoading ? 'Saving…' : 'Notify Me'}</span>
                </button>
              </form>
            )}
            {notifyError && (
              <p className="text-xs text-red-300" role="alert">
                {notifyError}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Gentle macOS Coming Soon Popup */}
      <AnimatePresence>
        {showMacModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mac-modal-title"
            onClick={() => setShowMacModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#0b0b0f] border border-white/[0.14] rounded-2xl p-6 sm:p-7 shadow-2xl shadow-black/90 relative space-y-5"
            >
              <button
                type="button"
                onClick={() => setShowMacModal(false)}
                aria-label="Close dialog"
                className="absolute top-4 right-4 p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-12 h-12 rounded-2xl bg-[#6419ff]/20 border border-[#a881fe]/40 flex items-center justify-center text-white">
                <Apple className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <h2 id="mac-modal-title" className="text-xl font-bold text-white tracking-[-0.02em]">
                  InviSurf for macOS is launching soon
                </h2>
                <p className="text-[14px] text-white/65 leading-relaxed">
                  We are currently putting the finishing touches on our macOS universal build (.dmg). Leave your email below and we will let you know the moment it is ready.
                </p>
              </div>

              {macNotifySubmitted ? (
                <div className="p-3.5 rounded-xl bg-[#1e90ff]/10 border border-[#61b1ff]/30 text-[13px] text-white flex items-center gap-2.5 animate-fade-in">
                  <CheckCircle className="w-4 h-4 text-[#61b1ff] flex-shrink-0" />
                  <span>{macNotifySubmitted}</span>
                </div>
              ) : (
                <form onSubmit={handleMacNotifySubmit} className="space-y-3">
                  <input
                    type="email"
                    required
                    value={macNotifyEmail}
                    onChange={(e) => setMacNotifyEmail(e.target.value)}
                    placeholder="you@company.com"
                    aria-label="Email address for macOS launch notification"
                    className="w-full bg-black border border-white/[0.14] focus:border-[#a881fe] rounded-xl px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/35 focus:outline-none transition-colors"
                  />
                  {macNotifyError && (
                    <p className="text-xs text-red-300" role="alert">
                      {macNotifyError}
                    </p>
                  )}
                  <div className="flex items-center gap-2.5">
                    <button
                      type="submit"
                      disabled={macNotifyLoading}
                      className="btn-uizard-purple flex-1 h-[42px] rounded-[9px] text-[14px]"
                    >
                      <Bell className="w-4 h-4" />
                      <span>{macNotifyLoading ? 'Saving…' : 'Notify Me'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowMacModal(false)}
                      className="h-[42px] px-4 rounded-[9px] bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-white text-[14px] font-semibold transition-colors cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
