import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import Reveal from '../../components/Reveal';
import KeyTakeaways from '../../components/KeyTakeaways';
import { trackDownload, trackLead } from '../../utils/analytics';

const CHAPTERS = [
  {
    num: '01',
    title: 'From Generative AI Prompts to Autonomous Agentic Systems',
    summary:
      'Why static chat interfaces stall in production workflows and how goal-driven Agentic AI breaks complex business objectives into verifiable steps.',
    link: { label: 'Explore Agentic AI Swarms', to: '/agentic-ai' },
  },
  {
    num: '02',
    title: 'Cognitive Architectures: Memory, Planning & Tool Execution',
    summary:
      'Learn how production agents combine short-term state graphs, permissioned vector memory (RAG), and deterministic tool-calling APIs without hallucinating actions.',
    link: { label: 'See Custom LLM & RAG Stack', to: '/gen-ai' },
  },
  {
    num: '03',
    title: 'Multi-Agent Orchestration & Human-in-the-Loop Guardrails',
    summary:
      'Design patterns for Coordinator-Worker agent swarms, confidence thresholds, audit trails, and escalation policies across CRM, ERP, and voice workflows.',
    link: { label: 'View Genquantaa GTM OS', to: '/platform' },
  },
  {
    num: '04',
    title: 'Cost Optimization with sLLMs & Quantized Inference',
    summary:
      'How to slash token bills by 40%–65% by pairing frontier reasoning models with compact Small Language Models (sLLMs) running inside your own private VPC.',
    link: { label: 'Read Custom LLM Optimization', to: '/gen-ai' },
  },
  {
    num: '05',
    title: 'Enterprise ROI Playbook & 90-Day Deployment Blueprint',
    summary:
      'Real-world metrics covering inbound/outbound AI Voice Agents, autonomous GTM outreach, and SLA benchmarks across sales, support, and internal operations.',
    link: { label: 'Try AI Calling Agents', to: '/calling-agent' },
  },
];

const EBOOK_FAQS = [
  {
    q: 'What does the ANVRiksh Agentic AI Ebook cover?',
    a: 'The free guide covers the transition from basic chatbots to autonomous multi-agent systems, cognitive planning loops, tool calling, private RAG memory, sLLM cost optimization, and an enterprise 90-day rollout blueprint.',
  },
  {
    q: 'Is the Agentic AI Ebook completely free to read and download?',
    a: 'Yes. You can read the complete chapters directly on this page using the embedded viewer or download the full PDF copy immediately without gated forms.',
  },
  {
    q: 'Who should read this Agentic AI guide?',
    a: 'Founders, CTOs, product leaders, AI engineers, and operations teams evaluating how to deploy reliable AI agents across customer support, voice calling, software automation, and internal knowledge workflows.',
  },
];

