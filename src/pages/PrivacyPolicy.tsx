import React from 'react';
import { Shield, Lock, EyeOff, CheckCircle2, Mail } from 'lucide-react';
import SEO from '../seo';
import Logo from '../components/Logo';

export default function PrivacyPolicy() {
  return (
    <div className="bg-[#0A0A0A] min-h-screen text-[#F8F8F8] font-sans relative pb-24 overflow-x-hidden">
      <SEO 
        title="Privacy Policy - InviSurf Browser" 
        description="InviSurf Privacy Policy: Zero telemetry, no data collection, and 100% local computer storage. We respect your complete privacy."
      />

      {/* Ambient background glow */}
      <div className="absolute top-[-160px] left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-purple-950/20 blur-[140px] rounded-full pointer-events-none z-0" />

      {/* Header */}
      <section className="relative pt-20 pb-12 px-4 sm:px-6 lg:px-8 z-10 max-w-4xl mx-auto text-center space-y-3">
        <div className="flex justify-center mb-3">
          <Logo size={48} />
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          Last updated: September 2026. Your privacy is simple: we do not track you, collect your data, or monitor your browsing.
        </p>
      </section>

      {/* Policy Content */}
      <section className="relative px-4 sm:px-6 lg:px-8 z-10 max-w-4xl mx-auto">
        <div className="bg-[#111111] border border-white/10 rounded-3xl p-6 sm:p-10 space-y-8 shadow-xl text-zinc-300 text-sm leading-relaxed">
          
          {/* Summary Box */}
          <div className="p-5 rounded-2xl bg-purple-500/10 border border-purple-500/20 space-y-2">
            <h2 className="text-white font-bold text-base flex items-center gap-2">
              <Shield className="w-4 h-4 text-purple-400" />
              <span>Our Privacy Pledge</span>
            </h2>
            <p className="text-xs text-zinc-300">
              InviSurf was created specifically to give you absolute privacy and peace of mind. We do not sell ads, we do not log your activity, and we never collect personal browsing data.
            </p>
          </div>

          {/* Section 1 */}
          <div className="space-y-2.5">
            <h2 className="text-white font-bold text-lg">1. Information We Do Not Collect</h2>
            <p>
              When you download and use the InviSurf browser on your computer:
            </p>
            <ul className="space-y-2 pt-1">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>We do not collect or monitor the websites you visit or search queries you type.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>We do not record your keystrokes, passwords, or downloaded files.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>We do not send telemetry or usage tracking data to remote servers.</span>
              </li>
            </ul>
          </div>

          {/* Section 2 */}
          <div className="space-y-2.5">
            <h2 className="text-white font-bold text-lg">2. Local Storage on Your Device</h2>
            <p>
              All browsing data—including your bookmarks, browsing history, saved passwords, and cookies—remains stored locally on your personal device. You have full control to clear your browsing history or cookies at any time from the browser settings.
            </p>
          </div>

          {/* Section 3 */}
          <div className="space-y-2.5">
            <h2 className="text-white font-bold text-lg">3. Incognito Windows</h2>
            <p>
              When you use Incognito Windows in InviSurf, your session data (temporary files, session cookies, and temporary browsing history) is automatically discarded as soon as you close the window, leaving zero traces on your computer.
            </p>
          </div>

          {/* Section 4 */}
          <div className="space-y-2.5">
            <h2 className="text-white font-bold text-lg">4. Contact Information</h2>
            <p>
              If you submit an inquiry through our contact form, we use your provided name, email address, and message solely to respond to your question. We never share or sell your contact information to third parties or marketing lists.
            </p>
          </div>

          {/* Section 5 */}
          <div className="space-y-2.5 pt-4 border-t border-white/5">
            <h2 className="text-white font-bold text-lg">5. Contact Us</h2>
            <p>
              If you have any questions or feedback regarding our privacy commitments, please reach out to us directly:
            </p>
            <div className="flex items-center gap-2 text-purple-400 pt-1 font-mono text-xs">
              <Mail className="w-4 h-4" />
              <span>invisibalsurface@gmail.com</span>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
