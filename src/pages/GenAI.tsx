import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import KeyTakeaways from '../components/KeyTakeaways';
import QuickCallbackCTA from '../components/QuickCallbackCTA';
import { trackCTA } from '../utils/analytics';

const COMPARISON_ROWS = [
  {
    architecture: 'Private Internal RAG',
    bestFor: 'Company SOPs, HR/legal policies, internal wikis, ERP/SQL & PDF search',
    privacy: '100% VPC / On-Premises + RBAC',
    latency: '400ms – 1.2s',
    costProfile: 'Low (no model retraining needed)',
  },
  {
    architecture: 'Small Language Model (sLLM)',
    bestFor: 'High-volume classification, routing, extraction, fast internal copilots',
    privacy: 'Self-hosted inside private infra',
    latency: '<200ms',
    costProfile: 'Lowest (flat server cost, zero token fees)',
  },
  {
    architecture: 'Fine-Tuned Custom LLM',
    bestFor: 'Strict brand tone, specialized coding/medical/finance workflows & reasoning',
    privacy: 'Dedicated weights & isolated hosting',
    latency: '500ms – 1.5s',
    costProfile: 'Medium (predictable dedicated GPU)',
  },
  {
    architecture: 'Optimized Inference Stack',
    bestFor: 'Cutting latency & API spend on existing production AI applications',
    privacy: 'VPC / Hybrid gateway',
    latency: '2x–4x faster TTFT',
    costProfile: 'Up to 65% reduction in AI spend',
  },
];

const GENAI_FAQS = [
  {
    q: 'What is the difference between a custom LLM, an sLLM (Small Language Model), and an internal RAG system?',
    a: 'An internal RAG (Retrieval-Augmented Generation) model connects an AI model directly to your live private company documents, wikis, and databases so answers include verifiable citations without retraining. An sLLM (1B–8B parameters) is a compact, ultra-fast model hosted privately for specialized tasks at near-zero cost. A fine-tuned custom LLM adapts model weights deeply to specialized enterprise workflows and terminology.',
  },
  {
    q: 'How can businesses build a private RAG-based AI model for internal team usage?',
    a: 'ANVRiksh ingests your internal PDFs, SOPs, Google Drive, SharePoint, Notion, and SQL data into an isolated vector database with document-level role permissions (RBAC). When employees ask questions, the system retrieves only authorized chunks and generates grounded answers with clickable source links—never exposing data to public AI providers.',
  },
  {
    q: 'How does LLM optimization reduce token costs and latency?',
    a: 'We audit prompt bloat, add semantic response caching, route simple queries to optimized sLLMs, and deploy quantized weights (AWQ, GPTQ, GGUF) on vLLM or TensorRT-LLM. Most enterprise teams achieve 2x–4x faster first-token speed and reduce monthly AI bills by 40%–65%.',
  },
  {
    q: 'Why do enterprise RAG demos stall before production—and how do you fix it?',
    a: 'Most RAG prototypes work on 10 clean PDFs but stall in production due to broken table/scan extraction, missing document-level RBAC permissions, >3s latency, high token bills, and unmeasured hallucinations. ANVRiksh moves RAG from demo to production using layout-aware chunking, Hybrid Vector + BM25 reranking, strict RBAC ACLs, vLLM/sLLM routing, and automated RAGAS faithfulness evaluations.',
  },
  {
    q: 'Does ANVRiksh offer custom LLM and LLM optimization services in Bangalore, Karnataka, and India?',
    a: 'Yes. Headquartered in Belgaum, Karnataka, ANVRiksh Tech Solutions LLP builds and optimizes production RAG pipelines, custom LLMs, and private sLLMs for startups and enterprises in Bangalore, Karnataka, across India, and globally.',
  },
  {
    q: 'Is our proprietary company data ever used to train public AI models?',
    a: 'Never. All internal RAG pipelines, sLLM weights, and fine-tuned LLMs remain 100% isolated within your organization’s cloud VPC or on-premises servers under strict NDA and zero-data-retention policies.',
  },
];

