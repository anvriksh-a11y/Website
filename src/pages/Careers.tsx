import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import {
  Briefcase,
  MapPin,
  Clock,
  Building2,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  FileText,
  ExternalLink,
  Code2,
  Cpu,
  Database,
  Cloud,
  Layers,
  GraduationCap,
} from 'lucide-react';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import { COMPANY_DETAILS } from '../constants/contact';
import { trackCTA, trackLead } from '../utils/analytics';

interface JobPosition {
  id: string;
  title: string;
  department: string;
  location: string;
  workplace: string;
  type: string;
  experience: string;
  postedLabel: string;
  linkedinUrl: string;
  summary: string;
  responsibilities: string[];
  qualifications: string[];
  skillGroups: {
    label: string;
    icon: React.ReactNode;
    skills: string[];
  }[];
  eligibilityNotes: string[];
}

const OPEN_POSITIONS: JobPosition[] = [
  {
    id: 'generative-ai-engineer',
    title: 'Generative AI Engineer',
    department: 'AI Engineering & Research',
    location: 'Belgaum, Karnataka, India',
    workplace: 'On-site',
    type: 'Full-time',
    experience: '1–3 Years (Strong Freshers Welcome)',
    postedLabel: 'Actively Hiring • LinkedIn Job #4502878147',
    linkedinUrl: 'https://www.linkedin.com/jobs/view/4502878147/',
    summary:
      'Design, develop, implement, and optimize production solutions using Large Language Models (LLMs), Retrieval-Augmented Generation (RAG) pipelines, intelligent multi-agent workflows, and scalable Python/FastAPI microservices.',
    responsibilities: [
      'Design, develop, and deploy Generative AI applications using LLMs and modern AI frameworks.',
      'Build and optimize Retrieval-Augmented Generation (RAG) pipelines for enterprise knowledge systems.',
      'Develop intelligent AI agents and multi-agent workflows using Agentic AI architectures.',
      'Implement prompt engineering, embeddings, semantic search, and context management techniques.',
      'Fine-tune, evaluate, and optimize machine learning and deep learning models for specific use cases.',
      'Build scalable APIs and backend services using Python and frameworks such as FastAPI.',
      'Integrate AI models and services into web applications, SaaS platforms, and enterprise systems.',
      'Work with vector databases and implement efficient knowledge retrieval mechanisms.',
      'Conduct experiments with emerging AI models, tools, frameworks, and research techniques.',
      'Monitor model performance, accuracy, latency, reliability, and inference costs.',
      'Collaborate with cross-functional teams to convert business requirements into practical AI solutions.',
      'Maintain technical documentation, experiment reports, and reproducible development workflows.',
    ],
    qualifications: [
      'Bachelor’s Degree and 1+ years of experience in Information Technology (1–3 years preferred in GenAI / ML / Python).',
      'Strong foundation in computer science fundamentals, data structures, algorithms, and software engineering.',
      'Proficiency in Python and experience developing backend applications or APIs.',
      'Hands-on knowledge of Machine Learning, Deep Learning, and Generative AI concepts.',
      'Understanding of Large Language Models (LLMs), prompt engineering, and model integration.',
      'Practical knowledge of RAG architecture, embeddings, vector search, and semantic retrieval.',
      'Familiarity with intelligent AI agents, tool calling, and agent-based workflows.',
      'Experience with ML/DL frameworks such as PyTorch, TensorFlow, or JAX.',
      'Knowledge of REST APIs, microservices, databases, data preprocessing, and pipeline development.',
      'Understanding of cloud platforms (Microsoft Azure, AWS, or Google Cloud), Git, GitHub, and Docker.',
      'Strong analytical, problem-solving, debugging, and technical communication skills.',
    ],
    skillGroups: [
      {
        label: 'Programming & Backend',
        icon: <Code2 className="w-4 h-4 text-[#003D2B]" />,
        skills: ['Python', 'FastAPI', 'REST APIs', 'JavaScript / TypeScript'],
      },
      {
        label: 'Generative AI & Agentic AI',
        icon: <Sparkles className="w-4 h-4 text-[#003D2B]" />,
        skills: [
          'LangChain',
          'LangGraph',
          'Hugging Face',
          'OpenAI API',
          'Google Gemini API',
          'Groq API',
          'Prompt Engineering',
          'Multi-Agent Systems',
        ],
      },
      {
        label: 'RAG & Vector Databases',
        icon: <Database className="w-4 h-4 text-[#003D2B]" />,
        skills: ['FAISS', 'ChromaDB', 'Pinecone', 'Embeddings', 'Semantic Search', 'Knowledge Retrieval'],
      },
      {
        label: 'ML & Deep Learning',
        icon: <Cpu className="w-4 h-4 text-[#003D2B]" />,
        skills: ['PyTorch', 'TensorFlow', 'Model Fine-tuning', 'Model Evaluation', 'NLP'],
      },
      {
        label: 'Cloud & Deployment',
        icon: <Cloud className="w-4 h-4 text-[#003D2B]" />,
        skills: ['Microsoft Azure', 'AWS', 'Google Cloud Platform', 'Docker', 'Git & GitHub'],
      },
    ],
    eligibilityNotes: [
      'Preferred experience: 1–3 years in Generative AI, Machine Learning, Python development, or related AI engineering roles.',
      'Freshers with strong hands-on projects, internships, research work, or practical experience in LLMs, RAG systems, and AI agents are encouraged to apply.',
      'Candidates should demonstrate the ability to build and clearly explain production-minded AI architectures.',
    ],
  },
];

