import { preInitiationTemplates } from './templates/preInitiation';
import { initiatingTemplates } from './templates/initiating';
import { planningTemplates } from './templates/planning';
import { executingTemplates } from './templates/executing';
import { monitoringTemplates } from './templates/monitoring';
import { closingTemplates } from './templates/closing';
import { agileTemplates } from './templates/agile';
import { hybridTemplates } from './templates/hybrid';

export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface DocumentSection {
  id: string;
  title: string;
  guidance: string;
  type: 'text' | 'table';
  content?: string;
  tableData?: TableData;
}

export interface PMITemplate {
  id: string;
  code: string;
  title: string;
  phase: 'Pre-Initiation' | 'Initiating' | 'Planning' | 'Executing' | 'Monitoring & Controlling' | 'Closing';
  description: string;
  metadata: { [key: string]: string };
  sections: DocumentSection[];
  methodologies?: ('Predictive' | 'Agile' | 'Hybrid')[];
}

// Master index unifying all 25 chapters and supporting templates
export const PMI_TEMPLATES: PMITemplate[] = [
  ...preInitiationTemplates,
  ...initiatingTemplates,
  ...planningTemplates,
  ...executingTemplates,
  ...monitoringTemplates,
  ...closingTemplates,
  ...agileTemplates,
  ...hybridTemplates
];

export const STYLING_GUIDE_CONTENT = {
  title: 'PMI PMO Professional Document Style Guide',
  pmiColors: [
    { name: 'PMI Navy Blue', hex: '#003366', rgb: 'rgb(0, 51, 102)', description: 'Primary brand identifier, used for document title bars, primary headers, and tables.' },
    { name: 'PMI Metallic Gold', hex: '#FFCC00', rgb: 'rgb(255, 204, 0)', description: 'Accent color, used for bottom borders, highlights, and secondary elements.' },
    { name: 'PMI Dark Slate Gray', hex: '#4A5568', rgb: 'rgb(74, 85, 104)', description: 'Secondary font and sub-headers; provides contrast and readability.' },
    { name: 'PMI Warm Gray', hex: '#F8FAFC', rgb: 'rgb(248, 250, 252)', description: 'Background shade, used to isolate PMI guidance blocks and table zebra striping.' },
    { name: 'PMI Charcoal', hex: '#1E293B', rgb: 'rgb(30, 41, 59)', description: 'Primary typography color for maximum contrast and clean aesthetics.' }
  ],
  typography: {
    headings: 'Lora (Editorial Serif for academic, standard authority feel)',
    body: 'Inter (Sleek Sans-Serif for high readability across screen sizes)',
    hierarchy: [
      { level: 'Title', size: '24px / 1.75rem', style: 'Lora Bold, Upper Case, Navy' },
      { level: 'Subtitle', size: '14px / 0.875rem', style: 'Inter Regular, Italic, Slate' },
      { level: 'Heading 1', size: '18px / 1.125rem', style: 'Lora Semi-bold, Bottom Gold Border' },
      { level: 'Body Text', size: '14px / 0.875rem', style: 'Inter Regular, Charcoal' }
    ]
  },
  bestPractices: [
    { title: 'The 100% Rule in WBS', text: 'All deliverables and task nodes in a WBS dictionary must sum up exactly to 100% of the project scope. There must be no extra work outside the charter, and no missing scope.' },
    { title: 'Traceability of Change Control', text: 'Every Change Request (Form PMI-07) must be logged and cross-referenced with the Cost Baseline and Schedule Baseline. No work package should be updated without CCB approval.' },
    { title: 'Escalation Integrity', text: 'Issues should follow the project’s specific escalation matrix to prevent high-level executive fatigue. Only blockages that breach baseline thresholds should reach the Steering Committee.' },
    { title: 'Earned Value Management (EVM)', text: 'Weekly status tracking should integrate standard EVM formulas. Schedule Variance (SV = EV - PV) and Cost Variance (CV = EV - AC) represent the mathematical health of the project.' }
  ]
};
