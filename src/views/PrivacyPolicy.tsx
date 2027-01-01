'use client';

import { Shield, CheckCircle2, Mail } from 'lucide-react';
import SEO from '../seo';

export default function PrivacyPolicy() {
  return (
    <div className="relative bg-black pb-24">
      <SEO
        title="Privacy Policy - InviSurf Browser"
        description="InviSurf Privacy Policy: Zero telemetry, no data collection, and 100% local computer storage. We respect your complete privacy."
      />

      <section className="uizard-page-hero-bg pt-20 pb-12 px-4 sm:px-6 lg:px-8 text-center space-y-3">
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.025em] uizard-hero-heading">
          Privacy Policy
        </h1>
        <p className="text-white/65 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          Last updated: September 2026. We do not track you, collect your data, or monitor your browsing.
        </p>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        <div className="uizard-card-dark p-7 sm:p-10 space-y-8 text-white/75 text-[15px] leading-relaxed">
          <div className="p-5 rounded-xl bg-[#6419ff]/12 border border-[#a881fe]/30 space-y-2">
            <h2 className="text-white font-bold text-base flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#a881fe]" strokeWidth={2} />
              <span>Our Privacy Pledge</span>
            </h2>
            <p className="text-[14px] text-white/80 leading-relaxed">
              InviSurf was created to give you privacy and peace of mind. We do not sell ads, log your activity, or collect personal browsing data.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-white font-bold text-lg">Information We Do Not Collect</h2>
            <p className="text-white/65">
              When you download and use the InviSurf browser on your computer:
            </p>
            <ul className="space-y-2 pt-1 text-[14px] text-white/85">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#61b1ff] flex-shrink-0 mt-0.5" strokeWidth={2} />
                <span>We do not collect or monitor the websites you visit or search queries you type.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#61b1ff] flex-shrink-0 mt-0.5" strokeWidth={2} />
                <span>We do not record your keystrokes, passwords, or downloaded files.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#61b1ff] flex-shrink-0 mt-0.5" strokeWidth={2} />
                <span>We do not send telemetry or usage tracking data to remote servers.</span>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-white font-bold text-lg">Local Storage on Your Device</h2>
            <p className="text-white/65">
              All browsing data, including bookmarks, history, saved passwords, and cookies, remains stored locally on your personal device. You can clear history or cookies at any time from browser settings.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-white font-bold text-lg">Incognito Windows</h2>
            <p className="text-white/65">
              When you use Incognito Windows in InviSurf, session data (temporary files, session cookies, and temporary history) is automatically discarded as soon as you close the window, leaving zero traces on your computer.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-white font-bold text-lg">Contact Information</h2>
            <p className="text-white/65">
              If you submit an inquiry through our contact form, we use your provided name, email address, and message solely to respond to your question. We never share or sell contact information to third parties.
            </p>
          </div>

          <div className="space-y-2.5 pt-6 border-t border-white/[0.1]">
            <h2 className="text-white font-bold text-lg">Contact Us</h2>
            <p className="text-white/65">
              If you have questions or feedback about our privacy commitments, email us directly:
            </p>
            <a
              href="mailto:support@invisurf.com"
              className="inline-flex items-center gap-2 text-[#a881fe] hover:text-white transition-colors pt-1 font-mono text-xs hover:underline link-underline"
            >
              <Mail className="w-4 h-4" />
              <span>support@invisurf.com</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
