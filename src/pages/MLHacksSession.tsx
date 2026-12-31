import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import {
  Calendar,
  Clock,
  Video,
  Download,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  Workflow,
  Cpu,
  Target,
  BarChart3,
  Lightbulb,
  Users,
  Sparkles,
} from 'lucide-react';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import { COMPANY_DETAILS } from '../constants/contact';
import { trackCTA, trackLead, trackWhatsAppClick } from '../utils/analytics';

const KNIME_DOWNLOAD_URL = 'https://www.knime.com/downloads';
const WHATSAPP_COMMUNITY_URL = 'https://chat.whatsapp.com/KrESkmwFQoq8nYWkxs00XL?s=cl&p=a&iam=2';

const LEARNING_OUTCOMES = [
  {
    step: '01',
    title: 'Build a Workflow in KNIME',
    desc: 'Set up your visual data-to-prediction pipeline cleanly (`Read Data → Train Model → Predict`) with zero setup headaches.',
    icon: <Workflow className="w-5 h-5 text-[#003D2B]" />,
  },
  {
    step: '02',
    title: 'Train an ML Model',
    desc: 'Split datasets cleanly and train your first supervised machine learning classifier live in just 5 minutes.',
    icon: <Cpu className="w-5 h-5 text-[#003D2B]" />,
  },
  {
    step: '03',
    title: 'Make Predictions',
    desc: 'Run live test inference and inspect real model predictions (like Iris Versicolor classification at 98.7% confidence).',
    icon: <Target className="w-5 h-5 text-[#003D2B]" />,
  },
  {
    step: '04',
    title: 'Evaluate Results',
    desc: 'Understand accuracy scores, confidence metrics, and evaluation nodes to spot trustworthy model outputs.',
    icon: <BarChart3 className="w-5 h-5 text-[#003D2B]" />,
  },
  {
    step: '05',
    title: 'Real-World Use Case',
    desc: 'See how software engineers, analysts, and startups bridge visual KNIME workflows with practical business AI workflows.',
    icon: <Lightbulb className="w-5 h-5 text-[#003D2B]" />,
  },
];

const PARTICIPANT_ROLES = [
  'Student',
  'Developer / Engineer',
  'Working Professional',
  'Founder / Entrepreneur',
  'Curious About AI/ML',
];

const KNIME_STATUS_OPTIONS = [
  'Will download before session',
  'Already installed KNIME',
  'Need setup guidance',
];