const Ebooks: React.FC = () => {
  const pdfUrl = '/Ebook-Agentic-AI.pdf';
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Book',
        name: 'Agentic AI: The Future is Autonomous',
        bookFormat: 'https://schema.org/EBook',
        isAccessibleForFree: true,
        author: {
          '@type': 'Organization',
          name: 'ANVRiksh Tech Solutions LLP',
          identifier: 'ADA-3944',
          url: 'https://anvriksh.com',
        },
        url: 'https://anvriksh.com/resources/ebooks',
        image: 'https://anvriksh.com/og-image.jpg',
        description:
          'Comprehensive enterprise guide to Agentic AI covering autonomous agent swarms, cognitive architectures, private RAG memory, sLLMs, and production ROI.',
        inLanguage: 'en-US',
        publisher: {
          '@type': 'Organization',
          name: 'ANVRiksh Tech Solutions LLP',
          logo: {
            '@type': 'ImageObject',
            url: 'https://anvriksh.com/title.png',
          },
        },
        datePublished: '2024-11-01',
        dateModified: '2026-12-14',
        genre: 'Technology, Artificial Intelligence, Business Automation',
        keywords: 'Agentic AI, Autonomous Agents, Enterprise AI, LLMs, sLLM, Private RAG',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: EBOOK_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <div
      className="min-h-screen pt-28 sm:pt-36 pb-20 sm:pb-24 bg-[#F4F7EE] text-[#141912] relative overflow-hidden"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <SEO
        title="Agentic AI Ebook [Free Enterprise Guide 2026] | ANVRiksh"
        description="Read and download the free Agentic AI Ebook by ANVRiksh Tech Solutions LLP. Learn autonomous multi-agent architectures, tool calling, private RAG, sLLMs, and enterprise ROI."
        keywords="Agentic AI Ebook, Autonomous AI Agents Guide PDF, Enterprise Agentic AI Architecture, Multi-Agent Workflows, ANVRiksh Tech Solutions LLP"
        canonicalUrl="https://anvriksh.com/resources/ebooks"
        ogImage="/og-image.jpg"
        structuredData={structuredData}
      />

      <div className="container mx-auto px-5 max-w-6xl relative z-10">
        <Reveal variant="up" duration={700}>
          <div className="text-center max-w-4xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#E3EDE0] border border-[#D3E2CF] rounded-full text-[#003D2B] text-xs font-bold mb-5">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span>Free Technical Ebook • 2026 Edition</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-[800] leading-[1.08] mb-5 text-[#141912] tracking-[-0.035em]">
              Agentic AI:{' '}
              <span className="text-[#003D2B]">The Future is Autonomous</span>
            </h1>

            <p className="text-base sm:text-lg text-[#4E5B49] max-w-3xl mx-auto leading-relaxed mb-8">
              Discover why <strong className="text-[#141912]">Agentic AI</strong> replaces brittle prompt chains with autonomous, tool-using agents. Master the system architectures engineering teams use to automate sales, voice operations, and internal knowledge workflows.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={pdfUrl}
                download="ANVRiksh-Agentic-AI-Ebook.pdf"
                onClick={() => {
                  trackDownload('ANVRiksh-Agentic-AI-Ebook.pdf', 'pdf');
                  trackLead('ebook_download', { resource: 'Agentic AI Ebook' });
                }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-[#003D2B] hover:bg-[#022D20] shadow-[0_10px_24px_rgba(0,61,43,0.24)] hover:scale-105 active:scale-95 transition-all"
              >
                <i className="fas fa-file-arrow-down" />
                <span>Download Free Ebook (PDF)</span>
              </a>
              <Link
                to="/company/contact-us"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-[#141912] bg-white hover:bg-[#EAEFE5] border border-[#D5E1CE] shadow-xs transition-all"
              >
                <span>Talk to an AI Architect</span>
                <i className="fas fa-arrow-right text-xs text-[#003D2B]" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Key Takeaways for AIO / AEO */}
        <KeyTakeaways
          takeaways={[
            'Agentic AI shifts software from passive text generation to autonomous planning, tool execution, and state verification.',
            'Combining Small Language Models (sLLMs) with Private RAG cuts latency below 200ms and reduces API token bills by up to 65%.',
            'Production multi-agent workflows use deterministic guardrails, RBAC access controls, and human-in-the-loop escalation.',
          ]}
        />

        {/* Embedded Interactive PDF Reader */}
        <Reveal variant="up" className="my-12">
          <div className="w-full h-[78vh] bg-white rounded-[28px] border border-[#D5E1CE] shadow-[0_16px_44px_rgba(0,61,43,0.08)] overflow-hidden relative">
            <iframe
              src={`${pdfUrl}#toolbar=0&view=FitH`}
              className="w-full h-full"
              title="Agentic AI Ebook PDF"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-[#F4F7EE] -z-10">
              <p className="text-[#4E5B49] font-medium">Loading PDF Viewer...</p>
            </div>
          </div>
        </Reveal>

        {/* Detailed Chapter Breakdown */}
        <section className="py-10">
          <Reveal variant="up" className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-4xl font-[800] text-[#141912] tracking-[-0.03em] mb-3">
              What&apos;s Inside This <span className="text-[#003D2B]">Agentic AI Guide</span>
            </h2>
            <p className="text-sm sm:text-base text-[#4E5B49]">
              Five concise chapters bridging executive strategy, LLM/sLLM optimization, and production software architecture.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CHAPTERS.map((ch) => (
              <Reveal key={ch.num} variant="up">
                <div className="h-full bg-white border border-[#D5E1CE] rounded-[24px] p-7 shadow-xs hover:shadow-md hover:border-[#003D2B]/40 transition-all flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#E3EDE0] border border-[#D3E2CF] text-[10px] font-bold text-[#003D2B] mb-4">
                      CHAPTER {ch.num}
                    </span>
                    <h3 className="text-lg font-[800] text-[#141912] tracking-tight mb-2.5">{ch.title}</h3>
                    <p className="text-sm text-[#4E5B49] leading-relaxed mb-5">{ch.summary}</p>
                  </div>
                  <Link
                    to={ch.link.to}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#003D2B] hover:underline mt-auto"
                  >
                    <span>{ch.link.label}</span>
                    <i className="fas fa-arrow-right text-[10px]" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Ebook FAQ */}
        <section className="mt-14 max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-[800] text-[#141912] tracking-[-0.03em] text-center mb-8">
            Frequently Asked <span className="text-[#003D2B]">Questions</span>
          </h2>
          <div className="space-y-4">
            {EBOOK_FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#D5E1CE] rounded-[20px] overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  aria-expanded={openFaq === idx}
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center gap-4 cursor-pointer"
                >
                  <span className="font-[800] text-[15px] sm:text-base text-[#141912]">{faq.q}</span>
                  <span
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                      openFaq === idx ? 'bg-[#003D2B] text-white rotate-180' : 'bg-[#E3EDE0] text-[#2D452C]'
                    }`}
                  >
                    <i className="fas fa-chevron-down text-xs" />
                  </span>
                </button>
                <div
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                    openFaq === idx ? 'max-h-72 pb-5' : 'max-h-0'
                  }`}
                >
                  <p className="text-[#4E5B49] leading-relaxed text-sm sm:text-[15px] border-t border-[#EAEFE5] pt-4">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Ebooks;
