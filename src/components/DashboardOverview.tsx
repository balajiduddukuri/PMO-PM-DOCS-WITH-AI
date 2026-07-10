import React, { useState } from 'react';
import { PMITemplate } from '../data/templates';
import { 
  TrendingUp, 
  Layers, 
  CheckSquare, 
  Users, 
  HelpCircle, 
  ArrowRight, 
  AlertTriangle, 
  Activity, 
  DollarSign, 
  Clock,
  Flame,
  Shuffle
} from 'lucide-react';

interface DashboardOverviewProps {
  templates: PMITemplate[];
  onSelectTemplateById: (id: string) => void;
}

export default function DashboardOverview({ templates, onSelectTemplateById }: DashboardOverviewProps) {
  const [selectedGoal, setSelectedGoal] = useState<string>('charter');

  // Goals list for the matching wizard
  const goals = [
    { id: 'pre-initiation', label: 'Understand the purpose, key steps, and feasibility parameters of project initiation', templateId: 'pre-initiation-brief', docName: 'Pre-Initiation Brief & Guide (PMI-PI-00)' },
    { id: 'charter', label: 'Formally authorize a project & secure resource commitments', templateId: 'project-charter', docName: 'Project Charter (PMI-01)' },
    { id: 'stakeholders', label: 'Map out key stakeholders, interest levels, and engagement plans', templateId: 'stakeholder-register', docName: 'Stakeholder Register (PMI-02)' },
    { id: 'plan', label: 'Establish overall project baseline, change procedures, and control plans', templateId: 'project-management-plan', docName: 'Project Management Plan (PMI-03)' },
    { id: 'wbs', label: 'Deconstruct deliverables and define clear work packages', templateId: 'wbs-dictionary', docName: 'WBS Dictionary (PMI-04)' },
    { id: 'risks', label: 'Identify, analyze, score, and plan response strategies for uncertainties', templateId: 'risk-register', docName: 'Risk Register (PMI-05)' },
    { id: 'comms', label: 'Define the frequency, channel, audience, and escalation of meetings', templateId: 'communications-plan', docName: 'Communications Management Plan (PMI-06)' },
    { id: 'change', label: 'Submit a formal modification to cost, timeline, or scope baseline', templateId: 'change-request', docName: 'Change Request Form (PMI-07)' },
    { id: 'status', label: 'Report schedule/cost health and critical blocks to leadership', templateId: 'project-status-report', docName: 'Project Status Report (PMI-08)' },
    { id: 'lessons', label: 'Register project insights, mistakes, and future recommendations', templateId: 'lessons-learned', docName: 'Lessons Learned Register (PMI-09)' },
    { id: 'closure', label: 'Verify deliverable sign-offs, variance metrics, and close accounts', templateId: 'project-closure', docName: 'Project Closure Report (PMI-10)' },
  ];

  const currentGoal = goals.find(g => g.id === selectedGoal) || goals[0];

  // Helper to determine template methodologies dynamically
  const getTemplateMethodologies = (t: PMITemplate): ('Predictive' | 'Agile' | 'Hybrid')[] => {
    if (t.methodologies) return t.methodologies;
    const id = t.id;
    // Shared templates that are applicable across multiple
    if (
      id === 'business-case' || 
      id === 'project-charter' || 
      id === 'stakeholder-register' || 
      id === 'communication-management-plan' || 
      id === 'risk-register' || 
      id === 'lessons-learned'
    ) {
      return ['Predictive', 'Agile', 'Hybrid'];
    }
    // Standard status and closure forms fit Predictive and Hybrid
    if (id === 'project-status-report' || id === 'project-closure' || id === 'change-request') {
      return ['Predictive', 'Hybrid'];
    }
    // Others default to Predictive (e.g. pre-initiation, WBS baseline, schedule baseline, cost baseline)
    return ['Predictive'];
  };

  const agileList = templates.filter(t => getTemplateMethodologies(t).includes('Agile'));
  const hybridList = templates.filter(t => getTemplateMethodologies(t).includes('Hybrid'));

  // EVM Chart data - points for plotting the S-curve
  // X: Time (Months), Y: Cost (Thousands)
  const chartPoints = [
    { label: 'Jul', pv: 50, ev: 60, ac: 55 },
    { label: 'Aug', pv: 180, ev: 195, ac: 185 },
    { label: 'Sep', pv: 320, ev: 330, ac: 320 },
    { label: 'Oct', pv: 510, ev: 520, ac: 515 },
    { label: 'Nov', pv: 680, ev: 690, ac: 685 },
    { label: 'Dec', pv: 850, ev: 865, ac: 850 },
    { label: 'Jan', pv: 980, ev: 1005, ac: 990 },
    { label: 'Feb', pv: 1100, ev: 1120, ac: 1105 },
    { label: 'Mar', pv: 1200, ev: 1200, ac: 1184.5 } // Target Complete
  ];

  // Map data to SVG coordinate points
  // SVG Width: 500, Height: 200
  // Margins: left 40, right 20, top 20, bottom 30
  const getSvgCoordinates = (key: 'pv' | 'ev' | 'ac') => {
    const width = 440;
    const height = 150;
    const startX = 40;
    const startY = 170; // (height + top)

    return chartPoints.map((pt, idx) => {
      const x = startX + (idx / (chartPoints.length - 1)) * width;
      const val = pt[key];
      // Max value is 1250 for scale
      const y = startY - (val / 1250) * height;
      return `${x},${y}`;
    }).join(' ');
  };

  const pvPath = getSvgCoordinates('pv');
  const evPath = getSvgCoordinates('ev');
  const acPath = getSvgCoordinates('ac');

  return (
    <div className="space-y-6 animate-fadeIn pmi-ui">
      {/* Upper KPIs Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase">PMO Standard Library</span>
            <div className="p-1.5 bg-pmi-navy/10 text-pmi-navy rounded-lg">
              <Layers size={16} />
            </div>
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-bold font-serif text-slate-800">10 Core</h3>
            <p className="text-[11px] text-slate-500">Fully compliant PMI templates</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase">Project Budget Health</span>
            <div className="p-1.5 bg-green-500/10 text-green-600 rounded-lg">
              <DollarSign size={16} />
            </div>
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-bold font-serif text-green-600">$1,184,500</h3>
            <p className="text-[11px] text-slate-500">Actual vs $1.2M baseline budget</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase">Schedule Performance</span>
            <div className="p-1.5 bg-pmi-gold/10 text-pmi-gold rounded-lg">
              <Clock size={16} />
            </div>
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-bold font-serif text-pmi-gold">+2.4% SV</h3>
            <p className="text-[11px] text-slate-500">Slightly ahead of planned schedules</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase">EVM Metrics (CPI)</span>
            <div className="p-1.5 bg-pmi-navy/10 text-pmi-navy rounded-lg">
              <Activity size={16} />
            </div>
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-bold font-serif text-pmi-navy">1.01 Index</h3>
            <p className="text-[11px] text-slate-500">Highly efficient cost performance</p>
          </div>
        </div>
      </div>

      {/* Main Layout: S-Curve Left, Matchmaker Right */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* EVM Earned Value Curve Visualizer */}
        <div className="lg:col-span-3 bg-white p-6 rounded-xl border border-slate-200/80 shadow-xs space-y-6 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-pmi-navy animate-pulse" />
              <h3 className="font-serif font-bold text-slate-800 text-lg">EVM Performance Tracking (Project S-Curve)</h3>
            </div>
            <p className="text-xs text-slate-400">
              Interactive project S-Curve tracking Planned Value vs. Earned Value and Actual Cost.
            </p>
          </div>

          {/* SVG Chart */}
          <div className="relative w-full overflow-hidden bg-slate-50/50 rounded-lg p-4 border border-slate-100">
            <svg viewBox="0 0 500 200" className="w-full h-auto">
              {/* Grid Lines */}
              <line x1="40" y1="20" x2="480" y2="20" stroke="#E2E8F0" strokeDasharray="3,3" />
              <line x1="40" y1="70" x2="480" y2="70" stroke="#E2E8F0" strokeDasharray="3,3" />
              <line x1="40" y1="120" x2="480" y2="120" stroke="#E2E8F0" strokeDasharray="3,3" />
              <line x1="40" y1="170" x2="480" y2="170" stroke="#94A3B8" strokeWidth="1" />

              {/* S-Curves */}
              <polyline points={pvPath} fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4,4" />
              <polyline points={evPath} fill="none" stroke="#003366" strokeWidth="3" />
              <polyline points={acPath} fill="none" stroke="#FFCC00" strokeWidth="2.5" />

              {/* Graph Nodes */}
              {chartPoints.map((pt, idx) => {
                const x = 40 + (idx / (chartPoints.length - 1)) * 440;
                return (
                  <g key={idx} className="group cursor-pointer">
                    <circle cx={x} cy={170 - (pt.ev / 1250) * 150} r="4" fill="#003366" />
                    <circle cx={x} cy={170 - (pt.ac / 1250) * 150} r="3" fill="#FFCC00" />
                    <text x={x} y="190" fontSize="8" textAnchor="middle" fill="#94A3B8" className="font-mono">
                      {pt.label}
                    </text>
                  </g>
                );
              })}

              {/* Title tags inside chart */}
              <text x="50" y="35" fontSize="8" fill="#94A3B8" fontWeight="bold">1.2M -</text>
              <text x="50" y="115" fontSize="8" fill="#94A3B8" fontWeight="bold">600K -</text>
            </svg>
          </div>

          {/* Legend and Indexes */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-1.5 justify-center">
              <span className="w-2.5 h-0.5 border-t border-dashed border-slate-400" />
              <div className="text-center">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Planned Value</span>
                <span className="text-xs font-semibold text-slate-700 font-mono">$1.20M</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 justify-center border-x border-slate-100">
              <span className="w-2.5 h-1 bg-pmi-navy" />
              <div className="text-center">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Earned Value</span>
                <span className="text-xs font-semibold text-pmi-navy font-mono">$1.20M</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 justify-center">
              <span className="w-2.5 h-0.5 bg-pmi-gold" />
              <div className="text-center">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Actual Cost</span>
                <span className="text-xs font-semibold text-pmi-gold font-mono">$1.18M</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Matchmaker Wizard */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-1 bg-pmi-gold/10 text-pmi-gold rounded-lg">
                <HelpCircle size={18} />
              </div>
              <h3 className="font-serif font-bold text-slate-800 text-base">PMO Document Matchmaker</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Not sure which project document you need to authorize, plan, or update? Choose your current project management goal below to find the correct PMI template.
            </p>

            <div className="space-y-3">
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                What is your current objective?
              </label>
              <select 
                value={selectedGoal} 
                onChange={(e) => setSelectedGoal(e.target.value)}
                className="w-full text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-2.5 outline-hidden focus:border-pmi-navy focus:bg-white transition"
              >
                {goals.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.label.length > 55 ? g.label.slice(0, 52) + '...' : g.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="bg-pmi-warm-gray border border-pmi-gold/10 p-4 rounded-lg space-y-3">
            <div className="space-y-1">
              <span className="text-[9px] font-bold text-pmi-gold uppercase tracking-wider">Recommended Template</span>
              <h4 className="font-serif font-bold text-sm text-slate-800">
                {currentGoal.docName}
              </h4>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              This document establishes proper PMI guidelines to execute this deliverable and secure formal authorization.
            </p>

            <button 
              onClick={() => onSelectTemplateById(currentGoal.templateId)}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-pmi-navy hover:bg-pmi-navy/90 text-white rounded-lg text-xs font-semibold tracking-wide transition cursor-pointer"
            >
              Configure Template
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

      </div>

      {/* Methodology-Specific Libraries (Agile & Hybrid Sections) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Agile Methodology Section */}
        <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-amber-500/10 text-amber-600 rounded-lg">
                <Flame size={18} />
              </div>
              <div>
                <h3 className="font-serif font-bold text-slate-800 text-sm">Agile Scrum Deliverables Framework</h3>
                <p className="text-[10px] text-slate-400">Scrum ceremonies & adaptive project iterations.</p>
              </div>
            </div>
            <span className="text-[9px] font-mono font-bold uppercase bg-amber-50 text-amber-600 px-2 py-0.5 rounded border border-amber-200/50">
              Agile Track
            </span>
          </div>

          <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1 custom-scrollbar">
            {agileList.map((t) => {
              const isAgileSpecific = t.id.startsWith('sprint') || t.id.startsWith('daily-scrum');
              return (
                <div key={t.id} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-slate-200 bg-slate-50/30 transition">
                  <div className="min-w-0 flex-1 pr-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-mono text-[9px] px-1 bg-slate-100 text-slate-500 rounded font-semibold shrink-0">{t.code}</span>
                      <h4 className="font-sans font-bold text-xs text-slate-700 truncate">{t.title}</h4>
                      {!isAgileSpecific && (
                        <span className="text-[8px] font-bold text-indigo-500 bg-indigo-50 px-1.5 py-0.2 rounded-full border border-indigo-100 uppercase shrink-0">
                          Shared
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-slate-400 truncate mt-1">{t.description}</p>
                  </div>
                  <button 
                    onClick={() => onSelectTemplateById(t.id)}
                    className="px-2.5 py-1.5 bg-pmi-navy hover:bg-pmi-navy/90 text-white text-[10px] font-bold rounded-md transition cursor-pointer shrink-0"
                  >
                    Configure
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hybrid Governance Section */}
        <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-indigo-500/10 text-indigo-600 rounded-lg">
                <Shuffle size={18} />
              </div>
              <div>
                <h3 className="font-serif font-bold text-slate-800 text-sm">Hybrid Governance Deliverables</h3>
                <p className="text-[10px] text-slate-400">Bridging predictive stage-gates with sprint velocity.</p>
              </div>
            </div>
            <span className="text-[9px] font-mono font-bold uppercase bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded border border-indigo-200/50">
              Hybrid Track
            </span>
          </div>

          <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1 custom-scrollbar">
            {hybridList.map((t) => {
              const isHybridSpecific = t.id.startsWith('hybrid') || t.id.startsWith('earned-velocity');
              return (
                <div key={t.id} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-slate-200 bg-slate-50/30 transition">
                  <div className="min-w-0 flex-1 pr-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-mono text-[9px] px-1 bg-slate-100 text-slate-500 rounded font-semibold shrink-0">{t.code}</span>
                      <h4 className="font-sans font-bold text-xs text-slate-700 truncate">{t.title}</h4>
                      {!isHybridSpecific && (
                        <span className="text-[8px] font-bold text-indigo-500 bg-indigo-50 px-1.5 py-0.2 rounded-full border border-indigo-100 uppercase shrink-0">
                          Shared
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-slate-400 truncate mt-1">{t.description}</p>
                  </div>
                  <button 
                    onClick={() => onSelectTemplateById(t.id)}
                    className="px-2.5 py-1.5 bg-pmi-navy hover:bg-pmi-navy/90 text-white text-[10px] font-bold rounded-md transition cursor-pointer shrink-0"
                  >
                    Configure
                  </button>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Process Group Journey Map */}
      <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <h3 className="font-serif font-bold text-slate-800 text-lg">PMBOK Process Group Deliverables Map</h3>
            <p className="text-xs text-slate-400">The 6 sequential Performance Phases and their primary control files.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { phase: 'Pre-Initiation', code: 'PMI-PI-00', docs: ['Pre-Initiation Guide'], color: 'border-slate-300 bg-slate-50/50 text-slate-700' },
            { phase: 'Initiating', code: 'PMI-01, 02', docs: ['Project Charter', 'Stakeholder Register'], color: 'border-blue-200 bg-blue-50/20 text-blue-800' },
            { phase: 'Planning', code: 'PMI-03, 04, 05, 06', docs: ['Project Plan', 'WBS Dictionary', 'Risk Register', 'Comms Plan'], color: 'border-pmi-gold/30 bg-pmi-warm-gray text-pmi-charcoal' },
            { phase: 'Executing', code: 'PMI-07', docs: ['Change Request Form'], color: 'border-purple-200 bg-purple-50/20 text-purple-800' },
            { phase: 'Monitoring & Controlling', code: 'PMI-08', docs: ['Project Status Report'], color: 'border-yellow-200 bg-yellow-50/20 text-yellow-800' },
            { phase: 'Closing', code: 'PMI-09, 10', docs: ['Lessons Learned', 'Closure Report'], color: 'border-green-200 bg-green-50/20 text-green-800' }
          ].map((item, idx) => (
            <div key={idx} className={`p-4 rounded-xl border ${item.color} space-y-3 flex flex-col justify-between`}>
              <div className="space-y-1">
                <span className="block text-[9px] font-mono font-bold uppercase opacity-85">Phase 0{idx}</span>
                <h4 className="font-serif font-bold text-xs leading-tight">{item.phase}</h4>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-100/50">
                {item.docs.map((doc, dIdx) => (
                  <span key={dIdx} className="block text-[10px] leading-tight text-slate-600 bg-white/70 px-2 py-0.5 rounded border border-slate-100/20 font-medium">
                    {doc}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