const MLHacksSession: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState(PARTICIPANT_ROLES[0]);
  const [organization, setOrganization] = useState('');
  const [city, setCity] = useState('');
  const [knimeStatus, setKnimeStatus] = useState(KNIME_STATUS_OPTIONS[0]);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus('idle');

    const SERVICE_ID = 'service_ida6rx5';
    const TEMPLATE_ID = 'template_y98vp1n';
    const PUBLIC_KEY = 'oH3PozDzDNnz1dWJz';

    const messagePayload = [
      `[LIVE SESSION REGISTRATION — ML HACKS]`,
      `Session: ML HACKS — Build Your First ML Model in 5 Minutes`,
      `Schedule: Sunday, 3 January 2027 • 6:00 PM IST • Online (Google Meet)`,
      `Participant Name: ${fullName}`,
      `Email (for Meet link): ${email}`,
      `Phone / WhatsApp: ${phone}`,
      `Profile / Role: ${role}`,
      `College / Organization: ${organization || 'Not specified'}`,
      `City: ${city || 'Not specified'}`,
      `KNIME Platform Status: ${knimeStatus}`,
      `Questions / Expectations: ${question || 'None added'}`,
    ].join('\n');

    const emailSubject = `ML Hacks Registration — ${fullName} (${role})`;
    const templateParams = {
      subject: emailSubject,
      title: emailSubject,
      reply_to: email,
      user_name: fullName,
      user_email: email,
      user_phone: phone,
      user_company: `ML Hacks Registration (${role})`,
      message: messagePayload,
    };

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then(() => {
        setLoading(false);
        setStatus('success');
        trackLead('ml_hacks_registration', {
          role,
          knimeStatus,
        });
        setFullName('');
        setEmail('');
        setPhone('');
        setOrganization('');
        setCity('');
        setQuestion('');
      })
      .catch(() => {
        setLoading(false);
        setStatus('error');
      });
  };

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Event',
        name: 'ML HACKS: Build Your First ML Model in 5 Minutes',
        description:
          'Hands-on practical live online session by ANVRiksh Tech Solutions LLP. Learn to build a KNIME workflow, train an ML model, make predictions, evaluate results, and apply a real-world AI/ML use case.',
        startDate: '2027-01-03T18:00:00+05:30',
        endDate: '2027-01-03T19:00:00+05:30',
        eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
        eventStatus: 'https://schema.org/EventScheduled',
        isAccessibleForFree: true,
        image: ['https://anvriksh.com/ml_hacks_session_poster.jpg'],
        url: 'https://anvriksh.com/ml-hacks',
        location: {
          '@type': 'VirtualLocation',
          url: 'https://anvriksh.com/ml-hacks',
          name: 'Google Meet (Live Online Session)',
        },
        organizer: {
          '@type': 'Organization',
          name: 'ANVRiksh Tech Solutions LLP',
          url: 'https://anvriksh.com',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'ANVRiksh', item: 'https://anvriksh.com/' },
          { '@type': 'ListItem', position: 2, name: 'ML Hacks Live Session', item: 'https://anvriksh.com/ml-hacks' },
        ],
      },
    ],
  };

  return (
    <div
      className="min-h-screen bg-[#F4F7EE] text-[#141912] pt-28 sm:pt-36 pb-20 sm:pb-28 relative overflow-hidden"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <SEO
        title="ML HACKS: Build Your First ML Model in 5 Minutes (3 Jan 2027) | ANVRiksh"
        description="Register for ANVRiksh's free hands-on live session on Sunday, 3 January 2027 at 6:00 PM IST via Google Meet. Download KNIME Analytics Platform and build your first ML model live."
        keywords="ML Hacks ANVRiksh, Build ML Model KNIME workshop, free machine learning live session India, KNIME workflow tutorial, Google Meet AI ML session 3 January 2027"
        canonicalUrl="https://anvriksh.com/ml-hacks"
        ogImage="/ml_hacks_session_poster.jpg"
        structuredData={structuredData}
      />

      {/* Ambient Atmospheric Grid & Glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#E3EDE0] via-[#F4F7EE] to-[#F4F7EE]" />
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#526B3D0A_1px,transparent_1px),linear-gradient(to_bottom,#526B3D0A_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container mx-auto px-5 max-w-7xl relative z-10">
        {/* ————————————————— 1. HERO HEADER & EVENT HIGHLIGHTS ————————————————— */}
        <Reveal variant="up" duration={700}>
          <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#07261B] border border-[#1E563E] rounded-full text-[#C6F56F] text-xs font-bold mb-5 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span>ANVRiksh Presents • Live Online Practical Session</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-[800] leading-[1.08] mb-5 text-[#141912] tracking-[-0.035em]">
              ML HACKS: Build Your First <span className="text-[#003D2B]">ML Model in 5 Minutes</span>
            </h1>

            <p className="text-base sm:text-lg text-[#4E5B49] max-w-3xl mx-auto leading-relaxed mb-8">
              A hands-on practical workshop using <strong className="text-[#141912]">KNIME Analytics Platform</strong>. Open to students, developers, working professionals, entrepreneurs, and anyone curious about AI &amp; Machine Learning.
            </p>

            {/* Schedule Strip */}
            <div className="inline-grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full max-w-3xl mx-auto">
              <div className="bg-white border border-[#D5E1CE] rounded-2xl px-5 py-3.5 shadow-2xs flex items-center gap-3 text-left">
                <span className="w-10 h-10 rounded-xl bg-[#E3EDE0] border border-[#D3E2CF] flex items-center justify-center text-[#003D2B] shrink-0">
                  <Calendar className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#6B7866]">Date</div>
                  <div className="text-sm font-[800] text-[#141912]">3 January 2027 (Sun)</div>
                </div>
              </div>

              <div className="bg-white border border-[#D5E1CE] rounded-2xl px-5 py-3.5 shadow-2xs flex items-center gap-3 text-left">
                <span className="w-10 h-10 rounded-xl bg-[#E3EDE0] border border-[#D3E2CF] flex items-center justify-center text-[#003D2B] shrink-0">
                  <Clock className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#6B7866]">Time</div>
                  <div className="text-sm font-[800] text-[#141912]">6:00 PM IST (Evening)</div>
                </div>
              </div>

              <div className="bg-white border border-[#D5E1CE] rounded-2xl px-5 py-3.5 shadow-2xs flex items-center gap-3 text-left">
                <span className="w-10 h-10 rounded-xl bg-[#E3EDE0] border border-[#D3E2CF] flex items-center justify-center text-[#003D2B] shrink-0">
                  <Video className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#6B7866]">Format</div>
                  <div className="text-sm font-[800] text-[#141912]">Online • Google Meet</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ————————————————— 2. POSTER + KNIME SETUP + REGISTRATION FORM ————————————————— */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* LEFT COLUMN: Official Session Poster & KNIME Platform Download Card */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal variant="left">
              <div className="rounded-[28px] overflow-hidden bg-[#061C14] border border-[#1E4735] shadow-[0_20px_50px_rgba(0,61,43,0.18)] p-2.5">
                <img
                  src="/ml_hacks_session_poster.jpg"
                  alt="ANVRiksh Presents ML Hacks — Build Your First ML Model in 5 Minutes on 3 January 2027 at 6 PM IST"
                  className="w-full h-auto rounded-[20px] object-cover"
                />
              </div>
            </Reveal>

            {/* Required Pre-Session Download Card: KNIME Analytics Platform */}
            <Reveal variant="up">
              <div className="rounded-[28px] bg-gradient-to-br from-[#003D2B] via-[#004A35] to-[#01251A] text-white p-7 border border-[#005A3E] shadow-[0_18px_44px_rgba(0,61,43,0.20)] relative overflow-hidden">
                <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-lime-400/15 blur-2xl pointer-events-none" />
                <div className="relative z-10 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold text-[#C6F56F]">
                    <Download className="w-3.5 h-3.5" />
                    <span>Pre-Session Software Setup (Free)</span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-[800] tracking-tight">
                    Download KNIME Analytics Platform
                  </h2>

                  <p className="text-sm text-white/80 leading-relaxed">
                    We will build our live ML workflow inside <strong className="text-white">KNIME Analytics Platform</strong> during the session. Please download and install it before Sunday, 3 January 2027 (6:00 PM IST) so you can build along hands-on.
                  </p>

                  <div className="space-y-2 text-xs text-emerald-100/90 bg-white/5 border border-white/10 rounded-2xl p-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C6F56F] shrink-0" />
                      <span>100% Free &amp; Open-Source Desktop Platform</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C6F56F] shrink-0" />
                      <span>Available for Windows, macOS &amp; Linux</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C6F56F] shrink-0" />
                      <span>No prior coding experience mandatory</span>
                    </div>
                  </div>

                  <a
                    href={KNIME_DOWNLOAD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackCTA('Download KNIME Platform - ML Hacks', KNIME_DOWNLOAD_URL)}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#C6F56F] hover:bg-[#d5fa8c] text-[#07261B] text-sm font-[800] shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download KNIME Platform Now</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* RIGHT COLUMN: Live Registration Form -> info@anvriksh.com */}
          <div id="register-form" className="lg:col-span-7">
            <Reveal variant="right">
              <div className="bg-white rounded-[28px] sm:rounded-[34px] p-7 sm:p-10 border border-[#D5E1CE] shadow-[0_18px_48px_rgba(0,61,43,0.08)]">
                <div className="mb-7">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E3EDE0] border border-[#D3E2CF] text-[11px] font-bold text-[#003D2B] mb-3">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Free Registration • Limited Interactive Seats</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-[800] text-[#141912] tracking-[-0.025em]">
                    Register Now for ML HACKS
                  </h2>
                  <p className="text-sm text-[#4E5B49] mt-1.5">
                    Fill in your details to reserve your seat. Your registration is collected at{' '}
                    <span className="font-semibold text-[#003D2B]">{COMPANY_DETAILS.email}</span> and we will send the Google Meet joining link directly to your email &amp; WhatsApp.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-1.5 block">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full bg-[#F4F7EE] border border-[#D5E1CE] rounded-xl px-4 py-3 text-sm text-[#141912] placeholder-[#8F9E8B] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-1.5 block">
                        Email Address (For Meet Link) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full bg-[#F4F7EE] border border-[#D5E1CE] rounded-xl px-4 py-3 text-sm text-[#141912] placeholder-[#8F9E8B] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-1.5 block">
                        WhatsApp / Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full bg-[#F4F7EE] border border-[#D5E1CE] rounded-xl px-4 py-3 text-sm text-[#141912] placeholder-[#8F9E8B] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-1.5 block">
                        I am a <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full bg-[#F4F7EE] border border-[#D5E1CE] rounded-xl px-4 py-3 text-sm text-[#141912] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all"
                      >
                        {PARTICIPANT_ROLES.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-1.5 block">
                        College / Company Name
                      </label>
                      <input
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Optional"
                        className="w-full bg-[#F4F7EE] border border-[#D5E1CE] rounded-xl px-4 py-3 text-sm text-[#141912] placeholder-[#8F9E8B] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-1.5 block">
                        City
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g., Belgaum, Bengaluru..."
                        className="w-full bg-[#F4F7EE] border border-[#D5E1CE] rounded-xl px-4 py-3 text-sm text-[#141912] placeholder-[#8F9E8B] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-2 block">
                      KNIME Analytics Platform Readiness
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {KNIME_STATUS_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setKnimeStatus(opt)}
                          className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                            knimeStatus === opt
                              ? 'bg-[#003D2B] text-white border-[#003D2B] shadow-2xs'
                              : 'bg-[#F4F7EE] text-[#4E5B49] border-[#D5E1CE] hover:border-[#003D2B] hover:text-[#003D2B]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-1.5 block">
                      Questions or Topics You Want Covered (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder="Any specific ML or KNIME workflow questions you would like us to answer live..."
                      className="w-full bg-[#F4F7EE] border border-[#D5E1CE] rounded-xl px-4 py-3 text-sm text-[#141912] placeholder-[#8F9E8B] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all resize-none"
                    />
                  </div>

                  {status === 'success' && (
                    <div className="p-5 sm:p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 font-[800] text-sm sm:text-base">
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                          <span>Seat Reserved for ML HACKS (3 Jan 2027 • 6:00 PM IST)!</span>
                        </div>
                        <p className="text-emerald-800 leading-relaxed">
                          Your registration has been received by our team at <strong>{COMPANY_DETAILS.email}</strong>. Join the WhatsApp Community below to receive the Google Meet link, session updates, and sample datasets!
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2.5">
                        <a
                          href={WHATSAPP_COMMUNITY_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => {
                            trackWhatsAppClick('ml_hacks_community_post_submit');
                            trackCTA('Join ML Hacks WhatsApp Community', WHATSAPP_COMMUNITY_URL);
                          }}
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-[800] shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
                        >
                          <i className="fab fa-whatsapp text-base" />
                          <span>Join ML Hacks WhatsApp Community</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>

                        <a
                          href={KNIME_DOWNLOAD_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackCTA('Download KNIME Platform - Success Box', KNIME_DOWNLOAD_URL)}
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#E3EDE0] border border-[#003D2B]/30 text-[#003D2B] text-xs font-bold transition-all"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download KNIME</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {status === 'error' && (
                    <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm">
                      Could not submit automatically right now. Please message us on WhatsApp or email{' '}
                      <a href={`mailto:${COMPANY_DETAILS.email}`} className="underline font-bold">
                        {COMPANY_DETAILS.email}
                      </a>{' '}
                      to confirm your seat.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-[800] text-sm text-white bg-[#003D2B] hover:bg-[#022D20] shadow-[0_12px_28px_rgba(0,61,43,0.28)] hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 cursor-pointer"
                  >
                    {loading ? (
                      <span>Reserving Your Seat...</span>
                    ) : (
                      <>
                        <span>Register Now for Free</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-6 pt-5 border-t border-[#EAEFE5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-[#4E5B49]">
                    <Users className="w-4 h-4 text-[#003D2B]" />
                    <span>Open to all students, devs, professionals &amp; founders</span>
                  </div>
                  <a
                    href={`https://wa.me/${COMPANY_DETAILS.primaryPhoneRaw}?text=${encodeURIComponent(
                      'Hi ANVRiksh team, I registered / want details for the ML HACKS live session on 3 Jan 2027.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick('ml_hacks_registration_card')}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E3EDE0] hover:bg-[#D5E1CE] border border-[#B8D0AF] text-xs font-bold text-[#003D2B] transition-all shrink-0"
                  >
                    <i className="fab fa-whatsapp text-sm" />
                    <span>Ask on WhatsApp</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ————————————————— 3. WHAT YOU'LL LEARN (5 SESSION MODULES) ————————————————— */}
        <section className="pt-4">
          <Reveal variant="up" className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#E3EDE0] border border-[#D3E2CF] rounded-full text-[#003D2B] text-xs font-bold mb-4">
              60-Minute Practical Curriculum
            </div>
            <h2 className="text-2xl sm:text-4xl font-[800] text-[#141912] tracking-[-0.03em] mb-3">
              What You&apos;ll Learn in <span className="text-[#003D2B]">ML HACKS</span>
            </h2>
            <p className="text-sm sm:text-base text-[#4E5B49]">
              Zero boring slides—follow step-by-step on your own laptop and leave with a working ML prediction workflow.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {LEARNING_OUTCOMES.map((item) => (
              <Reveal key={item.step} variant="up">
                <div className="h-full bg-white border border-[#D5E1CE] rounded-3xl p-6 shadow-xs hover:shadow-md hover:border-[#003D2B]/40 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="w-11 h-11 rounded-2xl bg-[#E3EDE0] border border-[#D3E2CF] flex items-center justify-center">
                        {item.icon}
                      </span>
                      <span className="text-xs font-mono font-[800] text-[#003D2B]/40">{item.step}</span>
                    </div>
                    <h3 className="text-base font-[800] text-[#141912] mb-2">{item.title}</h3>
                    <p className="text-xs text-[#4E5B49] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/gen-ai"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#003D2B] hover:underline"
            >
              <span>Want to explore how ANVRiksh builds custom LLMs &amp; production AI for enterprises?</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MLHacksSession;
