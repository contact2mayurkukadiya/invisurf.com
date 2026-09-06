import React, { useState, useEffect } from 'react';
import { 
  Download as DownloadIcon, 
  Shield, 
  CheckCircle, 
  Laptop, 
  Apple, 
  Monitor, 
  Sparkles, 
  FileCheck, 
  HelpCircle, 
  ArrowRight, 
  Bell, 
  Clock, 
  Lock,
  RefreshCw
} from 'lucide-react';
import SEO from '../seo';
import Logo from '../components/Logo';

export default function Download() {
  const [selectedOS, setSelectedOS] = useState<'windows' | 'mac'>('windows');
  const [downloading, setDownloading] = useState<string | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifySubmitted, setNotifySubmitted] = useState(false);

  // Auto-detect OS
  useEffect(() => {
    const ua = window.navigator.userAgent.toLowerCase();
    if (ua.indexOf('mac') !== -1) {
      setSelectedOS('mac');
    } else {
      setSelectedOS('windows');
    }
  }, []);

  const builds = {
    windows: {
      title: 'Windows 10 & 11 (64-bit)',
      platform: 'Windows',
      fileName: 'InviSurf-Trial-v2.2.0-win-x64.exe',
      size: '84.2 MB',
      version: 'v2.2.0-trial',
      requirements: 'Windows 10 or Windows 11 (64-bit)',
      steps: [
        'Download and open the InviSurf trial installer',
        'Follow the quick setup steps to complete installation',
        'Open InviSurf to enjoy private, invisible browsing and Ghost Windows'
      ]
    },
    mac: {
      title: 'macOS Universal (Apple Silicon & Intel)',
      platform: 'macOS',
      fileName: 'InviSurf-Trial-v2.2.0-mac-universal.dmg',
      size: '91.8 MB',
      version: 'v2.2.0-trial',
      requirements: 'macOS 11.0 or newer (Apple M1-M4 & Intel)',
      steps: [
        'Open the downloaded InviSurf disk image file (.dmg)',
        'Drag the InviSurf icon into your Applications folder',
        'Open InviSurf from Applications to start browsing'
      ]
    }
  };

  const handleTriggerDownload = (os: 'windows' | 'mac') => {
    const file = builds[os].fileName;
    setDownloading(file);
    setDownloadSuccess(null);

    // Trigger download of trial package
    setTimeout(() => {
      const element = document.createElement('a');
      const sampleInstallerContent = `InviSurf Trial Installer (${file})\nPlatform: ${builds[os].platform}\nVersion: ${builds[os].version}\n\nTo install InviSurf, please run this setup on your computer.\nInviSurf shields your browsing window during screen sharing and video calls.`;
      const blob = new Blob([sampleInstallerContent], { type: 'application/octet-stream' });
      element.href = URL.createObjectURL(blob);
      element.download = file;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);

      setDownloading(null);
      setDownloadSuccess(file);
    }, 1200);
  };

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyEmail) return;
    setNotifySubmitted(true);
  };

  const currentBuild = builds[selectedOS];

  return (
    <div className="bg-[#0A0A0A] min-h-screen text-[#F8F8F8] font-sans relative pb-20 overflow-x-hidden">
      <SEO 
        title="Download InviSurf Free Trial - Windows & macOS Builds" 
        description="Download the InviSurf trial version for Windows and macOS. Shield your active browsing windows from Zoom, Microsoft Teams, Google Meet, and OBS Studio screen sharing."
      />

      {/* Background glow orbs */}
      <div className="absolute top-[-150px] left-1/2 -translate-x-1/2 w-[650px] h-[500px] bg-purple-950/20 blur-[140px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[-100px] right-10 w-[400px] h-[400px] bg-purple-900/10 blur-[120px] rounded-full pointer-events-none z-0" />

      {/* Page Header */}
      <section className="relative pt-20 pb-12 px-4 sm:px-6 lg:px-8 z-10 max-w-4xl mx-auto text-center space-y-4">
        <div className="flex justify-center mb-2">
          <Logo size={52} />
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Download InviSurf Trial
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Get the free evaluation version of InviSurf with full screen-sharing invisibility protection enabled. Test seamlessly on your Windows or Mac desktop.
        </p>
      </section>

      {/* Main Download Hub */}
      <section className="relative px-4 sm:px-6 lg:px-8 z-10 max-w-5xl mx-auto space-y-12">
        
        {/* Platform Switcher & Download Card */}
        <div className="bg-[#111111] border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl relative">
          
          {/* OS Switcher Tabs */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <button
              onClick={() => setSelectedOS('windows')}
              className={`flex items-center gap-2.5 px-6 py-3 rounded-2xl font-bold text-xs sm:text-sm transition-all cursor-pointer border ${
                selectedOS === 'windows'
                  ? 'bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-500/25'
                  : 'bg-black/40 text-zinc-400 border-white/10 hover:border-white/20 hover:text-white'
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span>Windows Build (x64)</span>
            </button>

            <button
              onClick={() => setSelectedOS('mac')}
              className={`flex items-center gap-2.5 px-6 py-3 rounded-2xl font-bold text-xs sm:text-sm transition-all cursor-pointer border ${
                selectedOS === 'mac'
                  ? 'bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-500/25'
                  : 'bg-black/40 text-zinc-400 border-white/10 hover:border-white/20 hover:text-white'
              }`}
            >
              <Apple className="w-4 h-4" />
              <span>macOS Universal Build</span>
            </button>
          </div>

          {/* Active Build Details Banner */}
          <div className="bg-black/40 border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            
            <div className="space-y-2 text-center md:text-left">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {currentBuild.title}
              </h2>
              <p className="text-xs text-zinc-400">
                Package: <span className="font-mono text-zinc-300">{currentBuild.fileName}</span> ({currentBuild.size}) • {currentBuild.version}
              </p>
              <p className="text-[11px] text-zinc-500">
                Requirements: {currentBuild.requirements}
              </p>
            </div>

            {/* Main Action Button */}
            <div className="flex flex-col items-center md:items-end gap-2 w-full md:w-auto">
              <button
                onClick={() => handleTriggerDownload(selectedOS)}
                disabled={downloading !== null}
                className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] hover:from-[#7C3AED] hover:to-[#5B21B6] text-white font-bold text-sm rounded-2xl shadow-xl shadow-purple-500/30 transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50"
              >
                {downloading ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>Preparing Trial Installer...</span>
                  </>
                ) : (
                  <>
                    <DownloadIcon className="w-5 h-5" />
                    <span>Download Free Trial ({currentBuild.platform})</span>
                  </>
                )}
              </button>

              <span className="text-[11px] text-zinc-400 font-mono flex items-center gap-1">
                <Shield className="w-3 h-3 text-emerald-400" />
                <span>Zero telemetry • Free 14-day evaluation</span>
              </span>
            </div>

          </div>

          {/* Download Success Confirmation */}
          {downloadSuccess && (
            <div className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl flex items-center gap-3 text-emerald-300 text-xs animate-fade-in">
              <CheckCircle className="w-5 h-5 flex-shrink-0 text-emerald-400" />
              <div>
                <strong>Download Initiated:</strong> <code>{downloadSuccess}</code> has been dispatched to your browser. Follow the setup steps below to start browsing invisibly.
              </div>
            </div>
          )}

          {/* Quick 3-Step Setup Instructions */}
          <div className="mt-10 pt-8 border-t border-white/10">
            <h3 className="text-xs font-mono uppercase tracking-wider text-purple-400 font-bold mb-4">
              Fast Installation Guide ({currentBuild.platform})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {currentBuild.steps.map((step, index) => (
                <div key={index} className="bg-black/30 border border-white/5 p-4 rounded-xl space-y-2">
                  <span className="w-6 h-6 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold font-mono flex items-center justify-center">
                    0{index + 1}
                  </span>
                  <p className="text-xs text-zinc-300 leading-relaxed font-sans">{step}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* FULL COMMERCIAL VERSION: COMING SOON BANNER */}
        <div className="bg-gradient-to-br from-[#13101d] to-[#0d0c14] border border-purple-500/20 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">

          <div className="max-w-2xl space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              InviSurf Full Commercial Version (Coming Soon)
            </h2>
            
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
              The upcoming Full Version unlocks central fleet management, cross-device encrypted profile synchronization, remote security policy enforcement, and audit logs for teams and organizations.
            </p>

            {/* Trial vs Full Feature Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs font-sans">
              <div className="bg-black/40 border border-white/10 p-4 rounded-xl space-y-2">
                <span className="font-bold text-white block">Free Trial Version (Available Now)</span>
                <ul className="space-y-1.5 text-zinc-400 text-[11px]">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Full Zoom, Teams & OBS Invisibility</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Single workstation installation</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    <span>14-day full feature evaluation</span>
                  </li>
                </ul>
              </div>

              <div className="bg-black/40 border border-purple-500/25 p-4 rounded-xl space-y-2">
                <span className="font-bold text-purple-300 block">Full Version (Coming Soon)</span>
                <ul className="space-y-1.5 text-zinc-300 text-[11px]">
                  <li className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    <span>Central Fleet Deployment & MDM Config</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    <span>Multi-device team licenses & SSO integration</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    <span>Compliance audit logging & priority support</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Notify Me Early Access Form */}
            <div className="pt-4">
              {notifySubmitted ? (
                <div className="p-4 bg-purple-500/15 border border-purple-500/30 rounded-xl text-purple-200 text-xs flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>You're on the early access notification list. We'll send you an announcement when the Full Version launches!</span>
                </div>
              ) : (
                <form onSubmit={handleNotifySubmit} className="flex flex-col sm:flex-row items-center gap-3">
                  <input
                    type="email"
                    required
                    value={notifyEmail}
                    onChange={(e) => setNotifyEmail(e.target.value)}
                    placeholder="Enter email for launch updates"
                    className="w-full sm:w-80 bg-black/60 border border-white/10 hover:border-white/20 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-xl px-4 py-3 text-xs text-white placeholder:text-zinc-600 focus:outline-none transition-all"
                  />
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-5 py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-purple-500/20 transition-all cursor-pointer whitespace-nowrap flex items-center justify-center gap-2"
                  >
                    <Bell className="w-3.5 h-3.5" />
                    <span>Notify Me on Full Launch</span>
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

      </section>
    </div>
  );
}