const GenAI: React.FC = () => {
  const [activeModel, setActiveModel] = useState<number>(1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Generative AI, Custom LLM, sLLM & Private RAG Services',
        provider: {
          '@type': 'Organization',
          name: 'ANVRiksh Tech Solutions LLP',
          identifier: 'ADA-3944',
          url: 'https://anvriksh.com',
        },
        areaServed: ['Bangalore', 'Karnataka', 'India', 'Worldwide'],
        description:
          'Enterprise Generative AI engineering: custom LLM building, LLM optimization & quantization, Small Language Models (sLLM), and private internal RAG systems.',
        serviceType: 'Large Language Model (LLM) & Generative AI Engineering',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'LLM, sLLM & RAG Engineering Services',
          itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom LLM Building & LoRA/QLoRA Fine-Tuning' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'LLM Optimization, Quantization & vLLM Serving' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Private Small Language Models (sLLM / SLM) Deployment' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Internal Enterprise RAG Knowledge Systems' } },
          ],
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: GENAI_FAQS.map((faq) => ({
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
      className="min-h-screen bg-[#F4F7EE] text-[#141912] overflow-hidden selection:bg-[#D5E1CE]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <SEO
        title="Production RAG, Custom LLM & LLM Optimization Services Bangalore | ANVRiksh"
        description="Stuck taking a RAG demo to production? ANVRiksh engineers production RAG systems, custom LLMs, private sLLMs, and LLM optimization services (up to 65% lower cost) in Bangalore, India & globally."
        keywords="production RAG build India, RAG demo to production, LLM optimization services in Bangalore, large language model LLM services Bangalore, custom LLM development, sLLM small language model, internal RAG AI model, enterprise RAG system, vLLM quantization, ANVRiksh Tech Solutions LLP"
        canonicalUrl="https://anvriksh.com/gen-ai"
        structuredData={structuredData}
        ogImage="/og-image.jpg"
      />

      {/* ————————————————— 1. HERO SECTION (MATCHES SITE TYPOGRAPHY) ————————————————— */}
      <section className="relative pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#E3EDE0] via-[#F4F7EE] to-[#F4F7EE]" />
          <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#526B3D0A_1px,transparent_1px),linear-gradient(to_bottom,#526B3D0A_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>

        <div className="container mx-auto px-5 max-w-7xl relative z-10 text-center">
          <Reveal variant="up" duration={700}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#E3EDE0] border border-[#D3E2CF] rounded-full text-[#003D2B] text-xs font-bold mb-6 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span>Custom LLM • sLLM • Optimization • Private Internal RAG</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[62px] font-[800] leading-[1.08] mb-6 text-[#141912] tracking-[-0.035em] max-w-4xl mx-auto">
              Generative AI, Custom LLMs &amp;{' '}
              <span className="text-[#003D2B]">Private RAG Systems</span>
            </h1>

            <p className="text-base sm:text-lg text-[#4E5B49] max-w-3xl mx-auto mb-8 leading-relaxed">
              We build custom <strong className="text-[#141912]">Large Language Models (LLMs)</strong>, compact{' '}
              <strong className="text-[#141912]">Small Language Models (sLLMs)</strong>, high-speed{' '}
              <strong className="text-[#141912]">inference optimizations</strong>, and secure{' '}
              <strong className="text-[#141912]">internal RAG architectures</strong> for enterprises in Bangalore,
              Karnataka, India, and worldwide.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 mb-14">
              <Link
                to="/company/contact-us"
                onClick={() => trackCTA('Book LLM Architecture Call - GenAI Hero', '/company/contact-us')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-[#003D2B] hover:bg-[#022D20] shadow-[0_10px_24px_rgba(0,61,43,0.25)] hover:scale-105 active:scale-95 transition-all"
              >
                <span>Build Your Private LLM / RAG</span>
                <i className="fas fa-arrow-right text-xs" />
              </Link>
              <a
                href="#llm-capabilities"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-[#141912] bg-white hover:bg-[#EAEFE5] border border-[#D5E1CE] shadow-xs transition-all"
              >
                <span>Explore LLM &amp; sLLM Stack</span>
                <i className="fas fa-chevron-down text-xs text-[#003D2B]" />
              </a>
            </div>
          </Reveal>

          {/* GenAI Workflow Visualization */}
          <Reveal variant="up" delay={120} className="relative max-w-5xl mx-auto">
            <div className="hidden md:block absolute top-[45%] left-0 w-full h-px bg-gradient-to-r from-transparent via-[#78956A]/40 to-transparent -translate-y-1/2" />
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6 relative z-10">
              {[
                { title: 'Data Ingestion', icon: 'fa-database', color: 'text-[#003D2B]' },
                { title: 'Chunk & Vectorize', icon: 'fa-filter', color: 'text-[#526B3D]' },
                { title: 'Fine-Tune / sLLM', icon: 'fa-brain', color: 'text-[#003D2B]' },
                { title: 'Quantize & Optimize', icon: 'fa-gauge-high', color: 'text-[#8B7355]' },
                { title: 'Private VPC Deploy', icon: 'fa-rocket', color: 'text-[#003D2B]' },
              ].map((step, idx) => (
                <div key={idx} className="flex flex-col items-center group">
                  <div className="w-20 h-20 rounded-2xl bg-white border border-[#D5E1CE] flex items-center justify-center mb-3 transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1.5 group-hover:border-[#003D2B]/40 shadow-[0_10px_24px_rgba(23,44,39,0.06)]">
                    <i className={`fas ${step.icon} text-2xl ${step.color}`} />
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#141912] tracking-tight">{step.title}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ————————————————— 2. BENTO BOX LLM, OPTIMIZATION, sLLM & INTERNAL RAG STACK ————————————————— */}
      <section id="llm-capabilities" className="py-20 sm:py-24 relative border-t border-[#D5E1CE]/80">
        <div className="container mx-auto px-5 max-w-7xl relative z-10">
          <Reveal variant="up" duration={700}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-4 border-b border-[#D5E1CE]/80">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E3EDE0] border border-[#D3E2CF] shadow-xs mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#003D2B] animate-pulse" />
                  <span className="text-xs font-semibold text-[#003D2B]">Modular Enterprise AI Architecture</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-[800] text-[#141912] tracking-[-0.03em]">
                  Build, Optimize &amp; Own Your{' '}
                  <span className="text-[#003D2B]">LLM &amp; RAG Stack</span>
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#4E5B49] max-w-md">
                Stop overpaying for generic cloud API tokens or risking internal company secrets. Choose the exact model architecture built around your workload.
              </p>
            </div>
          </Reveal>

          {/* Bento Box Grid - 2+1 / 1+2 Equal Heights & Flush Alignment */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">

            {/* Bento Item 1: Custom LLM Building & Fine-Tuning (Hero Dark Centerpiece - 2 Columns) */}
            <Reveal variant="up" duration={650} className="h-full flex flex-col md:col-span-2 lg:col-span-2">
              <div className="bg-gradient-to-br from-[#003D2B] via-[#004A35] to-[#01251A] text-white rounded-[32px] p-8 sm:p-10 border border-[#005A3E]/70 shadow-[0_20px_50px_rgba(0,61,43,0.22)] h-full flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-400/30 transition-all duration-500" />
                <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3.5">
                      <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-emerald-300 text-2xl group-hover:scale-110 transition-transform shrink-0">
                        <i className="fas fa-brain" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-widest">
                          01 • BUILD &amp; FINE-TUNE • LLAMA / MISTRAL / QWEN
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-[800] text-white tracking-tight mt-0.5">
                          Custom LLM Building &amp; Fine-Tuning
                        </h3>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-400/30 px-4 py-2 rounded-full text-xs font-bold text-emerald-300 backdrop-blur-sm">
                      <i className="fas fa-sliders text-emerald-300" />
                      <span>LoRA / QLoRA Weights</span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-8 max-w-2xl">
                    Train and instruction-tune domain-specific Large Language Models (Llama, Mistral, Qwen, Gemma) via LoRA/QLoRA on your proprietary terminology, workflows, and strict compliance rules—with full weight ownership inside your private cloud.
                  </p>

                  {/* Bento Interactive Eval & Alignment Matrix */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm mb-6">
                    <div>
                      <div className="flex justify-between text-xs font-bold text-white mb-2">
                        <span>Domain Accuracy vs. Base Model</span>
                        <span className="text-emerald-300">97.4% Verified</span>
                      </div>
                      <div className="w-full bg-white/10 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-emerald-400 to-teal-300 h-full rounded-full w-[97%]" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-bold text-white mb-2">
                        <span>JSON Schema &amp; Policy Adherence</span>
                        <span className="text-emerald-300">99.1% Strict Match</span>
                      </div>
                      <div className="w-full bg-white/10 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-amber-300 to-emerald-400 h-full rounded-full w-[94%]" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {['Domain vocabulary adaptation', 'LoRA / QLoRA tuning', 'Automated eval benchmarks', 'Dedicated weights'].map((h) => (
                      <span key={h} className="text-[11px] font-semibold bg-white/10 text-white/90 px-3 py-1 rounded-full border border-white/15 backdrop-blur-sm">
                        {h}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/company/contact-us"
                    onClick={() => trackCTA('Bento - Custom LLM Build', '/company/contact-us')}
                    className="text-xs font-bold text-emerald-300 hover:text-white flex items-center gap-1.5 transition-colors"
                  >
                    Build Custom LLM <i className="fas fa-arrow-right text-[10px]" />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Bento Item 2: LLM Optimization & Quantization (1-Column Compartment) */}
            <Reveal variant="up" delay={100} duration={650} className="h-full flex flex-col md:col-span-1 lg:col-span-1">
              <div className="bg-white rounded-[32px] p-8 border border-[#D5E1CE] shadow-[0_8px_30px_rgba(0,61,43,0.05)] hover:shadow-[0_16px_36px_rgba(0,61,43,0.12)] hover:-translate-y-1 transition-all duration-300 h-full flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none group-hover:bg-emerald-400/20 transition-all" />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#E3EDE0] border border-[#D3E2CF] flex items-center justify-center text-[#003D2B] text-lg shrink-0 group-hover:scale-110 transition-transform">
                      <i className="fas fa-gauge-high" />
                    </div>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-3 py-1 rounded-full flex items-center gap-1.5">
                      <i className="fas fa-bolt text-[10px]" /> -65% Token Spend
                    </span>
                  </div>

                  <span className="text-[11px] font-bold text-[#003D2B] uppercase tracking-wider">02 • OPTIMIZE &amp; SCALE</span>
                  <h3 className="text-xl font-[800] text-[#141912] mt-1 mb-3 tracking-tight">
                    LLM Optimization &amp; Quantization
                  </h3>
                  <p className="text-sm text-[#4E5B49] leading-relaxed mb-6">
                    Eliminate slow responses and runaway token bills. We engineer vLLM / TensorRT-LLM serving, 4-bit/8-bit quantization (AWQ/GGUF), KV-caching, and semantic prompt routing.
                  </p>

                  {/* Bento Metric Preview */}
                  <div className="p-4 rounded-2xl bg-[#F7FAF4] border border-[#E3EDE0] mb-6 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#003D2B] flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        vLLM / AWQ Serving
                      </span>
                      <span className="text-[11px] font-semibold text-[#7A8A75]">4-Bit / 8-Bit</span>
                    </div>
                    <div className="text-xs text-[#141912] bg-white p-2.5 rounded-xl border border-[#E3EDE0] flex items-center justify-between">
                      <span className="text-[#4E5B49]">Time to First Token:</span>
                      <span className="font-extrabold text-emerald-700">2x–4x Faster TTFT</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F0F4EC] flex flex-wrap gap-2 mt-auto">
                  {['Up to 65% lower cost', 'Sub-second TTFT', 'Smart tier routing'].map((h) => (
                    <span key={h} className="text-[11px] font-semibold bg-[#F4F7EE] text-[#003D2B] px-2.5 py-1 rounded-full border border-[#D5E1CE]">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Bento Item 3: Small Language Models sLLM / SLM (1-Column Compartment) */}
            <Reveal variant="up" delay={150} duration={650} className="h-full flex flex-col md:col-span-1 lg:col-span-1">
              <div className="bg-white rounded-[32px] p-8 border border-[#D5E1CE] shadow-[0_8px_30px_rgba(0,61,43,0.05)] hover:shadow-[0_16px_36px_rgba(0,61,43,0.12)] hover:-translate-y-1 transition-all duration-300 h-full flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none group-hover:bg-emerald-400/20 transition-all" />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#E3EDE0] border border-[#D3E2CF] flex items-center justify-center text-[#003D2B] text-lg shrink-0 group-hover:scale-110 transition-transform">
                      <i className="fas fa-microchip" />
                    </div>
                    <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-3 py-1 rounded-full flex items-center gap-1.5">
                      <i className="fas fa-lock text-[10px]" /> Zero API Fee
                    </span>
                  </div>

                  <span className="text-[11px] font-bold text-[#003D2B] tracking-wider uppercase">03 • COMPACT &amp; PRIVATE</span>
                  <h3 className="text-xl font-[800] text-[#141912] mt-1 mb-3 tracking-tight">
                    Small Language Models (sLLM / SLM)
                  </h3>
                  <p className="text-sm text-[#4E5B49] leading-relaxed mb-6">
                    Deploy ultra-fast 1B–8B compact sLLMs directly inside your own VPC, on-premise GPUs, or edge environments with zero third-party API dependency or per-token billing.
                  </p>

                  {/* Bento sLLM Spec Preview */}
                  <div className="p-4 rounded-2xl bg-[#F7FAF4] border border-[#E3EDE0] mb-6 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#003D2B]">Private Edge Runtime</span>
                      <span className="font-mono text-[11px] font-bold text-[#003D2B]">1B–8B Params</span>
                    </div>
                    <div className="text-xs text-[#141912] bg-white p-2.5 rounded-xl border border-[#E3EDE0] flex items-center justify-between">
                      <span className="text-[#4E5B49]">Local Latency:</span>
                      <span className="font-extrabold text-emerald-700">&lt;200ms Single GPU</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F0F4EC] flex flex-wrap gap-2 mt-auto">
                  {['<200ms inference', 'Single-GPU hosting', 'Zero data leakage'].map((h) => (
                    <span key={h} className="text-[11px] font-semibold bg-[#F4F7EE] text-[#003D2B] px-2.5 py-1 rounded-full border border-[#D5E1CE]">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Bento Item 4: Internal RAG-Based Enterprise Models (Wide 2-Column Anchor Compartment) */}
            <Reveal variant="up" delay={200} duration={650} className="h-full flex flex-col md:col-span-2 lg:col-span-2">
              <div className="bg-white rounded-[32px] p-8 sm:p-10 border border-[#D5E1CE] shadow-[0_8px_30px_rgba(0,61,43,0.05)] hover:shadow-[0_16px_36px_rgba(0,61,43,0.12)] hover:-translate-y-1 transition-all duration-300 h-full flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-400/20 transition-all" />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3.5">
                      <div className="w-14 h-14 rounded-2xl bg-[#E3EDE0] border border-[#D3E2CF] flex items-center justify-center text-[#003D2B] text-2xl group-hover:scale-110 transition-transform shrink-0">
                        <i className="fas fa-folder-tree" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold text-[#003D2B] uppercase tracking-wider">
                          04 • INTERNAL KNOWLEDGE • SHAREPOINT / DRIVE / SQL
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-[800] text-[#141912] tracking-tight mt-0.5">
                          Internal RAG-Based Enterprise Models
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 bg-[#F4F7EE] border border-[#D5E1CE] px-4 py-2 rounded-full text-xs font-bold text-[#003D2B]">
                      <i className="fas fa-shield-halved text-emerald-600" />
                      <span>RBAC Permission-Aware</span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[#4E5B49] leading-relaxed mb-6 max-w-2xl">
                    Give your employees a private internal AI assistant grounded in SharePoint, Google Drive, Confluence, SOPs, SQL databases, and PDFs—complete with document-level role permissions and clickable source citations.
                  </p>

                  {/* Bento Live Knowledge Architecture Indicator */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-[#F7FAF4] border border-[#E3EDE0] mb-6 text-center">
                    <div className="p-2">
                      <div className="text-[11px] text-[#7A8A75] font-semibold">Access Control</div>
                      <div className="text-sm font-bold text-[#141912] mt-0.5">Strict RBAC</div>
                    </div>
                    <div className="p-2 border-l border-[#E3EDE0]">
                      <div className="text-[11px] text-[#7A8A75] font-semibold">Search Engine</div>
                      <div className="text-sm font-bold text-[#141912] mt-0.5">Vector + BM25</div>
                    </div>
                    <div className="p-2 border-l border-[#E3EDE0]">
                      <div className="text-[11px] text-[#7A8A75] font-semibold">Hallucinations</div>
                      <div className="text-sm font-bold text-[#141912] mt-0.5">Citation Guarded</div>
                    </div>
                    <div className="p-2 border-l border-[#E3EDE0]">
                      <div className="text-[11px] text-[#7A8A75] font-semibold">Deployment</div>
                      <div className="text-sm font-bold text-[#141912] mt-0.5">VPC / On-Prem</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F0F4EC] flex flex-wrap items-center justify-between gap-4 mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {['Permission-aware indexing', 'Verifiable citations', 'Live SQL & PDF sync', 'Zero public training'].map((h) => (
                      <span key={h} className="text-[11px] font-semibold bg-[#F4F7EE] text-[#003D2B] px-3 py-1 rounded-full border border-[#D5E1CE]">
                        {h}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/company/contact-us"
                    onClick={() => trackCTA('Bento - Internal RAG Pilot', '/company/contact-us')}
                    className="text-xs font-bold text-[#003D2B] hover:underline flex items-center gap-1.5"
                  >
                    Launch Internal RAG Pilot <i className="fas fa-arrow-right text-[10px]" />
                  </Link>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* ————————————————— 3. GEO / AIO ARCHITECTURE COMPARISON MATRIX ————————————————— */}
      <section className="py-16 sm:py-24 relative bg-white/60 border-t border-b border-[#D5E1CE]">
        <div className="container mx-auto px-5 max-w-6xl relative z-10">
          <Reveal variant="up" className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#E3EDE0] border border-[#D3E2CF] rounded-full text-[#003D2B] text-xs font-bold mb-4">
              Architecture Selection Guide
            </div>
            <h2 className="text-3xl sm:text-4xl font-[800] text-[#141912] tracking-[-0.035em] mb-3">
              LLM vs. sLLM vs. Internal RAG: Which Fits Your Team?
            </h2>
            <p className="text-sm sm:text-base text-[#4E5B49]">
              Side-by-side comparison for enterprise knowledge assistants, custom automation, and cost optimization.
            </p>
          </Reveal>

          <div className="overflow-x-auto rounded-3xl bg-white border border-[#D5E1CE] shadow-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F4F7EE] border-b border-[#D5E1CE] text-xs font-[800] uppercase tracking-wider text-[#003D2B]">
                  <th className="p-4 sm:p-5">Architecture</th>
                  <th className="p-4 sm:p-5">Best Enterprise Use Case</th>
                  <th className="p-4 sm:p-5">Privacy &amp; Hosting</th>
                  <th className="p-4 sm:p-5">Typical Latency</th>
                  <th className="p-4 sm:p-5">Cost Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEFE5] text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.architecture} className="hover:bg-[#F8FAF5] transition-colors">
                    <td className="p-4 sm:p-5 font-[800] text-[#141912] whitespace-nowrap">{row.architecture}</td>
                    <td className="p-4 sm:p-5 text-[#4E5B49]">{row.bestFor}</td>
                    <td className="p-4 sm:p-5 text-[#141912] font-semibold">{row.privacy}</td>
                    <td className="p-4 sm:p-5 font-mono text-xs font-bold text-[#003D2B]">{row.latency}</td>
                    <td className="p-4 sm:p-5 text-[#4E5B49]">{row.costProfile}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ————————————————— 4. RAG KNOWLEDGE ENGINE ————————————————— */}
      <section className="py-20 sm:py-24 relative overflow-hidden">
        <div className="container mx-auto px-5 max-w-7xl relative z-10">
          <Reveal variant="up" className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#E3EDE0] border border-[#D3E2CF] rounded-full text-[#003D2B] text-xs font-bold mb-5">
              Internal RAG Architecture
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-[800] leading-[1.1] mb-5 text-[#141912] tracking-[-0.035em]">
              The Private <span className="text-[#003D2B]">Knowledge Engine</span>
            </h2>
            <p className="text-[#4E5B49] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              We use Retrieval-Augmented Generation (RAG) with permission-aware vector indexing so employees get exact answers grounded in your internal documents.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              {
                step: '01',
                title: 'Internal Data Ingestion',
                desc: 'Connect PDFs, SOPs, SharePoint, Google Drive, Confluence, and SQL databases with role-based access tags.',
                icon: 'fa-database',
              },
              {
                step: '02',
                title: 'Hybrid Semantic Retrieval',
                desc: 'Combines dense vector similarity + keyword BM25 reranking so technical part numbers, policies, and concepts match accurately.',
                icon: 'fa-search',
              },
              {
                step: '03',
                title: 'Citation-Grounded Output',
                desc: 'Your private LLM or sLLM synthesizes verified answers with clickable source references and zero hallucinations.',
                icon: 'fa-shield-halved',
              },
            ].map((item) => (
              <Reveal key={item.step} variant="up">
                <div className="h-full relative bg-white border border-[#D5E1CE] p-8 sm:p-10 rounded-3xl hover:border-[#003D2B]/40 transition-all duration-300 hover:-translate-y-1 shadow-xs">
                  <div className="absolute top-6 right-7 text-3xl font-[800] text-[#003D2B]/10 font-mono">
                    {item.step}
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-[#E3EDE0] border border-[#D3E2CF] flex items-center justify-center mb-6 text-[#003D2B]">
                    <i className={`fas ${item.icon} text-2xl`} />
                  </div>
                  <h3 className="text-xl font-[800] text-[#141912] tracking-tight mb-3">{item.title}</h3>
                  <p className="text-[#4E5B49] text-sm leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Moving RAG from Demo to Production Diagnostic Strip */}
          <Reveal variant="up">
            <div className="rounded-[28px] bg-white border border-[#D5E1CE] p-7 sm:p-10 shadow-xs">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 pb-5 border-b border-[#EAEFE5]">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#E3EDE0] border border-[#D3E2CF] text-[11px] font-bold text-[#003D2B] mb-2.5">
                    Demo → Production Rescue
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-[800] text-[#141912] tracking-[-0.025em]">
                    Stuck Taking Your <span className="text-[#003D2B]">RAG Demo to Production?</span>
                  </h3>
                </div>
                <Link
                  to="/rag-demo-to-production-guide"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#003D2B] hover:underline shrink-0"
                >
                  <span>Read Full Production RAG Guide</span>
                  <i className="fas fa-arrow-right text-[10px]" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    title: 'Layout-Aware PDF & Table Parsing',
                    desc: 'Fix broken tables, charts, and SKU codes using hybrid dense + BM25 search and cross-encoder reranking.',
                  },
                  {
                    title: 'Strict RBAC Permission Sync',
                    desc: 'Enforce department & file-level permissions from SharePoint, Drive, and SQL before chunks hit the prompt.',
                  },
                  {
                    title: 'vLLM & sLLM Cost Optimization',
                    desc: 'Cut latency under 1s and slash token bills up to 65% via AWQ quantization, prompt caching & sLLM routing.',
                  },
                  {
                    title: 'RAGAS Evals & CI Guardrails',
                    desc: 'Measure faithfulness, context recall, and citation accuracy automatically on every prompt or index change.',
                  },
                ].map((blocker) => (
                  <div key={blocker.title} className="p-5 rounded-2xl bg-[#F4F7EE] border border-[#D5E1CE]">
                    <h4 className="text-sm font-[800] text-[#141912] mb-2 flex items-start gap-2">
                      <i className="fas fa-check-circle text-[#003D2B] mt-0.5 text-xs shrink-0" />
                      <span>{blocker.title}</span>
                    </h4>
                    <p className="text-xs text-[#4E5B49] leading-relaxed">{blocker.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ————————————————— 5. ML MODELS INTERACTIVE SECTION ————————————————— */}
      <section className="py-20 sm:py-24 relative border-t border-[#D5E1CE]/80 overflow-hidden">
        <div className="container mx-auto px-5 max-w-7xl relative z-10">
          <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center">
            <div className="flex-1">
              <Reveal variant="up">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#E3EDE0] border border-[#D3E2CF] rounded-full text-[#003D2B] text-xs font-bold mb-5">
                  Core Intelligence
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-[800] leading-[1.1] mb-6 text-[#141912] tracking-[-0.035em]">
                  Powered by <span className="text-[#003D2B]">Optimized Models</span>
                </h2>
                <p className="text-[#4E5B49] text-base sm:text-lg mb-8 leading-relaxed">
                  From full-scale foundation models to quantized sLLMs, we select and tune the right architecture for speed, privacy, and ROI.
                </p>
              </Reveal>

              <div className="space-y-4">
                {[
                  {
                    id: 1,
                    title: 'Transformer & LoRA Fine-Tuning',
                    desc: 'Adapt open-weights models to your enterprise domain without retraining billions of parameters from scratch.',
                    icon: 'fa-project-diagram',
                  },
                  {
                    id: 2,
                    title: 'RLHF & Guardrail Alignment',
                    desc: 'Align model outputs with strict tone, compliance, and schema validation checks across every response.',
                    icon: 'fa-sync-alt',
                  },
                  {
                    id: 3,
                    title: 'Quantized sLLM Serving (vLLM / GGUF)',
                    desc: 'Serve compact 4-bit and 8-bit models on private GPUs with continuous batching and sub-second streaming.',
                    icon: 'fa-layer-group',
                  },
                ].map((model) => (
                  <div
                    key={model.id}
                    className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                      activeModel === model.id
                        ? 'bg-white border-[#003D2B]/50 shadow-md'
                        : 'bg-white/75 border-[#D5E1CE] hover:border-[#003D2B]/30'
                    }`}
                    onMouseEnter={() => setActiveModel(model.id)}
                  >
                    <h3 className="text-lg font-[800] text-[#141912] mb-2 flex items-center gap-3">
                      <i className={`fas ${model.icon} text-[#003D2B] text-sm`} />
                      {model.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4E5B49]">{model.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Core Card */}
            <Reveal variant="scale" className="flex-1 w-full relative">
              <div className="relative min-h-[500px] overflow-hidden rounded-[32px] border border-[#31513E] bg-[#10291F] shadow-[0_28px_70px_rgba(20,41,31,0.22)]">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(95,137,99,0.3),transparent_48%),linear-gradient(145deg,#17392B_0%,#10291F_58%,#0B2119_100%)]" />
                <div className="relative flex min-h-[500px] flex-col">
                  <div className="flex items-center justify-between gap-3 px-6 pt-6 sm:px-8 sm:pt-8">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#A8C7A5]">Model Orchestration</div>
                      <div className="mt-1 text-sm font-bold text-white">Sovereign LLM &amp; sLLM Core</div>
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#A8C7A5]/25 bg-white/5 px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-[#DCE8D5]">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A8D59A] opacity-60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A8D59A]" />
                      </span>
                      PRIVATE VPC READY
                    </div>
                  </div>

                  <div className="relative flex flex-1 items-center justify-center px-4 pb-10 pt-6">
                    <div className="relative h-[290px] w-[290px] max-w-full sm:h-[330px] sm:w-[330px]">
                      <div className="absolute inset-0 rounded-full border border-dashed border-[#A8C7A5]/35" />
                      <div className="absolute inset-[26px] rounded-full border border-[#A8C7A5]/15" />
                      <div className="absolute inset-[55px] rounded-full border border-dashed border-[#A8C7A5]/20 animate-[spin_36s_linear_infinite]" />

                      <div className="absolute left-1/2 top-1/2 z-20 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C7D9C1]/50 bg-[radial-gradient(circle_at_35%_28%,#82A978_0%,#35684B_45%,#123C2C_100%)] shadow-[0_0_60px_rgba(127,181,125,0.3)]">
                        <i className="fas fa-brain relative text-4xl text-white" aria-hidden="true" />
                      </div>

                      <div className="absolute left-1/2 top-[-8px] z-30 -translate-x-1/2">
                        <div className="flex w-[142px] items-center gap-3 rounded-2xl border border-[#DCE8D5]/20 bg-[#1C3B2D]/95 px-3 py-2.5 backdrop-blur">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#DCE8D5]/10 text-[#C8DDBB]"><i className="fas fa-database text-xs" /></span>
                          <span><span className="block text-xs font-bold text-white">Vector RAG</span><span className="block text-[10px] text-[#A8C7A5]">Internal docs</span></span>
                        </div>
                      </div>

                      <div className="absolute right-[-14px] top-[50%] z-30 -translate-y-1/2">
                        <div className="flex w-[142px] items-center gap-3 rounded-2xl border border-[#DCE8D5]/20 bg-[#1C3B2D]/95 px-3 py-2.5 backdrop-blur">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E8DCC4]/10 text-[#E8DCC4]"><i className="fas fa-microchip text-xs" /></span>
                          <span><span className="block text-xs font-bold text-white">sLLM Engine</span><span className="block text-[10px] text-[#A8C7A5]">&lt;200ms speed</span></span>
                        </div>
                      </div>

                      <div className="absolute bottom-[-8px] left-[-14px] z-30">
                        <div className="flex w-[142px] items-center gap-3 rounded-2xl border border-[#DCE8D5]/20 bg-[#1C3B2D]/95 px-3 py-2.5 backdrop-blur">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E8DCC4]/10 text-[#E8DCC4]"><i className="fas fa-shield-halved text-xs" /></span>
                          <span><span className="block text-xs font-bold text-white">Guardrails</span><span className="block text-[10px] text-[#A8C7A5]">RBAC + audit</span></span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mx-5 mb-5 grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-black/20 p-4 text-center sm:mx-8 sm:mb-8">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#A8C7A5]">Cost Reduction</p>
                      <p className="text-sm font-[800] text-white mt-0.5">Up to 65%</p>
                    </div>
                    <div className="border-x border-white/10">
                      <p className="text-[10px] uppercase tracking-wider text-[#A8C7A5]">Deployment</p>
                      <p className="text-sm font-[800] text-white mt-0.5">VPC / On-Prem</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#A8C7A5]">Public Training</p>
                      <p className="text-sm font-[800] text-[#C6F56F] mt-0.5">Zero</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ————————————————— 6. AIO KEY TAKEAWAYS ————————————————— */}
      <section className="pt-8 pb-4 relative">
        <div className="container mx-auto px-6 max-w-5xl relative z-10">
          <KeyTakeaways
            takeaways={[
              "<strong>Custom LLM &amp; sLLM Engineering:</strong> Build domain-tuned Large Language Models or lightweight 1B–8B Small Language Models running privately with &lt;200ms latency.",
              "<strong>LLM Optimization (Up to 65% Cost Cut):</strong> Quantization (AWQ/GGUF), vLLM batching, KV-caching, and model routing eliminate slow and expensive API bottlenecks.",
              "<strong>Internal RAG for Company Knowledge:</strong> Secure retrieval over SOPs, SharePoint, Drive, SQL, and PDFs with role-based permissions and zero public data leakage."
            ]}
          />
        </div>
      </section>

      {/* ————————————————— 7. VISIBLE FAQ (MATCHES FAQPage SCHEMA FOR AEO/AIO) ————————————————— */}
      <section className="py-16 sm:py-24 relative">
        <div className="container mx-auto px-6 max-w-3xl relative z-10">
          <Reveal variant="up" className="text-center mb-10">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E3EDE0] border border-[#D3E2CF] text-xs font-bold text-[#003D2B] mb-4">
              LLM, sLLM &amp; RAG FAQ
            </div>
            <h2 className="text-3xl sm:text-4xl font-[800] text-[#141912] tracking-[-0.035em] mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-[#4E5B49]">
              Direct answers on custom LLM builds, optimization, sLLMs, and private internal RAG deployments.
            </p>
          </Reveal>

          <div className="space-y-3.5">
            {GENAI_FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.q}
                  className={`bg-white border border-[#D5E1CE] rounded-[20px] overflow-hidden transition-all duration-300 shadow-xs ${
                    isOpen ? 'ring-1 ring-[#003D2B]/40 shadow-md' : 'hover:shadow-md'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex justify-between items-center gap-4 cursor-pointer"
                  >
                    <span className="font-[800] text-[15px] sm:text-base text-[#141912]">{faq.q}</span>
                    <span
                      className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isOpen ? 'bg-[#003D2B] text-white rotate-180' : 'bg-[#E3EDE0] text-[#2D452C]'
                      }`}
                    >
                      <i className="fas fa-chevron-down text-xs" />
                    </span>
                  </button>
                  <div
                    className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-72 pb-5' : 'max-h-0'
                    }`}
                  >
                    <p className="text-[#4E5B49] leading-relaxed text-sm sm:text-[15px] border-t border-[#EAEFE5] pt-4">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ————————————————— 8. SXO QUICK CALLBACK / CONSULTATION CTA ————————————————— */}
      <QuickCallbackCTA
        source="gen_ai_quick_callback"
        badgeText="Custom LLM & Private RAG Engineering"
        heading="Plan Your Private LLM, sLLM, or Internal RAG System"
        subheading="Share your use case for a technical architecture session — or chat with our AI engineers immediately on WhatsApp."
        defaultTopic="Internal Company RAG"
        topics={[
          'Internal Company RAG',
          'Custom LLM Build',
          'sLLM Deployment',
          'LLM Cost Optimization',
          'Fine-Tuning',
        ]}
        whatsappMessage="Hi ANVRiksh team, we want to build/optimize an internal RAG or custom LLM/sLLM solution."
      />
    </div>
  );
};

export default GenAI;
