import React from 'react';
import { STYLING_GUIDE_CONTENT } from '../data/templates';
import { Check, BookOpen, Palette, Type, Award } from 'lucide-react';

interface StyleGuideProps {
  onSelectTemplateById?: (id: string) => void;
}

export default function StyleGuide({ onSelectTemplateById }: StyleGuideProps) {
  const guide = STYLING_GUIDE_CONTENT;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-pmi-navy rounded-2xl p-8 text-white shadow-md border border-pmi-gold/20">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <BookOpen size={200} />
        </div>
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pmi-gold/20 text-pmi-gold border border-pmi-gold/30 text-xs font-semibold tracking-wider uppercase">
            PMI Standards & Compliance
          </div>
          <h1 className="text-3xl font-serif font-bold tracking-tight text-white sm:text-4xl">
            {guide.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-sans font-light">
            PMI-approved templates promote standardized project planning and tracking.
            This reference sheet provides the official PMO styling, typographic hierarchy, and process-governance best practices.
          </p>
        </div>
      </div>

      {/* Colors & Typography Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Color Palette */}
        <div className="bg-white rounded-xl p-6 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="p-2 bg-pmi-navy/5 text-pmi-navy rounded-lg">
              <Palette size={20} />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-slate-800">Official PMI Color Palette</h3>
              <p className="text-xs text-slate-400 font-sans">Formal hex codes used in document assets</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {guide.pmiColors.map((color, idx) => (
              <div 
                key={idx} 
                className="flex flex-col rounded-xl overflow-hidden border border-slate-100 bg-slate-50/50 hover:shadow-xs transition"
              >
                <div 
                  className="h-16 w-full relative transition duration-300 hover:scale-105" 
                  style={{ backgroundColor: color.hex }}
                >
                  <span className="absolute bottom-1 right-2 bg-black/30 backdrop-blur-xs text-[10px] text-white px-1.5 py-0.5 rounded font-mono">
                    {color.hex}
                  </span>
                </div>
                <div className="p-3 space-y-1 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-semibold text-xs text-slate-700">{color.name}</h4>
                    <p className="text-[11px] text-slate-400 font-mono mt-0.5">{color.rgb}</p>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">
                    {color.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Typography Standards */}
        <div className="bg-white rounded-xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="p-2 bg-pmi-navy/5 text-pmi-navy rounded-lg">
                <Type size={20} />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-slate-800">Typographic Hierarchy</h3>
                <p className="text-xs text-slate-400 font-sans">Paired typefaces for professional authority</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-3 items-center py-2 border-b border-slate-100">
                <span className="text-xs font-semibold text-slate-400">Headings Font</span>
                <span className="col-span-2 text-sm font-serif font-semibold text-pmi-navy bg-pmi-warm-gray px-3 py-1 rounded">
                  {guide.typography.headings}
                </span>
              </div>
              <div className="grid grid-cols-3 items-center py-2 border-b border-slate-100">
                <span className="text-xs font-semibold text-slate-400">Body & UI Font</span>
                <span className="col-span-2 text-sm font-sans text-slate-700 bg-pmi-warm-gray px-3 py-1 rounded">
                  {guide.typography.body}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-400 tracking-wider uppercase">Document Styling Scale</h4>
              <div className="space-y-2">
                {guide.typography.hierarchy.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100/50 bg-slate-50/20">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-700">{item.level}</span>
                      <span className="text-[11px] text-slate-400">{item.style}</span>
                    </div>
                    <span className="text-xs font-mono text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-100">{item.size}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-pmi-warm-gray border-l-4 border-pmi-gold p-4 rounded-r-lg mt-4 text-xs text-slate-600 leading-relaxed italic">
            "Formal reports demand clear typographic structure. Maintain serif faces for deep, authoritative content and highly legible clean sans-serif for numbers, tables, and administrative fields."
          </div>
        </div>
      </div>

      {/* Best Practices Accordion */}
      <div className="bg-white rounded-xl p-6 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="p-2 bg-pmi-navy/5 text-pmi-navy rounded-lg">
            <Award size={20} />
          </div>
          <div>
            <h3 className="font-serif font-bold text-lg text-slate-800">PMBOK 7th Edition Governance Guidelines</h3>
            <p className="text-xs text-slate-400 font-sans">Core PMO methodologies for template application</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guide.bestPractices.map((practice, idx) => (
            <div 
              key={idx} 
              className="p-5 rounded-xl bg-pmi-warm-gray/40 border border-slate-100 space-y-2 hover:border-pmi-navy/20 transition-all"
            >
              <div className="flex items-start gap-3">
                <span className="flex-none flex items-center justify-center w-6 h-6 rounded-full bg-pmi-navy/10 text-pmi-navy text-xs font-bold font-mono">
                  0{idx + 1}
                </span>
                <div className="space-y-1">
                  <h4 className="font-serif font-bold text-sm text-pmi-charcoal">
                    {practice.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {practice.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
