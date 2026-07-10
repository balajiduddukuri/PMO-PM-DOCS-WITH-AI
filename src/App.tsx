import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PMI_TEMPLATES, 
  PMITemplate 
} from './data/templates';
import DashboardOverview from './components/DashboardOverview';
import StyleGuide from './components/StyleGuide';
import DocumentViewer from './components/DocumentViewer';
import ReviewPanelDocs from './components/ReviewPanelDocs';
import { 
  LayoutDashboard, 
  Palette, 
  Search, 
  FileText, 
  ChevronRight, 
  CheckCircle2, 
  Briefcase,
  Layers,
  BookOpen,
  FolderDot,
  Flame,
  Shuffle,
  GitBranch,
  ShieldCheck
} from 'lucide-react';

export default function App() {
  const [templates, setTemplates] = useState<PMITemplate[]>(PMI_TEMPLATES);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);
  const [currentTab, setCurrentTab] = useState<'dashboard' | 'style-guide' | 'documents' | 'review-panel'>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [methodologyTab, setMethodologyTab] = useState<'Predictive' | 'Agile' | 'Hybrid'>('Predictive');

  // Handle document content updates (live editing)
  const handleUpdateTemplate = (updatedTemplate: PMITemplate) => {
    setTemplates(prev => prev.map(t => t.id === updatedTemplate.id ? updatedTemplate : t));
  };

  // Reset a specific template to default
  const handleResetTemplate = () => {
    if (!selectedTemplateId) return;
    const original = PMI_TEMPLATES.find(t => t.id === selectedTemplateId);
    if (original) {
      // Create deep clone of the original default template
      const clonedOriginal = JSON.parse(JSON.stringify(original)) as PMITemplate;
      setTemplates(prev => prev.map(t => t.id === selectedTemplateId ? clonedOriginal : t));
    }
  };

  const activeTemplate = templates.find(t => t.id === selectedTemplateId);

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

  // Group templates by their PMBOK process group, filtered by active methodology
  const groupedTemplates = templates
    .filter(t => getTemplateMethodologies(t).includes(methodologyTab))
    .reduce((acc, template) => {
      const phase = template.phase;
      if (!acc[phase]) {
        acc[phase] = [];
      }
      acc[phase].push(template);
      return acc;
    }, {} as { [key: string]: PMITemplate[] });

  // Filter templates based on search query (search code, title, phase, description)
  const filteredTemplates = templates.filter(t => {
    const query = searchQuery.toLowerCase();
    return (
      t.title.toLowerCase().includes(query) ||
      t.code.toLowerCase().includes(query) ||
      t.phase.toLowerCase().includes(query) ||
      t.description.toLowerCase().includes(query)
    );
  });

  const handleSelectTemplate = (id: string) => {
    setSelectedTemplateId(id);
    setCurrentTab('documents');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col xl:flex-row pmi-ui selection:bg-pmi-navy/10">
      
      {/* LEFT SIDEBAR PANEL */}
      <aside className="w-full xl:w-80 bg-white text-slate-800 xl:fixed xl:top-0 xl:bottom-0 xl:left-0 flex flex-col z-20 border-r border-slate-200/80 shadow-md">
        {/* Brand Header */}
        <div className="p-6 border-b border-slate-200/80 flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-pmi-navy text-white shadow-md">
            <Briefcase size={18} className="stroke-[2.5]" />
          </div>
          <div>
            <h1 className="font-sans font-bold text-slate-900 text-sm leading-tight tracking-tight uppercase">PMO Master Hub</h1>
            <p className="text-[9px] text-pmi-navy font-mono font-bold tracking-widest uppercase opacity-85">PMBOK® 7th Aligned</p>
          </div>
        </div>

        {/* Global Nav Toggles */}
        <div className="p-4 space-y-1">
          <button
            onClick={() => { setCurrentTab('dashboard'); setSelectedTemplateId(null); }}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition cursor-pointer ${
              currentTab === 'dashboard' && !selectedTemplateId
                ? 'bg-pmi-navy text-white shadow-sm'
                : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <LayoutDashboard size={16} />
              <span>Executive Dashboard</span>
            </div>
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          </button>

          <button
            onClick={() => { setCurrentTab('style-guide'); setSelectedTemplateId(null); }}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition cursor-pointer ${
              currentTab === 'style-guide' && !selectedTemplateId
                ? 'bg-pmi-navy text-white shadow-sm'
                : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Palette size={16} />
              <span>Styling & Governance Guide</span>
            </div>
            <div className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-bold uppercase ${
              currentTab === 'style-guide' && !selectedTemplateId
                ? 'bg-white/20 text-white'
                : 'bg-slate-100 text-slate-500'
            }`}>Ref</div>
          </button>

          <button
            onClick={() => { setCurrentTab('review-panel'); setSelectedTemplateId(null); }}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition cursor-pointer ${
              currentTab === 'review-panel' && !selectedTemplateId
                ? 'bg-pmi-navy text-white shadow-sm'
                : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <ShieldCheck size={16} />
              <span>Expert Review Panel & Docs</span>
            </div>
            <div className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-bold uppercase ${
              currentTab === 'review-panel' && !selectedTemplateId
                ? 'bg-white/20 text-white'
                : 'bg-amber-100 text-amber-700'
            }`}>Audit</div>
          </button>
        </div>

        {/* Governance Methodology Filter Tabs */}
        <div className="px-4 py-3 border-t border-slate-100 bg-slate-50/50">
          <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">
            Governance Framework
          </span>
          <div className="flex bg-slate-100 p-1 rounded-lg">
            {(['Predictive', 'Agile', 'Hybrid'] as const).map((method) => {
              const isActive = methodologyTab === method;
              return (
                <button
                  key={method}
                  onClick={() => {
                    setMethodologyTab(method);
                  }}
                  className={`flex-1 flex flex-col items-center gap-1 py-1.5 rounded-md text-[9px] font-bold tracking-wide transition cursor-pointer ${
                    isActive 
                      ? 'bg-white text-pmi-navy shadow-xs border-b border-slate-200' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-1">
                    {method === 'Predictive' && <GitBranch size={10} className="shrink-0" />}
                    {method === 'Agile' && <Flame size={10} className="shrink-0 text-amber-500" />}
                    {method === 'Hybrid' && <Shuffle size={10} className="shrink-0 text-indigo-500" />}
                    <span>{method}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Real-time search */}
        <div className="px-4 py-2 border-t border-slate-100">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search templates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 text-slate-800 outline-hidden placeholder:text-slate-400 focus:border-pmi-navy focus:bg-white transition"
            />
          </div>
        </div>

        {/* Grouped Document Navigator */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5 custom-scrollbar">
          {searchQuery ? (
            /* Search Results View */
            <div className="space-y-2">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2">
                Matching Deliverables ({filteredTemplates.length})
              </h3>
              {filteredTemplates.length > 0 ? (
                <div className="space-y-1">
                  {filteredTemplates.map((t) => {
                    const isSelected = selectedTemplateId === t.id;
                    const isShared = getTemplateMethodologies(t).length > 1;
                    return (
                      <button
                        key={t.id}
                        onClick={() => handleSelectTemplate(t.id)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-xs transition cursor-pointer ${
                          isSelected 
                            ? 'bg-pmi-navy text-white font-semibold shadow-xs' 
                            : 'hover:bg-slate-50 text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className={`font-mono text-[9px] px-1 py-0.2 rounded shrink-0 ${
                            isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                          }`}>{t.code}</span>
                          <span className="truncate">{t.title}</span>
                        </div>
                        {isShared && (
                          <span className={`text-[8px] font-bold tracking-wide px-1.5 py-0.2 rounded-full uppercase shrink-0 ${
                            isSelected ? 'bg-white/30 text-white' : 'bg-slate-100 text-slate-400'
                          }`}>
                            Shared
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="text-[11px] text-slate-400 italic px-2">No documents match search.</p>
              )}
            </div>
          ) : (
            /* Normal Phase grouping navigation */
            (['Pre-Initiation', 'Initiating', 'Planning', 'Executing', 'Monitoring & Controlling', 'Closing'] as const).map((phase) => {
              const phaseTemplates = groupedTemplates[phase] || [];
              if (phaseTemplates.length === 0) return null;
              const templatesList = phaseTemplates;
              return (
                <div key={phase} className="space-y-2">
                  <div className="flex items-center gap-1.5 px-2">
                    <FolderDot size={12} className="text-pmi-navy opacity-70" />
                    <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      {phase}
                    </h3>
                  </div>
                  <div className="space-y-1">
                    {templatesList.map((t) => {
                      const isSelected = selectedTemplateId === t.id;
                      const isShared = getTemplateMethodologies(t).length > 1;
                      return (
                        <button
                          key={t.id}
                          onClick={() => handleSelectTemplate(t.id)}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-xs transition cursor-pointer ${
                            isSelected 
                              ? 'bg-pmi-navy text-white font-semibold shadow-xs' 
                              : 'hover:bg-slate-50 text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className={`font-mono text-[9px] px-1 rounded shrink-0 ${
                              isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                            }`}>
                              {t.code}
                            </span>
                            <span className="truncate">{t.title}</span>
                          </div>
                          
                          <div className="flex items-center gap-1.5">
                            {isShared && (
                              <span className={`text-[8px] font-bold tracking-wide px-1.5 py-0.2 rounded-full uppercase shrink-0 ${
                                isSelected ? 'bg-white/30 text-white' : 'bg-slate-100 text-slate-400'
                              }`}>
                                Shared
                              </span>
                            )}
                            <ChevronRight size={12} className={isSelected ? 'text-white' : 'text-slate-400'} />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Sidebar Footer Profiles */}
        <div className="p-4 border-t border-slate-200/80 bg-slate-50 flex flex-col gap-2 text-[11px]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <div className="min-w-0">
                <span className="block font-semibold text-slate-800 truncate">Balaji Duddukuri, PMP®</span>
                <span className="block text-slate-500 text-[9px] font-mono">Executive Director</span>
              </div>
            </div>
            <span className="font-mono text-[9px] text-pmi-navy bg-pmi-navy/10 px-1.5 py-0.5 rounded border border-pmi-navy/20 font-bold shrink-0">
              2026 Ready
            </span>
          </div>
          <div className="text-[9px] text-slate-400 border-t border-slate-200/50 pt-2 text-center">
            PMBOK 7 & PMBOK 8-era Compliant
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT WORKSPACE */}
      <main className="flex-1 xl:ml-80 min-h-screen flex flex-col">
        {/* Navigation Top Header for smaller screens, breadcrumbs for large */}
        <header className="bg-white border-b border-slate-200/80 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold font-sans">
              {selectedTemplateId ? 'PMO Deliverables' : 'Core Hub'}
            </span>
            <ChevronRight size={14} className="text-slate-300" />
            <span className="text-xs font-bold text-pmi-navy font-sans">
              {selectedTemplateId 
                ? `${activeTemplate?.code}: ${activeTemplate?.title}` 
                : currentTab === 'dashboard' 
                  ? 'Executive PMO Overview' 
                  : currentTab === 'style-guide'
                    ? 'PMI Style & Brand Guidelines'
                    : 'Expert Panel Review & Documentation'
              }
            </span>
          </div>

          <div className="text-[11px] text-slate-400 font-sans hidden md:flex items-center gap-1">
            <span>Status:</span>
            <span className="font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded border border-green-100 flex items-center gap-1">
              <CheckCircle2 size={12} />
              EVM Baselined
            </span>
          </div>
        </header>

        {/* Tab / View Router Area */}
        <div className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedTemplateId || currentTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {selectedTemplateId && activeTemplate ? (
                <DocumentViewer
                  template={activeTemplate}
                  onUpdateTemplate={handleUpdateTemplate}
                  onResetTemplate={handleResetTemplate}
                />
              ) : currentTab === 'dashboard' ? (
                <DashboardOverview
                  templates={templates}
                  onSelectTemplateById={handleSelectTemplate}
                />
              ) : currentTab === 'style-guide' ? (
                <StyleGuide 
                  onSelectTemplateById={handleSelectTemplate}
                />
              ) : (
                <ReviewPanelDocs
                  onSelectTemplateById={handleSelectTemplate}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
