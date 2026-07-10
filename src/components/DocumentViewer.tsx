import React, { useState } from 'react';
import { PMITemplate, TableData } from '../data/templates';
import { exportTemplateToDoc } from '../utils/docExport';
import { exportTemplateToPdf } from '../utils/pdfExport';
import { 
  Download, 
  RotateCcw, 
  CheckCircle, 
  HelpCircle, 
  Edit3, 
  FileText, 
  Sparkles, 
  ListTodo,
  TrendingUp,
  Award
} from 'lucide-react';

interface DocumentViewerProps {
  template: PMITemplate;
  onUpdateTemplate: (updated: PMITemplate) => void;
  onResetTemplate: () => void;
}

export default function DocumentViewer({ template, onUpdateTemplate, onResetTemplate }: DocumentViewerProps) {
  const [activeTab, setActiveTab] = useState<'preview' | 'audit' | 'ai'>('preview');
  const [editingSectionId, setEditingSectionId] = useState<string | null>(null);
  const [editingMetaKey, setEditingMetaKey] = useState<string | null>(null);
  const [editingTableCell, setEditingTableCell] = useState<{ secId: string, rowIdx: number, colIdx: number } | null>(null);

  // AI Assistant states
  const [customInstructions, setCustomInstructions] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<{
    action: 'generate-dummy' | 'suggest-improvements' | 'check-pmbok';
    data: any;
  } | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Hardcoded audit compliance checklist matching standard PMI protocols
  const [auditChecks, setAuditChecks] = useState<{ [key: string]: boolean }>({
    'sponsor-signed': true,
    'objectives-measurable': false,
    'stakeholders-classified': false,
    'baselines-established': true,
    'contingency-calculated': false,
    'escalation-agreed': true,
  });

  const handleAuditToggle = (id: string) => {
    setAuditChecks(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const calculateComplianceScore = () => {
    // If we have an AI-assigned compliance audit score, blend it in or prioritize it
    if (aiResult && aiResult.action === 'check-pmbok' && aiResult.data?.overallScore !== undefined) {
      return aiResult.data.overallScore;
    }
    const checked = Object.values(auditChecks).filter(Boolean).length;
    const total = Object.keys(auditChecks).length;
    return Math.round((checked / total) * 100);
  };

  const complianceScore = calculateComplianceScore();

  // Call the server-side Gemini API route
  const handleAiAction = async (action: 'generate-dummy' | 'suggest-improvements' | 'check-pmbok') => {
    setAiLoading(true);
    setAiError(null);
    setAiResult(null);
    setSuccessMsg(null);

    try {
      const response = await fetch('/api/ai/document-assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          template,
          additionalPrompt: customInstructions,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || `Failed with status ${response.status}`);
      }

      const data = await response.json();
      setAiResult({ action, data });
      
      if (action === 'check-pmbok' && data.overallScore !== undefined) {
        setSuccessMsg(`Compliance audit completed! Alignment rated at ${data.overallScore}%.`);
        setTimeout(() => setSuccessMsg(null), 5000);
      }
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || 'An error occurred while connecting to the AI Assistant.');
    } finally {
      setAiLoading(false);
    }
  };

  // Instantly apply AI generated dummy data to the active document state
  const applyDummyData = () => {
    if (!aiResult || aiResult.action !== 'generate-dummy' || !aiResult.data) return;
    const { metadata, sections } = aiResult.data;

    const updatedSections = template.sections.map(sec => {
      const aiSec = sections.find((s: any) => s.id === sec.id);
      if (aiSec) {
        const updatedSec = { ...sec };
        if (aiSec.content !== undefined) {
          updatedSec.content = aiSec.content;
        }
        if (aiSec.tableRows !== undefined && sec.tableData) {
          updatedSec.tableData = {
            ...sec.tableData,
            rows: aiSec.tableRows
          };
        }
        return updatedSec;
      }
      return sec;
    });

    onUpdateTemplate({
      ...template,
      metadata: {
        ...template.metadata,
        ...metadata,
      },
      sections: updatedSections,
    });

    setSuccessMsg('Successfully populated document with AI generated project data!');
    // Automatically switch to document preview to reveal changes
    setTimeout(() => setSuccessMsg(null), 5000);
  };

  // Apply a rewritten suggestion to a single text or table section
  const applySingleSectionRewrite = (secId: string, content?: string, tableRows?: string[][]) => {
    const updatedSections = template.sections.map(sec => {
      if (sec.id === secId) {
        const updatedSec = { ...sec };
        if (content !== undefined) {
          updatedSec.content = content;
        }
        if (tableRows !== undefined && sec.tableData) {
          updatedSec.tableData = {
            ...sec.tableData,
            rows: tableRows
          };
        }
        return updatedSec;
      }
      return sec;
    });

    onUpdateTemplate({
      ...template,
      sections: updatedSections,
    });

    setSuccessMsg('Applied rewrite to section!');
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  // Apply all rewritten section suggestions in a single click
  const applyAllRewrites = () => {
    if (!aiResult || aiResult.action !== 'suggest-improvements' || !aiResult.data) return;
    const { sections } = aiResult.data;

    const updatedSections = template.sections.map(sec => {
      const aiSec = sections.find((s: any) => s.id === sec.id);
      if (aiSec) {
        const updatedSec = { ...sec };
        if (aiSec.improvedContent !== undefined) {
          updatedSec.content = aiSec.improvedContent;
        }
        if (aiSec.improvedTableRows !== undefined && sec.tableData) {
          updatedSec.tableData = {
            ...sec.tableData,
            rows: aiSec.improvedTableRows
          };
        }
        return updatedSec;
      }
      return sec;
    });

    onUpdateTemplate({
      ...template,
      sections: updatedSections,
    });

    setSuccessMsg('Applied all rewrites to the document successfully!');
    setTimeout(() => setSuccessMsg(null), 5000);
  };

  // Handlers for inline text/metadata edits
  const handleMetaChange = (key: string, newVal: string) => {
    const updatedMeta = { ...template.metadata, [key]: newVal };
    onUpdateTemplate({ ...template, metadata: updatedMeta });
  };

  const handleTextSectionChange = (secId: string, newVal: string) => {
    const updatedSections = template.sections.map(sec => {
      if (sec.id === secId) {
        return { ...sec, content: newVal };
      }
      return sec;
    });
    onUpdateTemplate({ ...template, sections: updatedSections });
  };

  const handleTableCellChange = (secId: string, rowIdx: number, colIdx: number, newVal: string) => {
    const updatedSections = template.sections.map(sec => {
      if (sec.id === secId && sec.tableData) {
        const updatedRows = sec.tableData.rows.map((row, rIdx) => {
          if (rIdx === rowIdx) {
            return row.map((cell, cIdx) => (cIdx === colIdx ? newVal : cell));
          }
          return row;
        });
        return {
          ...sec,
          tableData: { ...sec.tableData, rows: updatedRows }
        };
      }
      return sec;
    });
    onUpdateTemplate({ ...template, sections: updatedSections });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 animate-fadeIn pmi-ui">
      {/* Left 3 Cols: Core Document Panel */}
      <div className="xl:col-span-3 space-y-4">
        {/* Document Header Controls */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-pmi-navy/10 text-pmi-navy font-mono font-bold text-sm">
              {template.code}
            </span>
            <div>
              <h2 className="text-base font-bold text-slate-800">{template.title}</h2>
              <p className="text-xs text-slate-400">PMBOK Phase: <span className="font-semibold text-pmi-navy">{template.phase}</span></p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => {
                setActiveTab('ai');
                const sidebar = document.getElementById('pmo-sidebar-panel');
                if (sidebar) sidebar.scrollIntoView({ behavior: 'smooth' });
              }}
              title="Open Gemini PMO Copilot and AI Assistant"
              className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 border rounded-lg text-xs font-bold tracking-wide transition cursor-pointer shadow-xs ${
                activeTab === 'ai' 
                ? 'bg-pmi-gold text-pmi-charcoal border-pmi-gold' 
                : 'border-pmi-gold/30 bg-pmi-warm-gray text-pmi-gold hover:bg-pmi-gold/10'
              }`}
            >
              <Sparkles size={14} className={activeTab === 'ai' ? 'animate-pulse' : ''} />
              Gemini AI Copilot
            </button>
            <button
              onClick={onResetTemplate}
              title="Reset document content back to standard defaults"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg text-xs font-semibold tracking-wide transition cursor-pointer"
            >
              <RotateCcw size={14} />
              Reset Default
            </button>
            <button
              onClick={() => exportTemplateToDoc(template)}
              title="Export as highly-compatible MS Word document"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 border border-pmi-navy text-pmi-navy hover:bg-pmi-navy/5 rounded-lg text-xs font-bold tracking-wide transition cursor-pointer"
            >
              <Download size={14} />
              Word DOC
            </button>
            <button
              onClick={() => exportTemplateToPdf(template)}
              title="Download beautifully styled PDF matching PMI brand specifications"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-pmi-navy hover:bg-pmi-navy/90 text-white rounded-lg text-xs font-bold tracking-wide transition shadow-sm cursor-pointer"
            >
              <FileText size={14} />
              Export PDF
            </button>
          </div>
        </div>

        {/* The Paper Sheet Container */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 sm:p-12 space-y-8 relative overflow-hidden">
          {/* Top Decorative bar */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-pmi-navy" />

          {/* Letterhead */}
          <div className="border-b-2 border-pmi-navy pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] tracking-[0.2em] font-sans font-bold text-pmi-gold uppercase block">
                PMI-APPROVED PMO TEMPLATE
              </span>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-pmi-navy tracking-tight">
                {template.title}
              </h1>
            </div>
            <div className="text-left sm:text-right">
              <span className="inline-block border-2 border-pmi-navy px-3 py-1 font-mono font-bold text-lg text-pmi-navy">
                {template.code}
              </span>
            </div>
          </div>

          {/* Guidelines Banner */}
          <div className="p-4 bg-pmi-warm-gray rounded-xl border border-pmi-gold/15 space-y-1">
            <div className="flex items-center gap-2 text-pmi-gold">
              <Sparkles size={14} className="flex-shrink-0" />
              <span className="text-xs font-bold uppercase tracking-wider">Customizable Interactive Workspace</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
              💡 <strong>How to customize:</strong> Click directly on any value inside the administrative table or double-click paragraphs and table cells below to edit text in-place. Changes are captured in real-time and will be compiled into your exported MS Word file.
            </p>
          </div>

          {/* Metadata Grid */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase">Project Administrative Metadata</h3>
            <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/20">
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
                <div className="divide-y divide-slate-200">
                  {Object.entries(template.metadata).slice(0, 4).map(([key, value]) => (
                    <div key={key} className="grid grid-cols-3 text-xs">
                      <div className="col-span-1 bg-pmi-navy text-white font-semibold p-3 flex items-center border-r border-slate-200">
                        {key}
                      </div>
                      <div className="col-span-2 p-3 font-sans text-slate-700 bg-white">
                        {editingMetaKey === key ? (
                          <input
                            type="text"
                            value={value}
                            onChange={(e) => handleMetaChange(key, e.target.value)}
                            onBlur={() => setEditingMetaKey(null)}
                            onKeyDown={(e) => e.key === 'Enter' && setEditingMetaKey(null)}
                            autoFocus
                            className="w-full bg-slate-100 border border-pmi-navy/30 rounded px-2 py-0.5 outline-hidden text-xs"
                          />
                        ) : (
                          <div 
                            onClick={() => setEditingMetaKey(key)}
                            className="cursor-pointer hover:bg-slate-50 hover:text-pmi-navy transition-all py-0.5 rounded px-1 -mx-1"
                            title="Click to edit field value"
                          >
                            {value || <span className="text-slate-300 italic">Empty - click to fill</span>}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="divide-y divide-slate-200">
                  {Object.entries(template.metadata).slice(4).map(([key, value]) => (
                    <div key={key} className="grid grid-cols-3 text-xs">
                      <div className="col-span-1 bg-pmi-navy text-white font-semibold p-3 flex items-center border-r border-slate-200">
                        {key}
                      </div>
                      <div className="col-span-2 p-3 font-sans text-slate-700 bg-white">
                        {editingMetaKey === key ? (
                          <input
                            type="text"
                            value={value}
                            onChange={(e) => handleMetaChange(key, e.target.value)}
                            onBlur={() => setEditingMetaKey(null)}
                            onKeyDown={(e) => e.key === 'Enter' && setEditingMetaKey(null)}
                            autoFocus
                            className="w-full bg-slate-100 border border-pmi-navy/30 rounded px-2 py-0.5 outline-hidden text-xs"
                          />
                        ) : (
                          <div 
                            onClick={() => setEditingMetaKey(key)}
                            className="cursor-pointer hover:bg-slate-50 hover:text-pmi-navy transition-all py-0.5 rounded px-1 -mx-1"
                            title="Click to edit field value"
                          >
                            {value || <span className="text-slate-300 italic">Empty - click to fill</span>}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Document Dynamic Sections */}
          <div className="space-y-8 pmi-document-view">
            {template.sections.map((sec) => (
              <div key={sec.id} className="space-y-3 group/section">
                {/* Section Title */}
                <h2 className="text-lg font-bold text-pmi-navy border-b-2 border-pmi-gold/40 pb-1 tracking-tight flex items-center gap-2">
                  <span>{sec.title}</span>
                  <span className="opacity-0 group-hover/section:opacity-40 transition text-[10px] font-mono text-slate-400 font-normal">
                    (Double-click section text to customize)
                  </span>
                </h2>

                {/* Text Block Content */}
                {sec.type === 'text' && (
                  <div className="text-sm text-slate-700 leading-relaxed font-serif">
                    {editingSectionId === sec.id ? (
                      <textarea
                        value={sec.content}
                        onChange={(e) => handleTextSectionChange(sec.id, e.target.value)}
                        onBlur={() => setEditingSectionId(null)}
                        autoFocus
                        rows={6}
                        className="w-full text-sm font-serif text-slate-800 bg-slate-50 border border-pmi-navy/30 rounded-xl p-4 outline-hidden focus:bg-white focus:border-pmi-navy transition"
                      />
                    ) : (
                      <div 
                        onDoubleClick={() => setEditingSectionId(sec.id)}
                        className="cursor-pointer hover:bg-slate-50/70 p-2.5 rounded-xl border border-dashed border-transparent hover:border-slate-200 transition-all text-justify whitespace-pre-wrap"
                        title="Double-click to edit paragraph content"
                      >
                        {sec.content ? (
                          sec.content.split('\n').map((para, pIdx) => {
                            if (para.startsWith('- ')) {
                              return <li key={pIdx} className="ml-5 list-disc mb-1">{para.substring(2)}</li>;
                            }
                            return <p key={pIdx} className="mb-3">{para}</p>;
                          })
                        ) : (
                          <span className="text-slate-300 italic">No content. Double-click to type...</span>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Table Block Content */}
                {sec.type === 'table' && sec.tableData && (
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-xs text-left border-collapse font-sans">
                      <thead>
                        <tr className="bg-pmi-navy text-white text-[11px] font-semibold tracking-wider">
                          {sec.tableData.headers.map((h, hIdx) => (
                            <th key={hIdx} className="p-3 border border-slate-200 font-bold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {sec.tableData.rows.map((row, rowIdx) => (
                          <tr key={rowIdx} className="hover:bg-slate-50/50 transition">
                            {row.map((cell, colIdx) => {
                              const isEditing = editingTableCell?.secId === sec.id && 
                                                editingTableCell?.rowIdx === rowIdx && 
                                                editingTableCell?.colIdx === colIdx;

                              return (
                                <td key={colIdx} className="p-3 border border-slate-200 font-medium text-slate-600 align-top">
                                  {isEditing ? (
                                    <textarea
                                      value={cell}
                                      onChange={(e) => handleTableCellChange(sec.id, rowIdx, colIdx, e.target.value)}
                                      onBlur={() => setEditingTableCell(null)}
                                      autoFocus
                                      className="w-full text-xs font-sans text-slate-700 bg-slate-50 border border-pmi-navy/40 rounded p-1 outline-hidden"
                                    />
                                  ) : (
                                    <div 
                                      onDoubleClick={() => setEditingTableCell({ secId: sec.id, rowIdx, colIdx })}
                                      className="cursor-pointer hover:bg-slate-100/80 hover:text-pmi-navy p-1 rounded transition-all min-h-6 break-words"
                                      title="Double-click cell to edit value"
                                    >
                                      {cell || <span className="text-slate-300 italic">Empty</span>}
                                    </div>
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Sheet Footer Signoff */}
          <div className="border-t border-slate-200 pt-6 mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-sans text-slate-400">
            <span>PMI PMO Standard - Rev 2026.4</span>
            <span className="font-semibold text-pmi-navy">Enterprise Knowledge Management Systems</span>
          </div>
        </div>
      </div>

      {/* Right 1 Col: Auditor and Compliance Panel */}
      <div id="pmo-sidebar-panel" className="space-y-4">
        {/* Compliance Rating Card */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-1 bg-pmi-navy/10 text-pmi-navy rounded-lg">
              <Award size={18} />
            </div>
            <h3 className="font-bold text-sm text-slate-800">PMO Compliance Rating</h3>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-500">Document Readiness</span>
              <span className={`font-mono font-bold ${complianceScore >= 80 ? 'text-green-600' : 'text-pmi-gold'}`}>
                {complianceScore}% Ready
              </span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  complianceScore >= 80 ? 'bg-green-500' : 'bg-pmi-gold'
                }`}
                style={{ width: `${complianceScore}%` }}
              />
            </div>
          </div>
        </div>

        {/* Audit Checklist Card */}
        <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col">
          {/* Header tabs */}
          <div className="flex border-b border-slate-100 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('preview')}
              className={`flex-1 py-3 text-center transition cursor-pointer ${
                activeTab === 'preview' ? 'border-b-2 border-pmi-navy text-pmi-navy bg-white' : 'text-slate-400 bg-slate-50/50 hover:bg-slate-50'
              }`}
            >
              PMI Guidance
            </button>
            <button
              onClick={() => setActiveTab('audit')}
              className={`flex-1 py-3 text-center transition cursor-pointer ${
                activeTab === 'audit' ? 'border-b-2 border-pmi-navy text-pmi-navy bg-white' : 'text-slate-400 bg-slate-50/50 hover:bg-slate-50'
              }`}
            >
              Governance Checks
            </button>
            <button
              onClick={() => setActiveTab('ai')}
              className={`flex-1 py-3 text-center transition cursor-pointer flex items-center justify-center gap-1 ${
                activeTab === 'ai' ? 'border-b-2 border-pmi-navy text-pmi-navy bg-white' : 'text-slate-400 bg-slate-50/50 hover:bg-slate-50'
              }`}
            >
              <Sparkles size={12} className={activeTab === 'ai' ? 'text-pmi-gold animate-spin-slow' : 'text-slate-400'} />
              AI Assistant
            </button>
          </div>

          {/* Tab Content Panels */}
          <div className="p-5 flex-1 min-h-[300px]">
            {activeTab === 'preview' && (
              <div className="space-y-4 text-xs leading-relaxed text-slate-600 animate-fadeIn">
                <div className="flex items-start gap-2.5 bg-pmi-warm-gray p-3 rounded-lg border-l-4 border-pmi-gold">
                  <HelpCircle size={16} className="text-pmi-gold flex-shrink-0 mt-0.5" />
                  <p className="font-semibold text-pmi-charcoal">
                    About {template.code} Document
                  </p>
                </div>
                <p className="font-sans">
                  {template.description}
                </p>

                <div className="space-y-3.5 pt-2">
                  <h4 className="font-bold text-pmi-navy uppercase tracking-wider text-[10px]">Section Guidelines & Tips</h4>
                  <div className="space-y-3">
                    {template.sections.map((sec) => (
                      <div key={sec.id} className="space-y-1 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                        <span className="block font-bold text-slate-700 text-[11px]">{sec.title}</span>
                        <p className="text-[11px] text-slate-500 font-sans">{sec.guidance}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'audit' && (
              <div className="space-y-4 animate-fadeIn">
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-slate-800">PMO Compliance Checklists</h4>
                  <p className="text-[10px] text-slate-400 font-sans">Mandatory audits prior to signing off baselines</p>
                </div>

                <div className="space-y-3">
                  {[
                    { id: 'sponsor-signed', label: 'Authorized project sponsor named and baseline approved.' },
                    { id: 'objectives-measurable', label: 'Success metrics are quantified with measurable outcomes.' },
                    { id: 'stakeholders-classified', label: 'All power/influence dimensions mapped on registration grid.' },
                    { id: 'baselines-established', label: 'WBS nodes sum exactly up to 100% of the project scope.' },
                    { id: 'contingency-calculated', label: 'EVM thresholds and cost performance metrics defined.' },
                    { id: 'escalation-agreed', label: 'Escalation hierarchy verified and signed by governance board.' }
                  ].map((check) => (
                    <div 
                      key={check.id} 
                      onClick={() => handleAuditToggle(check.id)}
                      className="flex items-start gap-3 p-2.5 rounded-lg border border-slate-50 hover:border-slate-100 bg-slate-50/20 hover:bg-slate-50/50 cursor-pointer transition"
                    >
                      <input
                        type="checkbox"
                        checked={auditChecks[check.id] || false}
                        onChange={() => {}} // Controlled via parent div click
                        className="mt-0.5 rounded border-slate-300 text-pmi-navy focus:ring-pmi-navy focus:ring-1 cursor-pointer"
                      />
                      <span className="text-[11px] text-slate-600 leading-tight">
                        {check.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'ai' && (
              <div className="space-y-4 animate-fadeIn text-xs">
                {/* Header info */}
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-pmi-navy">
                    <Sparkles size={14} className="text-pmi-gold" />
                    <h4 className="font-bold text-sm text-slate-800">Gemini PMBOK Copilot</h4>
                  </div>
                  <p className="text-[10px] text-slate-500 font-sans leading-relaxed">
                    Aligned with PMBOK 7 foundations and PMBOK 8-era practices (2026). Audits quality, suggests enhancements, and auto-generates realistic project data using server-side Gemini 3.5.
                  </p>
                </div>

                {/* Custom tailoring instructions */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    Tailoring & Instructions (Optional)
                  </label>
                  <textarea
                    placeholder="e.g. 'Focus on medical device guidelines', 'Make it concise', 'Chennai offshore center specific'..."
                    value={customInstructions}
                    onChange={(e) => setCustomInstructions(e.target.value)}
                    rows={2}
                    className="w-full text-xs font-sans bg-slate-50 border border-slate-200 rounded-lg p-2.5 outline-hidden focus:bg-white focus:border-pmi-navy transition-all"
                  />
                </div>

                {/* Quick action buttons */}
                <div className="space-y-2">
                  <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest">Select AI Action</span>
                  <div className="grid grid-cols-1 gap-2">
                    <button
                      onClick={() => handleAiAction('generate-dummy')}
                      disabled={aiLoading}
                      className="w-full p-2.5 rounded-lg border border-slate-200 hover:border-pmi-gold/40 hover:bg-pmi-warm-gray/40 text-left transition flex items-center justify-between group disabled:opacity-50 cursor-pointer"
                    >
                      <div className="space-y-0.5">
                        <span className="block font-bold text-slate-700">Auto-Populate Template</span>
                        <span className="block text-[10px] text-slate-400 font-sans">Generates realistic project data for all fields</span>
                      </div>
                      <Sparkles size={14} className="text-slate-400 group-hover:text-pmi-gold transition" />
                    </button>

                    <button
                      onClick={() => handleAiAction('suggest-improvements')}
                      disabled={aiLoading}
                      className="w-full p-2.5 rounded-lg border border-slate-200 hover:border-blue-200 hover:bg-blue-50/10 text-left transition flex items-center justify-between group disabled:opacity-50 cursor-pointer"
                    >
                      <div className="space-y-0.5">
                        <span className="block font-bold text-slate-700">Suggest Enhancements</span>
                        <span className="block text-[10px] text-slate-400 font-sans">Get section critiques & rewrites to review</span>
                      </div>
                      <Edit3 size={14} className="text-slate-400 group-hover:text-blue-500 transition" />
                    </button>

                    <button
                      onClick={() => handleAiAction('check-pmbok')}
                      disabled={aiLoading}
                      className="w-full p-2.5 rounded-lg border border-slate-200 hover:border-purple-200 hover:bg-purple-50/10 text-left transition flex items-center justify-between group disabled:opacity-50 cursor-pointer"
                    >
                      <div className="space-y-0.5">
                        <span className="block font-bold text-slate-700">Check Standards Alignment</span>
                        <span className="block text-[10px] text-slate-400 font-sans">Aligned with PMBOK 7 foundations and PMBOK 8-era (2026)</span>
                      </div>
                      <CheckCircle size={14} className="text-slate-400 group-hover:text-purple-500 transition" />
                    </button>
                  </div>
                </div>

                {/* Loading state */}
                {aiLoading && (
                  <div className="p-4 bg-slate-50 rounded-lg border border-slate-200/80 space-y-2 text-center animate-pulse">
                    <div className="inline-flex items-center gap-1.5 text-pmi-navy font-bold">
                      <Sparkles size={14} className="animate-spin text-pmi-gold" />
                      <span>Gemini is working...</span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-sans">
                      Analyzing structure, evaluating standards, and phrasing corporate context. Please wait up to 10 seconds.
                    </p>
                  </div>
                )}

                {/* Success Message Banner */}
                {successMsg && (
                  <div className="p-3 bg-green-50 text-green-800 border border-green-200 rounded-lg text-center font-semibold animate-fadeIn">
                    {successMsg}
                  </div>
                )}

                {/* Error State */}
                {aiError && (
                  <div className="p-3.5 bg-red-50 text-red-700 border border-red-100 rounded-lg space-y-1">
                    <span className="block font-bold">Execution Failed</span>
                    <p className="text-[10px] leading-relaxed font-sans">{aiError}</p>
                  </div>
                )}

                {/* Results Renderer */}
                {aiResult && !aiLoading && (
                  <div className="space-y-4 border-t border-slate-100 pt-4">
                    {/* Header for results */}
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[10px] uppercase tracking-wider text-slate-400">AI Results</span>
                      <button
                        onClick={() => setAiResult(null)}
                        className="text-slate-400 hover:text-slate-600 font-semibold text-[10px] cursor-pointer"
                      >
                        Clear
                      </button>
                    </div>

                    {/* Action-specific output */}
                    {aiResult.action === 'generate-dummy' && (
                      <div className="space-y-3">
                        <div className="bg-green-50/50 border border-green-100 p-3 rounded-lg space-y-1">
                          <span className="block font-bold text-green-800">Draft Project Data Ready!</span>
                          <p className="text-[10px] text-slate-600 font-sans">
                            Gemini has filled out all administrative metadata and sections with realistic narratives and checklists.
                          </p>
                        </div>
                        <button
                          onClick={applyDummyData}
                          className="w-full py-2 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition shadow-sm flex items-center justify-center gap-1.5 cursor-pointer text-xs"
                        >
                          <CheckCircle size={14} />
                          Apply Data to Template
                        </button>
                      </div>
                    )}

                    {aiResult.action === 'suggest-improvements' && (
                      <div className="space-y-3">
                        <div className="bg-blue-50/50 border border-blue-100 p-3 rounded-lg space-y-1">
                          <span className="block font-bold text-blue-800 text-[10px]">Overall AI Review:</span>
                          <p className="text-[11px] text-slate-700 font-sans leading-relaxed text-justify">{aiResult.data.overallFeedback}</p>
                        </div>

                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span className="block font-bold text-[9px] text-slate-400 uppercase tracking-widest">Section Improvements</span>
                            <button
                              onClick={applyAllRewrites}
                              className="text-blue-600 hover:text-blue-800 font-bold text-[10px] flex items-center gap-0.5 cursor-pointer"
                            >
                              Apply All Rewrites
                            </button>
                          </div>

                          <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                            {aiResult.data.sections?.map((sec: any) => {
                              const docSec = template.sections.find(s => s.id === sec.id);
                              if (!docSec) return null;
                              return (
                                <div key={sec.id} className="p-2.5 bg-slate-50 border border-slate-100 rounded-lg space-y-2 text-left">
                                  <div className="flex items-center justify-between">
                                    <span className="font-bold text-slate-700 text-[10px]">{docSec.title}</span>
                                    <button
                                      onClick={() => applySingleSectionRewrite(sec.id, sec.improvedContent, sec.improvedTableRows)}
                                      className="text-pmi-navy hover:text-pmi-gold font-semibold text-[10px] cursor-pointer"
                                    >
                                      Apply This
                                    </button>
                                  </div>
                                  <p className="text-[10px] text-slate-500 italic font-sans leading-tight bg-white p-1.5 rounded border border-slate-100">
                                    <strong>AI Feedback:</strong> {sec.feedback}
                                  </p>
                                  {sec.improvedContent && (
                                    <p className="text-[10px] text-slate-600 line-clamp-3 bg-white p-1.5 rounded border border-slate-100">
                                      {sec.improvedContent}
                                    </p>
                                  )}
                                  {sec.improvedTableRows && (
                                    <span className="block text-[9px] text-slate-400 font-mono">
                                      Generated {sec.improvedTableRows.length} table rows.
                                    </span>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}

                    {aiResult.action === 'check-pmbok' && (
                      <div className="space-y-3 text-left">
                        <div className="flex items-center gap-3 bg-purple-50/50 border border-purple-100 p-3 rounded-lg">
                          <div className="w-10 h-10 rounded-full border-2 border-purple-400 flex items-center justify-center font-mono font-bold text-xs text-purple-700 bg-white">
                            {aiResult.data.overallScore}%
                          </div>
                          <div className="space-y-0.5">
                            <span className="block font-bold text-purple-800 text-[10px]">PMBOK Standards Alignment Score</span>
                            <span className="block text-[9px] text-slate-500 leading-tight">
                              Aligned with PMBOK 7 foundations and PMBOK 8-era (2026).
                            </span>
                          </div>
                        </div>

                        <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg space-y-1">
                          <span className="block font-bold text-slate-700 text-[10px]">Executive Summary</span>
                          <p className="text-[10px] text-slate-600 font-sans leading-relaxed text-justify">{aiResult.data.pmbokSummary}</p>
                        </div>

                        <div className="space-y-2">
                          <span className="block font-bold text-[9px] text-slate-400 uppercase tracking-widest">Principle Breakdowns</span>
                          <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
                            {aiResult.data.findings?.map((f: any, idx: number) => (
                              <div key={idx} className="p-2.5 border border-slate-100 bg-white rounded-lg space-y-1.5 text-left">
                                <div className="flex items-center justify-between">
                                  <span className="font-bold text-slate-800 text-[10px]">{f.principle}</span>
                                  <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${
                                    f.alignment === 'aligned' ? 'bg-green-100 text-green-800' :
                                    f.alignment === 'partially-aligned' ? 'bg-amber-100 text-amber-800' :
                                    'bg-red-100 text-red-800'
                                  }`}>
                                    {f.alignment}
                                  </span>
                                </div>
                                <p className="text-[10px] text-slate-600 leading-tight font-sans">
                                  <strong>Critique:</strong> {f.critique}
                                </p>
                                <p className="text-[10px] text-purple-700 leading-tight font-sans bg-purple-50/30 p-1.5 rounded border border-purple-100/50">
                                  <strong>Recommendation:</strong> {f.recommendation}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
