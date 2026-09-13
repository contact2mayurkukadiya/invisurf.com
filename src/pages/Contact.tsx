import React, { useState } from 'react';
import { Mail, CheckCircle, Send, Shield, Lock, Copy, Check, MessageSquare, ArrowRight, AlertCircle } from 'lucide-react';
import SEO from '../seo';
import Logo from '../components/Logo';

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

  const targetEmail = 'invisibalsurface@gmail.com';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !subject || !description) return;

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          description: description.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        setSubmittedEmail(email.trim());
        setIsSuccess(true);

        if (onAddContact) {
          onAddContact(name, email, subject, description);
        }

        // Clear input fields
        setName('');
        setEmail('');
        setSubject('');
        setDescription('');
      } else {
        const message = data.message || 'Failed to transmit inquiry. Please check your connection or try again later.';
        setErrorMessage(message);
      }
    } catch (err: any) {
      console.error('Contact submission error:', err);
      setErrorMessage('A network error occurred while sending your inquiry. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(targetEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <div className="relative pb-20">
      <SEO 
        title="Contact Us - InviSurf Support & Inquiries" 
        description="Get in touch with the InviSurf team for trial questions, software deployment inquiries, and feedback. Send us a message directly."
      />

      {/* Background radial glow */}
      <div className="absolute top-[-150px] right-10 w-[550px] h-[500px] bg-purple-950/20 blur-[130px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[-100px] left-10 w-[400px] h-[400px] bg-purple-900/10 blur-[120px] rounded-full pointer-events-none z-0" />

      {/* Main Container */}
      <div className="relative pt-16 px-4 sm:px-6 lg:px-8 z-10 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Context & Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Get in Touch with InviSurf
              </h1>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Have questions about the trial version, compatibility with your conferencing software, or upcoming commercial features? Send us a direct inquiry.
              </p>
            </div>

            {/* Direct Email Card */}
            <div className="p-5 bg-[#111111] border border-white/10 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-zinc-300">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono text-zinc-400 block">Direct Inquiries</span>
                    <span className="text-xs font-medium text-white block">{targetEmail}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white transition-all cursor-pointer text-xs flex items-center gap-1.5"
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-[11px] text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="text-[11px]">Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed pt-1 border-t border-white/5">
                Every inquiry submitted through the form is routed directly to this address. Replies typically within 24 hours.
              </p>
            </div>

            {/* Privacy Promise */}
            <div className="p-5 bg-[#111111] border border-white/10 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-purple-400 text-xs font-semibold">
                <Lock className="w-4 h-4" />
                <span>Zero Telemetry & Confidentiality</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Your contact details are strictly used to respond to your inquiry. We never share, sell, or disclose correspondence to third parties.
              </p>
            </div>
          </div>

          {/* Right Column: Single Unified Form */}
          <div className="lg:col-span-7 bg-[#111111] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
            
            {isSuccess ? (
              <div className="text-center py-12 px-4 space-y-5 flex flex-col items-center justify-center animate-fade-in">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <div className="space-y-2 max-w-sm">
                  <h3 className="text-white font-bold text-xl">Inquiry Sent Successfully!</h3>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    Our team will review your message and reply to <strong className="text-purple-300">{submittedEmail || 'your email'}</strong>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsSuccess(false)}
                  className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold rounded-xl border border-white/10 transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-white/5 pb-4 mb-2">
                  <h2 className="text-white font-bold text-lg">Send a Message</h2>
                  <p className="text-zinc-400 text-xs mt-0.5">Fill in the details below to reach out directly.</p>
                </div>

                {/* Error Banner */}
                {errorMessage && (
                  <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-300 flex items-start gap-3">
                    <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <div className="font-semibold text-red-200">Notice</div>
                      <div className="leading-relaxed text-[11px] text-red-300">{errorMessage}</div>
                    </div>
                  </div>
                )}

                {/* 1. Name */}
                <div className="space-y-1.5">
                  <label htmlFor="contact_name" className="block text-xs font-medium text-zinc-300">
                    Name <span className="text-purple-400">*</span>
                  </label>
                  <input
                    id="contact_name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full bg-[#0A0A0A] border border-white/10 hover:border-white/20 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-xl px-4 py-3 text-xs text-white placeholder:text-zinc-600 focus:outline-none transition-all"
                  />
                </div>

                {/* 2. Email */}
                <div className="space-y-1.5">
                  <label htmlFor="contact_email" className="block text-xs font-medium text-zinc-300">
                    Email Address <span className="text-purple-400">*</span>
                  </label>
                  <input
                    id="contact_email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full bg-[#0A0A0A] border border-white/10 hover:border-white/20 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-xl px-4 py-3 text-xs text-white placeholder:text-zinc-600 focus:outline-none transition-all"
                  />
                </div>

                {/* 3. Subject */}
                <div className="space-y-1.5">
                  <label htmlFor="contact_subject" className="block text-xs font-medium text-zinc-300">
                    Subject <span className="text-purple-400">*</span>
                  </label>
                  <input
                    id="contact_subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Trial version inquiry, Windows/Mac support, or Feature question"
                    className="w-full bg-[#0A0A0A] border border-white/10 hover:border-white/20 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-xl px-4 py-3 text-xs text-white placeholder:text-zinc-600 focus:outline-none transition-all"
                  />
                </div>

                {/* 4. Description */}
                <div className="space-y-1.5">
                  <label htmlFor="contact_description" className="block text-xs font-medium text-zinc-300">
                    Description <span className="text-purple-400">*</span>
                  </label>
                  <textarea
                    id="contact_description"
                    required
                    rows={5}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Please detail your question, operating system version, or requirements..."
                    className="w-full bg-[#0A0A0A] border border-white/10 hover:border-white/20 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-xl px-4 py-3 text-xs text-white placeholder:text-zinc-600 focus:outline-none transition-all resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 px-6 bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] hover:from-[#7C3AED] hover:to-[#5B21B6] text-white text-xs font-bold rounded-xl shadow-lg shadow-purple-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sending...</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      <span>Send Inquiry</span>
                    </span>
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