const EXPERIENCE_OPTIONS = [
  'Fresher (Strong AI/RAG Projects)',
  '1–2 Years',
  '2–3 Years',
  '3+ Years',
];

const Careers: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const selectedRole = OPEN_POSITIONS[0];

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [experience, setExperience] = useState(EXPERIENCE_OPTIONS[1]);
  const [resumeUrl, setResumeUrl] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [linkedinProfile, setLinkedinProfile] = useState('');
  const [skillsSummary, setSkillsSummary] = useState('');
  const [coverNote, setCoverNote] = useState('');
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
      `[JOB APPLICATION — ${selectedRole.title}]`,
      `Position: ${selectedRole.title} (${selectedRole.workplace} • ${selectedRole.type} • Belgaum)`,
      `LinkedIn Job ID: 4502878147`,
      `Applicant Name: ${fullName}`,
      `Email: ${email}`,
      `Phone / WhatsApp: ${phone}`,
      `Current City: ${city || 'Not specified'}`,
      `Experience Level: ${experience}`,
      `Resume / CV Link: ${resumeUrl}`,
      `GitHub / Portfolio / Hugging Face: ${portfolioUrl || 'Not provided'}`,
      `LinkedIn Profile: ${linkedinProfile || 'Not provided'}`,
      `Core Tech Stack & Skills: ${skillsSummary || 'Not listed'}`,
      `Why ANVRiksh / Project Highlights:\n${coverNote || 'None added.'}`,
    ].join('\n');

    const emailSubject = `Job Application (${selectedRole.title}) — ${fullName}`;
    const templateParams = {
      subject: emailSubject,
      title: emailSubject,
      reply_to: email,
      user_name: fullName,
      user_email: email,
      user_phone: phone,
      user_company: `Candidate Application — ${selectedRole.title}`,
      message: messagePayload,
    };

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then(() => {
        setLoading(false);
        setStatus('success');
        trackLead('career_application', {
          position: selectedRole.title,
          experience,
        });
        setFullName('');
        setEmail('');
        setPhone('');
        setCity('');
        setResumeUrl('');
        setPortfolioUrl('');
        setLinkedinProfile('');
        setSkillsSummary('');
        setCoverNote('');
      })
      .catch(() => {
        setLoading(false);
        setStatus('error');
      });
  };

  const mailtoSubject = encodeURIComponent(
    `Application for ${selectedRole.title} — ${fullName || 'Candidate'}`
  );
  const mailtoBody = encodeURIComponent(
    `Hi ANVRiksh Hiring Team,\n\nI am applying for the ${selectedRole.title} position (Belgaum, On-site).\n\nName: ${fullName}\nPhone: ${phone}\nExperience: ${experience}\nResume Link: ${resumeUrl}\nGitHub / Portfolio: ${portfolioUrl}\n\nPlease find my resume attached.\n`
  );

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'JobPosting',
        title: 'Generative AI Engineer',
        description:
          'Full-time on-site Generative AI Engineer role in Belgaum, Karnataka with ANVRiksh Tech Solutions LLP. Design and deploy LLM applications, RAG pipelines, Agentic AI workflows, Python/FastAPI microservices, and cloud-hosted AI systems. 1–3 years experience preferred; freshers with strong LLM/RAG/AI agent projects welcome.',
        identifier: {
          '@type': 'PropertyValue',
          name: 'ANVRiksh Tech Solutions LLP',
          value: '4502878147',
        },
        datePosted: '2026-12-21',
        validThrough: '2027-03-31',
        employmentType: 'FULL_TIME',
        hiringOrganization: {
          '@type': 'Organization',
          name: 'ANVRiksh Tech Solutions LLP',
          sameAs: 'https://anvriksh.com',
          logo: 'https://anvriksh.com/title.png',
        },
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            streetAddress: COMPANY_DETAILS.address.street,
            addressLocality: COMPANY_DETAILS.address.city,
            addressRegion: COMPANY_DETAILS.address.state,
            postalCode: COMPANY_DETAILS.address.postalCode,
            addressCountry: COMPANY_DETAILS.address.countryCode,
          },
        },
        skills:
          'Python, FastAPI, LangChain, LangGraph, RAG, LLMs, PyTorch, TensorFlow, Hugging Face, FAISS, ChromaDB, Pinecone, Docker, Azure, AWS, GCP',
        qualifications: "Bachelor's Degree, 1+ years IT or strong hands-on LLM/RAG projects",
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'ANVRiksh', item: 'https://anvriksh.com/' },
          { '@type': 'ListItem', position: 2, name: 'Careers', item: 'https://anvriksh.com/careers' },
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
        title="Careers — Generative AI Engineer (Belgaum) | ANVRiksh"
        description="Join ANVRiksh Tech Solutions LLP in Belgaum, Karnataka as a Generative AI Engineer. Build LLMs, RAG pipelines, Agentic AI workflows, and FastAPI microservices. Apply online with your resume."
        keywords="Generative AI Engineer Belgaum, AI Engineer Jobs Karnataka, LLM RAG Engineer India, ANVRiksh Careers, LangGraph Python FastAPI Jobs Belgaum"
        canonicalUrl="https://anvriksh.com/careers"
        ogImage="/og-image.jpg"
        structuredData={structuredData}
      />

      {/* Ambient Atmospheric Grids & Glows */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#E3EDE0] via-[#F4F7EE] to-[#F4F7EE]" />
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#526B3D0A_1px,transparent_1px),linear-gradient(to_bottom,#526B3D0A_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container mx-auto px-5 max-w-7xl relative z-10">
        {/* ————————————————— 1. CAREERS HERO ————————————————— */}
        <Reveal variant="up" duration={700}>
          <div className="text-center max-w-4xl mx-auto mb-14 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#E3EDE0] border border-[#D3E2CF] rounded-full text-[#003D2B] text-xs font-bold mb-5 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span>We&apos;re Hiring in Belgaum • Open Role Available</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-[800] leading-[1.08] mb-5 text-[#141912] tracking-[-0.035em]">
              Build Production <span className="text-[#003D2B]">Agentic AI</span> &amp; LLM Systems With Us
            </h1>

            <p className="text-base sm:text-lg text-[#4E5B49] max-w-3xl mx-auto leading-relaxed mb-8">
              <strong className="text-[#141912]">ANVRiksh Tech Solutions LLP</strong> builds sovereign AI agents, autonomous voice systems, Genquantaa GTM OS, and enterprise software platforms. Join our core engineering team in Belgaum, Karnataka to ship real AI systems into production.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#apply-form"
                onClick={() => trackCTA('Apply Now - Careers Hero', '#apply-form')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-[#003D2B] hover:bg-[#022D20] shadow-[0_10px_24px_rgba(0,61,43,0.25)] hover:scale-105 active:scale-95 transition-all"
              >
                <span>Apply &amp; Submit Resume</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={selectedRole.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCTA('View on LinkedIn - Careers', selectedRole.linkedinUrl)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-[#141912] bg-white hover:bg-[#EAEFE5] border border-[#D5E1CE] shadow-xs transition-all"
              >
                <i className="fab fa-linkedin text-[#0A66C2] text-sm" />
                <span>View Posting on LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#4E5B49]" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* ————————————————— 2. OPEN POSITION SUMMARY BANNER ————————————————— */}
        <Reveal variant="up" duration={700} delay={80}>
          <div className="rounded-[28px] sm:rounded-[34px] bg-gradient-to-br from-[#003D2B] via-[#004A35] to-[#01251A] text-white p-7 sm:p-10 border border-[#005A3E]/70 shadow-[0_20px_50px_rgba(0,61,43,0.22)] mb-12 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-[11px] font-bold text-emerald-200">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{selectedRole.postedLabel}</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-[800] tracking-[-0.03em]">
                  {selectedRole.title}
                </h2>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                  {selectedRole.summary}
                </p>
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-emerald-300" />
                    {selectedRole.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold">
                    <Building2 className="w-3.5 h-3.5 text-emerald-300" />
                    {selectedRole.workplace}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold">
                    <Clock className="w-3.5 h-3.5 text-emerald-300" />
                    {selectedRole.type}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold">
                    <Briefcase className="w-3.5 h-3.5 text-emerald-300" />
                    {selectedRole.experience}
                  </span>
                </div>
              </div>

              <div className="shrink-0">
                <a
                  href="#apply-form"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#E3EDE0] hover:bg-white text-[#003D2B] text-sm font-[800] shadow-md transition-all hover:scale-105"
                >
                  <span>Apply for This Role</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ————————————————— 3. MAIN SPLIT: FULL JD (7 COLS) + RESUME APPLICATION FORM (5 COLS) ————————————————— */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: COMPLETE JOB DESCRIPTION */}
          <div className="lg:col-span-7 space-y-6">
            {/* About the Role */}
            <Reveal variant="up">
              <div className="bg-white rounded-[28px] p-7 sm:p-9 border border-[#D5E1CE] shadow-xs">
                <h2 className="text-xl sm:text-2xl font-[800] text-[#141912] tracking-[-0.02em] mb-4 flex items-center gap-2.5">
                  <Layers className="w-5 h-5 text-[#003D2B]" />
                  <span>About the Role</span>
                </h2>
                <div className="space-y-3 text-sm sm:text-[15px] text-[#4E5B49] leading-relaxed">
                  <p>
                    This is a <strong className="text-[#141912]">full-time, on-site Generative AI Engineer</strong> role based in Belgaum, Karnataka. You will design, develop, implement, and optimize solutions using Large Language Models (LLMs), Retrieval-Augmented Generation (RAG) pipelines, intelligent agents, and modern AI frameworks.
                  </p>
                  <p>
                    Daily work includes experimenting with model architectures, fine-tuning and evaluating models for real enterprise use cases, building FastAPI microservices around AI components, and integrating AI capabilities into SaaS platforms and web products—while documenting experiments and contributing to internal AI accelerators.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Key Responsibilities */}
            <Reveal variant="up">
              <div className="bg-white rounded-[28px] p-7 sm:p-9 border border-[#D5E1CE] shadow-xs">
                <h2 className="text-xl sm:text-2xl font-[800] text-[#141912] tracking-[-0.02em] mb-5 flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#003D2B]" />
                  <span>Key Responsibilities</span>
                </h2>
                <ul className="space-y-3">
                  {selectedRole.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#4E5B49] leading-relaxed">
                      <span className="w-5 h-5 rounded-full bg-[#E3EDE0] border border-[#D3E2CF] flex items-center justify-center shrink-0 mt-0.5">
                        <i className="fas fa-check text-[9px] text-[#003D2B]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Required Qualifications */}
            <Reveal variant="up">
              <div className="bg-white rounded-[28px] p-7 sm:p-9 border border-[#D5E1CE] shadow-xs">
                <h2 className="text-xl sm:text-2xl font-[800] text-[#141912] tracking-[-0.02em] mb-5 flex items-center gap-2.5">
                  <GraduationCap className="w-5 h-5 text-[#003D2B]" />
                  <span>Required Qualifications</span>
                </h2>
                <ul className="space-y-3 mb-6">
                  {selectedRole.qualifications.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#4E5B49] leading-relaxed">
                      <span className="w-2 h-2 rounded-full bg-[#003D2B] shrink-0 mt-2" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="p-4 sm:p-5 rounded-2xl bg-[#F4F7EE] border border-[#D5E1CE] space-y-2">
                  <div className="text-xs font-[800] uppercase tracking-wider text-[#003D2B]">
                    Experience &amp; Eligibility
                  </div>
                  {selectedRole.eligibilityNotes.map((note) => (
                    <p key={note} className="text-xs sm:text-sm text-[#4E5B49] leading-relaxed">
                      &bull; {note}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Preferred Technical Skills Matrix */}
            <Reveal variant="up">
              <div className="bg-white rounded-[28px] p-7 sm:p-9 border border-[#D5E1CE] shadow-xs">
                <h2 className="text-xl sm:text-2xl font-[800] text-[#141912] tracking-[-0.02em] mb-2">
                  Preferred Technical Stack
                </h2>
                <p className="text-xs sm:text-sm text-[#4E5B49] mb-6">
                  Hands-on experience across these technologies gives your application an added advantage:
                </p>

                <div className="space-y-5">
                  {selectedRole.skillGroups.map((group) => (
                    <div key={group.label} className="p-4 rounded-2xl bg-[#F8FAF5] border border-[#E3EDE0]">
                      <div className="flex items-center gap-2 text-xs font-[800] uppercase tracking-wider text-[#003D2B] mb-3">
                        {group.icon}
                        <span>{group.label}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 rounded-full bg-white border border-[#D5E1CE] text-xs font-semibold text-[#141912]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* RIGHT: STICKY APPLICATION & RESUME SUBMISSION FORM */}
          <div id="apply-form" className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal variant="right">
              <div className="bg-white rounded-[28px] sm:rounded-[32px] p-7 sm:p-8 border border-[#D5E1CE] shadow-[0_16px_44px_rgba(0,61,43,0.08)]">
                <div className="mb-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E3EDE0] border border-[#D3E2CF] text-[11px] font-bold text-[#003D2B] mb-3">
                    <FileText className="w-3.5 h-3.5" />
                    <span>Direct Email Application</span>
                  </div>
                  <h2 className="text-2xl font-[800] text-[#141912] tracking-tight">
                    Apply for Generative AI Engineer
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4E5B49] mt-1">
                    Submit your resume link &amp; project details below—your application goes straight to our hiring team at{' '}
                    <span className="font-semibold text-[#003D2B]">{COMPANY_DETAILS.email}</span>.
                  </p>
                </div>

                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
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
                      className="w-full bg-[#F4F7EE] border border-[#D5E1CE] rounded-xl px-4 py-2.5 text-sm text-[#141912] placeholder-[#8F9E8B] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-1.5 block">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@email.com"
                        className="w-full bg-[#F4F7EE] border border-[#D5E1CE] rounded-xl px-4 py-2.5 text-sm text-[#141912] placeholder-[#8F9E8B] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-1.5 block">
                        Phone / WhatsApp <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full bg-[#F4F7EE] border border-[#D5E1CE] rounded-xl px-4 py-2.5 text-sm text-[#141912] placeholder-[#8F9E8B] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-1.5 block">
                        Experience Level <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        className="w-full bg-[#F4F7EE] border border-[#D5E1CE] rounded-xl px-3.5 py-2.5 text-sm text-[#141912] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all"
                      >
                        {EXPERIENCE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-1.5 block">
                        Current City
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g., Belgaum / Bengaluru"
                        className="w-full bg-[#F4F7EE] border border-[#D5E1CE] rounded-xl px-4 py-2.5 text-sm text-[#141912] placeholder-[#8F9E8B] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-1.5 block">
                      Resume / CV Link (Google Drive / PDF URL) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="url"
                      required
                      value={resumeUrl}
                      onChange={(e) => setResumeUrl(e.target.value)}
                      placeholder="https://drive.google.com/file/d/..."
                      className="w-full bg-[#F4F7EE] border border-[#D5E1CE] rounded-xl px-4 py-2.5 text-sm text-[#141912] placeholder-[#8F9E8B] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all"
                    />
                    <p className="text-[11px] text-[#6B7866] mt-1">
                      Set link access to &ldquo;Anyone with the link can view&rdquo; so our engineers can open your PDF immediately.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-1.5 block">
                        GitHub / Portfolio URL
                      </label>
                      <input
                        type="url"
                        value={portfolioUrl}
                        onChange={(e) => setPortfolioUrl(e.target.value)}
                        placeholder="https://github.com/..."
                        className="w-full bg-[#F4F7EE] border border-[#D5E1CE] rounded-xl px-4 py-2.5 text-sm text-[#141912] placeholder-[#8F9E8B] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-1.5 block">
                        LinkedIn Profile URL
                      </label>
                      <input
                        type="url"
                        value={linkedinProfile}
                        onChange={(e) => setLinkedinProfile(e.target.value)}
                        placeholder="https://linkedin.com/in/..."
                        className="w-full bg-[#F4F7EE] border border-[#D5E1CE] rounded-xl px-4 py-2.5 text-sm text-[#141912] placeholder-[#8F9E8B] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-1.5 block">
                      Key AI Skills (Python, LangGraph, RAG, PyTorch...)
                    </label>
                    <input
                      type="text"
                      value={skillsSummary}
                      onChange={(e) => setSkillsSummary(e.target.value)}
                      placeholder="Python, FastAPI, LangChain, RAG, ChromaDB..."
                      className="w-full bg-[#F4F7EE] border border-[#D5E1CE] rounded-xl px-4 py-2.5 text-sm text-[#141912] placeholder-[#8F9E8B] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-[#141912] uppercase tracking-wider mb-1.5 block">
                      LLM / RAG Projects &amp; Why ANVRiksh <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={coverNote}
                      onChange={(e) => setCoverNote(e.target.value)}
                      placeholder="Briefly describe an LLM, RAG, or multi-agent project you built and are proud to walk through..."
                      className="w-full bg-[#F4F7EE] border border-[#D5E1CE] rounded-xl px-4 py-2.5 text-sm text-[#141912] placeholder-[#8F9E8B] focus:outline-none focus:border-[#003D2B] focus:ring-1 focus:ring-[#003D2B] transition-all resize-none"
                    />
                  </div>

                  {status === 'success' && (
                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        Application submitted! Your resume and project details have been emailed to our Belgaum hiring team.
                      </span>
                    </div>
                  )}

                  {status === 'error' && (
                    <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm">
                      Could not send automatically right now. Please email your PDF resume directly to{' '}
                      <a href={`mailto:${COMPANY_DETAILS.email}?subject=${mailtoSubject}`} className="underline font-bold">
                        {COMPANY_DETAILS.email}
                      </a>
                      .
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold text-sm text-white bg-[#003D2B] hover:bg-[#022D20] shadow-[0_10px_24px_rgba(0,61,43,0.25)] hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 cursor-pointer"
                  >
                    {loading ? (
                      <span>Submitting Application...</span>
                    ) : (
                      <>
                        <span>Submit Application &amp; Resume</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="pt-3 border-t border-[#EAEFE5] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#6B7866]">
                    <span>Prefer attaching a PDF file directly?</span>
                    <a
                      href={`mailto:${COMPANY_DETAILS.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                      className="font-bold text-[#003D2B] hover:underline inline-flex items-center gap-1"
                    >
                      <i className="fas fa-paperclip text-[10px]" />
                      <span>Email PDF to {COMPANY_DETAILS.email}</span>
                    </a>
                  </div>
                </form>

                <div className="mt-6 pt-4 border-t border-[#EAEFE5] text-[11px] text-[#6B7866] flex items-center justify-between">
                  <span>Work Location: Belgaum Fort, Belgaum</span>
                  <Link to="/company/who-we-are" className="font-bold text-[#003D2B] hover:underline">
                    About ANVRiksh &rarr;
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Careers;
