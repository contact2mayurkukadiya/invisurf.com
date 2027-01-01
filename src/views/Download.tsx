'use client';

import React, { useState, useEffect } from 'react';
import {
  Download as DownloadIcon,
  Shield,
  CheckCircle,
  Apple,
  Monitor,
  Bell,
  CheckCircle2,
} from 'lucide-react';
import { motion } from 'motion/react';
import SEO from '../seo';
import { trackEvent } from '../analytics';
import { submitNotifySubscription } from '../lib/notifyClient';

const WINDOWS_INSTALLER_URL =
  'https://github.com/contact2mayurkukadiya/invisurf.com/releases/download/w_v1.0.0/InviSurf.Setup.1.0.0.exe';
const WINDOWS_INSTALLER_FILENAME = 'InviSurf.Setup.1.0.0.exe';
const MAC_INSTALLER_URL =
  'https://github.com/contact2mayurkukadiya/invisurf.com/releases/download/w_v1.0.0/InviSurf-1.0.0-arm64.dmg';
const MAC_INSTALLER_FILENAME = 'InviSurf-1.0.0-arm64.dmg';

export default function Download() {
  const [selectedOS, setSelectedOS] = useState<'windows' | 'mac'>('windows');
  const [downloadStarted, setDownloadStarted] = useState<string | null>(null);
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifyLoading, setNotifyLoading] = useState(false);
  const [notifySubmitted, setNotifySubmitted] = useState<string | null>(null);
  const [notifyError, setNotifyError] = useState<string | null>(null);

  useEffect(() => {
    const ua = window.navigator.userAgent.toLowerCase();
    setSelectedOS(ua.includes('mac') ? 'mac' : 'windows');
  }, []);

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
      title: 'macOS (Apple Silicon)',
      platform: 'macOS',
      fileName: MAC_INSTALLER_FILENAME,
      size: '123 MB',
      version: 'v1.0.0-trial',
      requirements: 'macOS 11.0 or newer (Apple M1–M4)',
      steps: [
        'Download and open the InviSurf .dmg disk image',
        'Drag InviSurf into your Applications folder',
        'Open InviSurf from Applications to enjoy invisible browsing and Ghost Windows',
      ],
    },
  };

  const handleTriggerDownload = (os: 'windows' | 'mac') => {
    const url = os === 'mac' ? MAC_INSTALLER_URL : WINDOWS_INSTALLER_URL;
    const fileName = os === 'mac' ? MAC_INSTALLER_FILENAME : WINDOWS_INSTALLER_FILENAME;

    trackEvent('download_click', {
      os,
      file_name: fileName,
      version: 'v1.0.0-trial',
    });

    const link = document.createElement('a');
    link.href = url;
    link.rel = 'noopener noreferrer';
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloadStarted(fileName);
  };

  const submitNotification = (
    email: string,
    topic: 'mac_launch' | 'full_version'
  ): Promise<{ ok: boolean; message: string }> => {
    return submitNotifySubscription(email, topic, '/download');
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
            Get the free evaluation version with full screen-sharing invisibility enabled on Windows and macOS.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-8">
        <div className="uizard-card-dark p-6 sm:p-9">
          {/* OS Switcher */}
          <div className="grid grid-cols-2 sm:flex items-center justify-center gap-1 sm:gap-1.5 mb-8 p-1.5 rounded-xl bg-black border border-white/[0.1] w-full sm:w-fit mx-auto">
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
                  className={`relative flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 rounded-lg font-bold text-[12px] sm:text-[13px] whitespace-nowrap transition-colors duration-150 cursor-pointer ${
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
                  <span className="relative z-10 flex items-center gap-1.5 sm:gap-2">
                    {os === 'windows' ? <Monitor className="w-4 h-4 flex-shrink-0" /> : <Apple className="w-4 h-4 flex-shrink-0" />}
                    <span className="sm:hidden">{os === 'windows' ? 'Windows' : 'macOS'}</span>
                    <span className="hidden sm:inline">{os === 'windows' ? 'Windows (x64)' : 'macOS (Apple Silicon)'}</span>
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
              </div>
              <p className="text-xs text-white/65 tabular-nums">
                <span className="font-mono text-white/90">{currentBuild.fileName}</span> ({currentBuild.size}){currentBuild.version && ` · ${currentBuild.version}`}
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
                    ? 'Signed & notarized · Zero telemetry'
                    : 'Zero telemetry'}
                </span>
              </span>
            </div>
          </div>

          {downloadStarted && (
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
              {selectedOS === 'mac' ? 'Quick install (macOS)' : 'Quick install (Windows)'}
            </h3>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {currentBuild.steps.map((step, index) => (
                <li
                  key={step}
                  className="bg-black/60 border border-white/[0.08] p-4 rounded-xl flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-[#6419ff]/25 border border-[#a881fe]/40 text-white text-xs font-bold font-mono tabular-nums flex items-center justify-center flex-shrink-0 mt-0.5">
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
                  <span>Full feature evaluation</span>
                </li>
              </ul>
            </div>

            <div className="bg-black/45 border border-[#a881fe]/35 p-5 rounded-xl space-y-3">
              <span className="font-bold text-[#e2d4ff] block">Full Version (Coming soon)</span>
              <ul className="space-y-2 text-white/90">
                <li>
                  <span>Central fleet deployment &amp; MDM config</span>
                </li>
                <li>
                  <span>Multi-device team licenses &amp; SSO</span>
                </li>
                <li>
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
    </div>
  );
}
