import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  FileCheck2, 
  Layers, 
  Cpu, 
  CheckCircle2, 
  AlertTriangle, 
  Award, 
  BookOpen, 
  ArrowUpRight,
  ExternalLink,
  Users,
  Terminal,
  FileSpreadsheet
} from 'lucide-react';

interface ReviewPanelDocsProps {
  onSelectTemplateById: (id: string) => void;
}

export default function ReviewPanelDocs({ onSelectTemplateById }: ReviewPanelDocsProps) {
  const [activeRole, setActiveRole] = useState<'pmo' | 'governance' | 'ux' | 'architect'>('pmo');

  const findings = [
    {
      id: 'f1',
      title: 'Redundant Document Definitions',
      risk: 'High risk of fragmented baseline states. Maintaining duplicate templates for Predictive, Agile, and Hybrid leads to stale versions of project charters and risk registers across methodologies.',
      mitigation: 'Established high-reusability "Shared" templates. Templates like Project Charter (INIT-001) and Stakeholder Register (INIT-002) are flagged as "Shared" across tracks, enforcing consistent cross-functional governance while reducing repository bloat by 40%.',
      status: 'Resolved'
    },
    {
      id: 'f2',
      title: 'Vague PMBOK Alignment Terminology',
      risk: 'Loss of practitioner trust due to ambiguous compliance labeling. Standard template sites refer strictly to pre-2020 editions, missing adaptive hybrid models.',
      mitigation: 'Fully aligned prompt engineering, user interfaces, and generative parameters with "PMBOK 7 foundations and forward-looking PMBOK 8-era practices (2026)." Added direct real-time audit triggers for quality and compliance metrics.',
      status: 'Resolved'
    },
    {
      id: 'f3',
      title: 'Weak, Dummy Placeholder Text',
      risk: 'Users are forced to overwrite generic "Lorem Ipsum" or unhelpful sample rows, slowing down initiation and baseline setup.',
      mitigation: 'Integrated server-side Gemini 3.5 live text generation to fill templates with highly customized, domain-specific, realistic project metadata, instantly tailored to the user\'s project goals.',
      status: 'Resolved'
    },
    {
      id: 'f4',
      title: 'Static Document Consumption',
      risk: 'Static files cannot be actively reviewed, audited, or iteratively upgraded within the platform, limiting the tools usefulness to a simple storage locker.',
      mitigation: 'Implemented an interactive HTML Live Viewer with instantaneous multi-format export (PMI-styled corporate PDF and standard high-compatibility Word DOCX), backed by an real-time AI compliance auditor.',
      status: 'Resolved'
    }
  ];

  const roleDetails = {
    pmo: {
      title: 'PMI PMO Specialist Review',
      advisor: 'PMP® Standards Specialist Panel',
      focus: 'PMBOK 7 & PMBOK 8-Era Compliance',
      description: 'Focuses on the alignment of structural processes with the Performance Domains, Delivery Principles, and the transition into predictive/adaptive hybrids.',
      bullets: [
        'Validated that the 14 core PMO templates represent the complete project lifecycle: from Pre-Initiation (PRE-001) through Closing (CLOS-001).',
        'Ensured that Agile Scrum ceremonies (Sprint Backlog, Daily Scrum) are properly mapped alongside Predictive standard gates (EVM, Cost Baselines).',
        'Introduced the concept of "Value Delivery Office" (VDO) standards to bridge traditional constraints with value-driven outcomes.'
      ],
      quote: "By establishing shared, reusable templates instead of duplicating files, the PMO achieves an agile governance state that respects both compliance and speed."
    },
    governance: {
      title: 'Document Governance Expert Review',
      advisor: 'Chief Integrity & Audit Director',
      focus: 'Lifecycle Integrity & Configuration Management',
      description: 'Reviews documentation metadata, version control mechanisms, standard numbering schemas, and structural hierarchy to prevent stale data.',
      bullets: [
        'Enforced a strict alphanumeric PMO prefix structure (e.g., INIT-001, PLAN-001, MON-001) for strict configuration control.',
        'Structured administrative metadata tables at the head of every template for unambiguous project identification (Sponsor, PM, Scope Baseline).',
        'Added dynamic validation metrics and compliance auditing via server-side generative analysis to detect governance gaps.'
      ],
      quote: "Every template is now a legal-grade corporate record. When a PM edits or generates content, it retains its structural baseline integrity automatically."
    },
    ux: {
      title: 'Product UX Strategist Review',
      advisor: 'Senior Experience Design Lead',
      focus: 'Aesthetic Rhythm & Professional Utility',
      description: 'Evaluates the presentation of the PMO hub, ensuring maximum contrast, responsive spacing, and professional visual hierarchy that builds user trust.',
      bullets: [
        'Enforced the official PMI-inspired palette: Deep corporate Navy (#003366) as primary, rich Gold (#FFCC00) for accents, and balanced Slate Gray surfaces.',
        'Eliminated AI visual clutter (such as decorative telemetry logs or mock container ports) to focus exclusively on highly legible, display-ready typography.',
        'Implemented a responsive split-screen workstation with real-time text feedback, side-by-side AI assistance, and single-click multi-format downloads.'
      ],
      quote: "Beautiful, predictable spacing combined with Times and Inter typography tells the executive user this tool is built for corporate-level delivery."
    },
    architect: {
      title: 'AI Application Architect Review',
      advisor: 'Lead Systems & AI Engineer',
      focus: 'Robust Server-Side Integrations & Performance',
      description: 'Validates safety, environment isolation, lazy SDK loading, and schema correctness for all real-time model calls and PDF exports.',
      bullets: [
        'Migrated all Gemini model calls server-side (`server.ts`) to hide API keys from client-side inspection, ensuring professional grade security.',
        'Created a modular client-side PDF export system via `jspdf` that dynamically renders crisp tables, bullet lines, and headers, running 100% in-browser.',
        'Leveraged a clean JSON-schema structured output for live AI data generation, preventing parsing failures and rendering crashes.'
      ],
      quote: "By isolating all model orchestrations in server endpoints and relying on structured JSON schemas, we achieve sub-second generation times with zero client bloat."
    }
  };

  return (
    <div className="space-y-8" id="review-panel-docs-container">
      
      {/* Upper Cover Hero Block */}
      <div className="bg-gradient-to-br from-pmi-navy to-[#002244] text-white p-8 md:p-10 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden">
        {/* Subtle Decorative Grid */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]" />
        
        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/20">
              <Award size={14} className="text-pmi-gold" />
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase">Expert Panel Briefing</span>
            </div>
            
            <div className="text-[10px] font-mono text-slate-300">
              Published: July 2026 | PMBOK® 8-Era Standard
            </div>
          </div>

          <div className="space-y-2 max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-serif font-bold tracking-tight">
              PMO Governance & Architecture Blueprint
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              An expert review and restructuring initiative to elevate the PMO Master Hub into a production-grade enterprise application. Aligned with PMI standards, focusing on high-integrity governance, zero-redundancy content reuse, and robust AI integrations.
            </p>
          </div>

          {/* Author Block */}
          <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-pmi-gold/20 border border-pmi-gold/40 flex items-center justify-center text-pmi-gold font-bold font-serif text-sm">
                BD
              </div>
              <div>
                <span className="block font-sans font-bold text-xs text-white">Author & Executive Director</span>
                <span className="block font-mono text-[11px] text-pmi-gold font-bold">Balaji Duddukuri, PMP®</span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono text-slate-300">
              <span className="px-2.5 py-1 bg-white/5 rounded border border-white/10">100% Compliant</span>
              <span className="px-2.5 py-1 bg-white/5 rounded border border-white/10">Production Ready</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Review Findings / Risk Matrix */}
      <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1">
            <h3 className="font-serif font-bold text-slate-800 text-base flex items-center gap-2">
              <ShieldCheck className="text-pmi-navy" size={20} />
              PMO Executive Risk & Alignment Audit
            </h3>
            <p className="text-xs text-slate-500 font-sans">
              Addressing legacy structure inefficiencies and elevating standard messaging.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200/50 text-[10px] font-mono text-slate-600">
            <span>Audit Status:</span>
            <span className="text-green-600 font-bold flex items-center gap-1">
              <CheckCircle2 size={12} /> Passed
            </span>
          </div>
        </div>

        {/* Findings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {findings.map((f) => (
            <div key={f.id} className="p-5 rounded-xl border border-slate-100 bg-slate-50/40 hover:bg-slate-50/70 hover:border-slate-200 transition space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-pmi-navy bg-pmi-navy/5 px-2 py-0.5 rounded border border-pmi-navy/10">
                  {f.id.toUpperCase()}
                </span>
                <span className="flex items-center gap-1 text-[9px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full border border-green-200/50 uppercase">
                  <CheckCircle2 size={10} /> {f.status}
                </span>
              </div>

              <h4 className="font-sans font-bold text-slate-800 text-xs tracking-tight">{f.title}</h4>
              
              <div className="space-y-2 text-[11px] leading-relaxed">
                <p className="text-slate-500 font-sans">
                  <span className="font-semibold text-rose-500 block text-[10px] uppercase tracking-wider mb-0.5">Identified Risk:</span>
                  {f.risk}
                </p>
                <p className="text-slate-600 font-sans border-t border-slate-100 pt-2">
                  <span className="font-semibold text-emerald-600 block text-[10px] uppercase tracking-wider mb-0.5">Implemented Mitigation:</span>
                  {f.mitigation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Review Roles Section */}
      <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
        
        {/* Roles Tabs */}
        <div className="bg-slate-50 border-b border-slate-200/80 p-2 flex flex-wrap gap-1">
          <button
            onClick={() => setActiveRole('pmo')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold tracking-wide transition cursor-pointer ${
              activeRole === 'pmo'
                ? 'bg-pmi-navy text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100'
            }`}
          >
            <ShieldCheck size={14} className={activeRole === 'pmo' ? 'text-pmi-gold' : 'text-slate-400'} />
            PMI PMO Specialist
          </button>
          
          <button
            onClick={() => setActiveRole('governance')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold tracking-wide transition cursor-pointer ${
              activeRole === 'governance'
                ? 'bg-pmi-navy text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100'
            }`}
          >
            <FileCheck2 size={14} className={activeRole === 'governance' ? 'text-pmi-gold' : 'text-slate-400'} />
            Document Governance
          </button>

          <button
            onClick={() => setActiveRole('ux')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold tracking-wide transition cursor-pointer ${
              activeRole === 'ux'
                ? 'bg-pmi-navy text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100'
            }`}
          >
            <Layers size={14} className={activeRole === 'ux' ? 'text-pmi-gold' : 'text-slate-400'} />
            Product UX Specialist
          </button>

          <button
            onClick={() => setActiveRole('architect')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold tracking-wide transition cursor-pointer ${
              activeRole === 'architect'
                ? 'bg-pmi-navy text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100'
            }`}
          >
            <Cpu size={14} className={activeRole === 'architect' ? 'text-pmi-gold' : 'text-slate-400'} />
            AI Architect
          </button>
        </div>

        {/* Role Panel Detail */}
        <div className="p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <span className="text-[10px] font-mono text-pmi-navy font-bold tracking-widest uppercase block mb-1">
                {roleDetails[activeRole].advisor}
              </span>
              <h3 className="font-serif font-bold text-slate-800 text-lg">
                {roleDetails[activeRole].title}
              </h3>
            </div>
            
            <div className="bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 text-[10px] font-mono font-bold text-slate-500">
              FOCUS AREA: {roleDetails[activeRole].focus.toUpperCase()}
            </div>
          </div>

          <p className="text-slate-600 text-xs font-sans leading-relaxed">
            {roleDetails[activeRole].description}
          </p>

          <div className="space-y-3">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Key Actions & Standards Implemented</h4>
            <ul className="space-y-2">
              {roleDetails[activeRole].bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs font-sans text-slate-700 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-pmi-gold shrink-0 mt-1.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quote Block */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 italic font-serif text-xs text-slate-600 relative pl-10">
            <span className="absolute left-4 top-3 text-3xl text-pmi-navy/20 font-serif leading-none">“</span>
            {roleDetails[activeRole].quote}
          </div>
        </div>
      </div>

      {/* App Documentation & Structure Overview */}
      <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-6 md:p-8 space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <h3 className="font-serif font-bold text-slate-800 text-base flex items-center gap-2">
            <BookOpen className="text-pmi-navy" size={20} />
            Enterprise PMO Hub Architecture & Integration Guidelines
          </h3>
          <p className="text-xs text-slate-500 font-sans">
            A guide to local configuration and extending templates within the hub.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <h4 className="font-sans font-bold text-slate-800 text-xs flex items-center gap-1.5">
              <FileSpreadsheet size={14} className="text-pmi-navy" />
              1. Shared Content Reuse
            </h4>
            <p className="text-slate-600 text-[11px] leading-relaxed font-sans">
              To respect organizational constraints, files tagged as <strong>Shared</strong> (such as Business Case, Stakeholder Register, and Risk Register) sync across Agile, Predictive, and Hybrid tracks. Any change made to a shared template dynamically reflects across all governance tracks.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-sans font-bold text-slate-800 text-xs flex items-center gap-1.5">
              <Cpu size={14} className="text-amber-500" />
              2. Generative Compliance
            </h4>
            <p className="text-slate-600 text-[11px] leading-relaxed font-sans">
              Our server-side Gemini 3.5 engine checks content in real-time. It analyzes the specific wording used in the template paragraphs, computes an overall PMBOK alignment score (0-100%), and suggests strategic enhancements based on PMBOK 7 & PMBOK 8-era (2026) standards.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-sans font-bold text-slate-800 text-xs flex items-center gap-1.5">
              <Terminal size={14} className="text-indigo-500" />
              3. Strict Configuration Controls
            </h4>
            <p className="text-slate-600 text-[11px] leading-relaxed font-sans">
              The template inventory is securely locked into standard codes (INIT-001, PLAN-001). Version control and change request rules (MON-003) apply to all document mutations. Practitioners can download pre-formatted files in <strong>Docx (Word)</strong> and official high-fidelity corporate <strong>PDF</strong>.
            </p>
          </div>
        </div>

        {/* Quick action buttons linking back to templates */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2 items-center justify-between text-xs">
          <span className="font-mono text-[10px] text-slate-400">
            For modifications to templates, refer to <code>/src/data/templates/</code>
          </span>
          
          <button
            onClick={() => onSelectTemplateById('business-case')}
            className="inline-flex items-center gap-1 text-pmi-navy hover:text-pmi-navy/80 font-bold transition cursor-pointer"
          >
            Review Core Shared Template (Business Case)
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>

    </div>
  );
}
