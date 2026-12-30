import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Phone, Mail, User, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import Reveal from './Reveal';
import { COMPANY_DETAILS } from '../constants/contact';
import { trackLead, trackWhatsAppClick } from '../utils/analytics';

interface QuickCallbackCTAProps {
  source: string;
  badgeText?: string;
  heading: string;
  subheading: string;
  defaultTopic: string;
  topics?: string[];
  whatsappMessage?: string;
}

const DEFAULT_TOPICS = [
  'AI Calling Agents',
  'Genquantaa GTM OS',
  'Agentic AI',
  'Custom Software & Web',
  'LLM & Data Solutions',
];

/**
 * Balanced two-column low-friction lead capture card for high-traffic landing pages.
 */
const QuickCallbackCTA: React.FC<QuickCallbackCTAProps> = ({
  source,
  badgeText = 'Fast 15-Min Architecture Callback',
  heading,
  subheading,
  defaultTopic,
  topics = DEFAULT_TOPICS,
  whatsappMessage = 'Hi ANVRiksh team, I would like a quick demo and consultation.',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(defaultTopic);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus('idle');

    const SERVICE_ID = 'service_ida6rx5';
    const TEMPLATE_ID = 'template_y98vp1n';
    const PUBLIC_KEY = 'oH3PozDzDNnz1dWJz';

    const emailSubject = `Callback Request (${topic}) — ${name || email}`;
    const templateParams = {
      subject: emailSubject,
      title: emailSubject,
      reply_to: email,
      user_name: name || 'Website Visitor',
      user_email: email,
      user_phone: phone,
      user_company: `Quick Callback (${source})`,
      message: `[QUICK CALLBACK REQUEST]\nSource: ${source}\nTopic: ${topic}\nPhone / WhatsApp: ${phone}`,
    };

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then(() => {
        setLoading(false);
        setStatus('success');
        trackLead(source, { topic });
        setName('');
        setEmail('');
        setPhone('');
      })
      .catch(() => {
        setLoading(false);
        setStatus('error');
      });
  };

  return (
    <section
      className="py-12 sm:py-16 bg-[#F4F7EE] relative overflow-hidden"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <Reveal variant="up" duration={700}>
          <div className="relative rounded-[28px] sm:rounded-[34px] bg-white border border-[#D5E1CE] p-6 sm:p-10 lg:p-12 shadow-[0_18px_48px_rgba(0,61,43,0.07)] overflow-hidden">
            {/* Subtle Ambient Emerald Corner Glow */}
            <div
              className="absolute -top-24 -right-24 w-72 h-72 rounded-full pointer-events-none opacity-45"
              style={{ background: 'radial-gradient(circle, #E3EDE0 0%, transparent 70%)', filter: 'blur(40px)' }}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
              {/* Left Column: Value Prop, Topic Pills & WhatsApp Option */}
              <div className="lg:col-span-6 space-y-5 text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E3EDE0] border border-[#D3E2CF] text-[11px] font-bold text-[#003D2B]">
                  <Sparkles className="w-3.5 h-3.5 text-[#003D2B]" />
                  <span>{badgeText}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-[800] text-[#141912] tracking-[-0.03em] leading-[1.12]">
                  {heading}
                </h2>

                <p className="text-sm sm:text-[15px] text-[#4E5B49] leading-relaxed">
                  {subheading}
                </p>

                {topics.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#6B7866]">
                      Select Focus Area
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {topics.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTopic(item)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                            topic === item
                              ? 'bg-[#003D2B] text-white border-[#003D2B] shadow-2xs'
                              : 'bg-[#F4F7EE] text-[#4E5B49] border-[#D5E1CE] hover:border-[#003D2B] hover:text-[#003D2B]'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t border-[#EAEFE5] flex flex-col sm:flex-row sm:items-center gap-3.5">
                  <a
                    href={`https://wa.me/${COMPANY_DETAILS.primaryPhoneRaw}?text=${encodeURIComponent(whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick(`${source}_quick_cta`)}
                    className="inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-full bg-[#E3EDE0] hover:bg-[#D5E1CE] border border-[#B8D0AF] text-[#003D2B] text-xs font-bold transition-all hover:scale-[1.02] shrink-0"
                  >
                    <i className="fab fa-whatsapp text-sm" />
                    <span>WhatsApp Instant Chat</span>
                  </a>
                  <span className="text-xs text-[#6B7866] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#003D2B] shrink-0" />
                    <span>Direct engineer callback &bull; No spam</span>
                  </span>
                </div>
              </div>

              {/* Right Column: Clean Enclosed Form Box */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl sm:rounded-3xl bg-[#F4F7EE] border border-[#D5E1CE] p-5 sm:p-7">
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <div>
                      <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                        <User className="w-3 h-3 text-[#003D2B]" />
                        <span>Full Name *</span>
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        placeholder="Your full name"
                        className="w-full bg-white border border-[#D5E1CE] rounded-xl px-4 py-2.5 text-sm text-[#141912] placeholder-[#8F9E8B] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                          <Mail className="w-3 h-3 text-[#003D2B]" />
                          <span>Work Email *</span>
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          placeholder="you@company.com"
                          className="w-full bg-white border border-[#D5E1CE] rounded-xl px-4 py-2.5 text-sm text-[#141912] placeholder-[#8F9E8B] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                          <Phone className="w-3 h-3 text-[#003D2B]" />
                          <span>Phone / WhatsApp *</span>
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                          placeholder="+91 98765 43210"
                          className="w-full bg-white border border-[#D5E1CE] rounded-xl px-4 py-2.5 text-sm text-[#141912] placeholder-[#8F9E8B] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full mt-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white bg-[#003D2B] hover:bg-[#022D20] shadow-[0_8px_22px_rgba(0,61,43,0.22)] transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 cursor-pointer"
                    >
                      {loading ? (
                        <>
                          <i className="fas fa-spinner fa-spin text-xs" />
                          <span>Sending Request...</span>
                        </>
                      ) : (
                        <>
                          <span>Request Callback ({topic})</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>

                    {status === 'success' && (
                      <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Callback requested! Our technical team will connect with you shortly.</span>
                      </div>
                    )}

                    {status === 'error' && (
                      <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-800 text-xs flex items-center gap-2">
                        <i className="fas fa-exclamation-circle text-red-600 shrink-0" />
                        <span>Delivery failed. Please use WhatsApp or email {COMPANY_DETAILS.email}.</span>
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default QuickCallbackCTA;
