'use client';

import React, { useState } from 'react';
import { apiUrl } from '../lib/api';
import { Mail, CheckCircle, Send, Lock, Copy, Check, AlertCircle } from 'lucide-react';
import SEO from '../seo';
import { trackEvent } from '../analytics';

interface ContactProps {
  onAddContact?: (name: string, email: string, subject: string, description: string) => void;
}

export default function Contact({ onAddContact }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const targetEmail = 'support@invisurf.com';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !subject || !description) return;

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch(apiUrl('/api/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          description: description.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        trackEvent('contact_submit', { status: 'success', page_path: '/contact' });
        setSubmittedEmail(email.trim());
        setIsSuccess(true);
        if (onAddContact) onAddContact(name, email, subject, description);
        setName('');
        setEmail('');
        setSubject('');
        setDescription('');
      } else {
        trackEvent('contact_submit', { status: 'error', page_path: '/contact' });
        setErrorMessage(
          data.message || 'Failed to send your inquiry. Please check your connection or try again later.'
        );
      }
    } catch (err) {
      console.error('Contact submission error:', err);
      setErrorMessage('A network error occurred while sending your inquiry. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyEmail = () => {
    trackEvent('email_copy', { page_path: '/contact' });
    navigator.clipboard.writeText(targetEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <div className="relative bg-black pb-24">
      <SEO
        title="Contact Us - InviSurf Support & Inquiries"
        description="Get in touch with the InviSurf team for trial questions, software deployment inquiries, and feedback. Send us a message directly."
      />

      <div className="uizard-page-hero-bg pt-16 sm:pt-20 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.025em] leading-[1.08] uizard-hero-heading">
                Get in touch
              </h1>
              <p className="text-white/70 text-[15px] leading-relaxed">
                Questions about the trial version, conferencing compatibility, or upcoming team features? Send us a direct message.
              </p>
            </div>

            <div className="uizard-card-dark p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-[#6419ff]/20 border border-[#a881fe]/30 flex items-center justify-center text-[#c7afff] flex-shrink-0">
                    <Mail className="w-4 h-4" strokeWidth={1.9} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] uppercase tracking-wider text-white/45 block">
                      Direct email
                    </span>
                    <span className="text-[13px] font-semibold text-white truncate block">
                      {targetEmail}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-white/85 hover:text-white transition-colors cursor-pointer text-xs flex items-center gap-1.5 flex-shrink-0"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#61b1ff]" />
                      <span className="text-[#61b1ff]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-white/55 leading-relaxed pt-2 border-t border-white/[0.08]">
                Messages sent through this form go straight to this inbox. Replies typically arrive within 24 hours.
              </p>
            </div>

            <div className="uizard-card-dark p-5 space-y-2">
              <div className="flex items-center gap-2 text-white text-[13px] font-bold">
                <Lock className="w-4 h-4 text-[#a881fe]" strokeWidth={1.9} />
                <span>Confidentiality pledge</span>
              </div>
              <p className="text-xs text-white/55 leading-relaxed">
                Your contact details are used solely to reply to your inquiry. We never share, sell, or disclose correspondence.
              </p>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7 uizard-card-dark p-6 sm:p-8">
            {isSuccess ? (
              <div className="text-center py-12 px-4 space-y-5 flex flex-col items-center justify-center animate-fade-in">
                <div className="w-14 h-14 rounded-2xl bg-[#1e90ff]/15 border border-[#61b1ff]/35 flex items-center justify-center text-[#61b1ff]">
                  <CheckCircle className="w-7 h-7" />
                </div>
                <div className="space-y-2 max-w-sm">
                  <h3 className="text-white font-bold text-xl">Message sent</h3>
                  <p className="text-white/65 text-sm leading-relaxed">
                    We will review your inquiry and reply to{' '}
                    <strong className="text-white">{submittedEmail || 'your email'}</strong>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsSuccess(false)}
                  className="btn-uizard-blue h-[42px] px-5 rounded-[8px] text-[14px]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-white/[0.1] pb-4">
                  <h2 className="text-white font-bold text-xl tracking-[-0.01em]">
                    Send a message
                  </h2>
                  <p className="text-white/55 text-xs mt-1">
                    Fill in the details below and we will get back to you directly.
                  </p>
                </div>

                {errorMessage && (
                  <div className="p-3.5 bg-red-500/10 border border-red-500/25 rounded-xl text-xs text-red-300 flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                    <div className="leading-relaxed">{errorMessage}</div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact_name" className="block text-xs font-semibold text-white/80">
                      Name <span className="text-[#a881fe]">*</span>
                    </label>
                    <input
                      id="contact_name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full bg-black border border-white/[0.12] hover:border-white/[0.24] focus:border-[#a881fe] rounded-xl px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/30 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact_email" className="block text-xs font-semibold text-white/80">
                      Email <span className="text-[#a881fe]">*</span>
                    </label>
                    <input
                      id="contact_email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full bg-black border border-white/[0.12] hover:border-white/[0.24] focus:border-[#a881fe] rounded-xl px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/30 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact_subject" className="block text-xs font-semibold text-white/80">
                    Subject <span className="text-[#a881fe]">*</span>
                  </label>
                  <input
                    id="contact_subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Trial inquiry, Windows/Mac support, or feature question"
                    className="w-full bg-black border border-white/[0.12] hover:border-white/[0.24] focus:border-[#a881fe] rounded-xl px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/30 focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact_description" className="block text-xs font-semibold text-white/80">
                    Message <span className="text-[#a881fe]">*</span>
                  </label>
                  <textarea
                    id="contact_description"
                    required
                    rows={5}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your question, OS version, or requirements..."
                    className="w-full bg-black border border-white/[0.12] hover:border-white/[0.24] focus:border-[#a881fe] rounded-xl px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/30 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-uizard-purple w-full h-[46px] rounded-[10px] text-[15px]"
                >
                  {isLoading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sending…</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
