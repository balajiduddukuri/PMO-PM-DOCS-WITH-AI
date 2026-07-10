import { PMITemplate } from '../templates';

export const initiatingTemplates: PMITemplate[] = [
  {
    id: 'business-case',
    code: 'PMI-BC-01',
    title: 'Business Case',
    phase: 'Initiating',
    description: 'Detailed analysis of business need, strategic alignment, feasibility, and financial justification (ROI, NPV) for the BRAND NAME Offshore Delivery Center (ODC/GCC) implementation.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Sponsor': 'Sarah Jenkins, Chief Information Officer',
      'Prepared By': 'PMO Advisory Team',
      'Cost Estimate': '$2,450,000 USD',
      'Target Payback': '1.8 Years',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'bc-exec-summary',
        title: '1. Executive Summary & Strategic Alignment',
        guidance: 'Outline the core business need, strategic fit, proposed ODC solution, and key ROI metrics.',
        type: 'text',
        content: 'Executive Summary:\nBRAND NAME requires a highly scalable, secure, and compliant Offshore Delivery Center (ODC) to support its global medical technology software engineering and clinical operations. Establishing a dedicated GCC (Global Capability Center) in Chennai, India, will solve the acute engineering talent shortage, reduce average operational cost per FTE by 42%, and establish a 24/7 support baseline.\n\nStrategic Alignment:\nThis initiative directly supports BRAND NAME\'s corporate Strategic Pillar #2: "Operational Excellence & Capital Efficiency" and Pillar #4: "Accelerating Digital Health Innovation." By shifting non-core infrastructure support and repetitive testing to the ODC, the onshore core team can focus on premium product R&D.'
      },
      {
        id: 'bc-current-proposed',
        title: '2. Current State vs. Proposed Solution',
        guidance: 'Contrast current constraints with the proposed future offshore delivery center architecture.',
        type: 'text',
        content: 'Current State:\n- Average hiring cycle for Senior Software Developers onshore is 120 days.\n- Blend of onshore contractors results in high blended rates (~$140/hour) and low knowledge retention.\n- No clinical data analysis coverage between 6 PM EST and 8 AM EST, delaying next-day trials processing.\n\nProposed ODC Solution:\n- Establish a secure, brand-dedicated facility in Chennai (SEZ Zone) starting with 45 engineers.\n- Transition to a managed-service "Build-Operate-Transfer" (BOT) model under a certified partner for Phase 1, moving to full GCC ownership in Q3 2027.\n- Standardize security controls matching HIPAA, GDPR, and ISO 13485 (Medical Devices Quality).'
      },
      {
        id: 'bc-financials',
        title: '3. Cost-Benefit & Financial Analysis',
        guidance: 'Detail the financial projections, capital expenditure (CapEx), operating expenses (OpEx), Net Present Value (NPV), and internal rate of return (IRR).',
        type: 'table',
        tableData: {
          headers: ['Financial Dimension', 'Year 1 Proj', 'Year 2 Proj', 'Year 3 Proj', 'Cumulative (3 Yr)', 'Sleek Metric Detail'],
          rows: [
            ['CapEx (Office Setup, HW)', '$650,000', '$120,000', '$80,000', '$850,000', 'Initial seat licenses, laptops, secure firewall grids.'],
            ['OpEx (Staffing, Utilities)', '$1,100,000', '$1,450,000', '$1,600,000', '$4,150,000', 'Managed partner fees, salaries, facilities operations.'],
            ['Gross Onshore Cost Saved', '$980,000', '$2,650,000', '$3,400,000', '$7,030,000', 'Calculated by replacing onshore contractors with ODC FTEs.'],
            ['NET SAVINGS (BENEFIT)', '($770,000)', '$1,080,000', '$1,720,000', '$2,030,000', 'Initial deficit fully recovered by Month 20.'],
            ['NPV @ 8% Discount Rate', '-', '-', '-', '$1,524,000', 'Highly favorable long-term strategic yield.'],
            ['Internal Rate of Return (IRR)', '-', '-', '-', '32.4%', 'Exceeds standard 12% hurdle rate threshold.']
          ]
        }
      },
      {
        id: 'bc-options',
        title: '4. Options Analysis Summary',
        guidance: 'Outline alternative approaches evaluated before recommending the BOT ODC approach.',
        type: 'table',
        tableData: {
          headers: ['Option Evaluated', 'Feasibility Score', 'Cost Profile', 'Strategic Alignment', 'Risk Rating', 'Recommendation Status'],
          rows: [
            ['Option A: Status Quo (Onshore Contractors)', 'Low', 'Extremely High', 'Low', 'High', 'REJECTED - unsustainable talent constraints.'],
            ['Option B: Pure Vendor Outsourcing (Staff Aug)', 'Medium', 'Medium', 'Medium', 'High', 'REJECTED - high IP risk, poor long-term retention.'],
            ['Option C: Managed BOT ODC in Chennai', 'High', 'Highly Favorable', 'High', 'Medium-Low', 'RECOMMENDED - combines fast setup with IP security.']
          ]
        }
      }
    ]
  },
  {
    id: 'project-charter',
    code: 'PMI-PC-01',
    title: 'Project Charter',
    phase: 'Initiating',
    description: 'Formally authorizes the BRAND NAME ODC project, provides the PM with authority, and outlines high-level milestones, objectives, and capital limits.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Sponsor': 'Sarah Jenkins, CIO',
      'Lead Project Manager': 'Marcus Vance, PMP',
      'PM Authority Level': 'Full Budget & Resourcing Sign-off',
      'Baselined Budget': '$2,450,000',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'charter-objectives',
        title: '1. Project Objectives & Success Criteria',
        guidance: 'Define measurable target metrics for cost, schedule, quality, and operational capabilities.',
        type: 'text',
        content: '- Schedule Objective: Complete ODC physical office setup, high-speed network connections, and hiring of the first wave (15 FTEs) by Dec 15, 2026.\n- Budget Objective: Initiate BOT setup under the $2.45M approved CapEx/OpEx ceiling with <5% budget variance.\n- Quality/Regulatory Objective: Establish a dedicated VLAN and local secure environment that passes a formal ISO 13485 audit with zero critical non-conformances.\n- Success Criteria: Joint sign-off of readiness checklists by the CIO, Global Compliance Lead, and Chennai Operations Director.'
      },
      {
        id: 'charter-milestones',
        title: '2. High-Level Milestone Schedule',
        guidance: 'Key stage gates and physical checkpoints of the ODC transition.',
        type: 'table',
        tableData: {
          headers: ['Milestone Deliverable / Gate', 'Target Date', 'Key Deliverables & Acceptance Criteria'],
          rows: [
            ['M1: Charter & Business Case Approved', '2026-07-15', 'Formal funding released; Partner BOT contract executed.'],
            ['M2: Site Selection & Security Layout', '2026-10-01', 'Chennai office space leased; Local firewalls and access controls operational.'],
            ['M3: First Wave Recruitment Complete', '2026-12-01', '15 senior developers and 5 clinical QA lead hires onboarded.'],
            ['M4: Operational Readiness Sign-off', '2027-01-15', 'Network latency validated (<150ms), secure ISO compliance confirmed.'],
            ['M5: Go-Live & Hypercare Exit', '2027-03-01', 'First 3 medical software modules successfully transferred and supported.']
          ]
        }
      },
      {
        id: 'charter-governance',
        title: '3. Core Project Authority Matrix',
        guidance: 'Define the direct decision authorities for project controls.',
        type: 'table',
        tableData: {
          headers: ['Role Name', 'Authorized Personnel', 'Decision/Spending Boundaries', 'Escalation Node'],
          rows: [
            ['Project Sponsor', 'Sarah Jenkins, CIO', 'Changes >$100k, overall strategy changes', 'Executive Committee'],
            ['Project Manager', 'Marcus Vance, PMP', 'Changes <$25k, team allocations, sprint goals', 'Project Sponsor'],
            ['Chennai Site Director', 'Ravi Shankar, Director', 'Local operational spending <$10k, local hiring', 'Project Manager'],
            ['Lead Architect', 'Elena Rostova', 'Software architecture, tool selections, tech frameworks', 'Project Manager']
          ]
        }
      }
    ]
  },
  {
    id: 'stakeholder-register',
    code: 'PMI-SR-02',
    title: 'Stakeholder Register',
    phase: 'Initiating',
    description: 'Registry documenting stakeholder interest, power/influence classification, requirements, and communication engagement strategies.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Lead Analyst': 'Marcus Vance, PMP',
      'Reviewed Date': '2026-07-08',
      'Total Stakeholders': '18 Identified',
      'Version': '1.2'
    },
    sections: [
      {
        id: 'stakeholder-register-grid',
        title: '1. Complete Stakeholder Register',
        guidance: 'Log critical internal and external stakeholders, analyzing their Power and Interest rankings.',
        type: 'table',
        tableData: {
          headers: ['Stakeholder Name', 'Corporate Role / Dept', 'Project Position', 'Power', 'Interest', 'Core Expectation', 'Engagement Strategy'],
          rows: [
            ['Sarah Jenkins', 'CIO', 'Sponsor', 'High', 'High', 'Cost savings achieved on schedule, high compliance.', 'Manage Closely. Weekly dashboards, direct escalation routing.'],
            ['Ravi Shankar', 'Chennai Operations', 'Site Lead', 'High', 'High', 'Local regulatory compliance, fast resource ramp-up.', 'Manage Closely. Daily syncs, direct alignment on local issues.'],
            ['Elena Rostova', 'Chief Architect', 'Technical Approver', 'High', 'Medium', 'Zero degradation in network performance & security controls.', 'Keep Satisfied. Bi-weekly architecture reviews & firewall audits.'],
            ['Thomas Wright', 'Product Ops Lead', 'Onshore QA Lead', 'Medium', 'High', 'Minimal disruption during transition of clinical trials.', 'Keep Informed. Direct involvement in Knowledge Transfer planning.'],
            ['Laura Bennett', 'Global Compliance VP', 'Regulatory Audit', 'High', 'High', '100% adherence to ISO 13485 and HIPAA boundaries.', 'Manage Closely. Invitation to all stage-gate milestone reviews.']
          ]
        }
      }
    ]
  },
  {
    id: 'assumptions-log',
    code: 'PMI-AL-17',
    title: 'Assumptions Log',
    phase: 'Initiating',
    description: 'Active governance log tracking and verifying assumptions made during ODC business case formulation to mitigate downstream baseline variance.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Prepared By': 'Marcus Vance, PMP',
      'Audit Frequency': 'Monthly PMO Board Review',
      'Active Assumptions': '9 Logged',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'assumptions-grid',
        title: '1. Core Assumption Register',
        guidance: 'Record all assumptions, their categorization, strategic impact, validation owners, and status.',
        type: 'table',
        tableData: {
          headers: ['Asmp ID', 'Assumption Description', 'Category', 'Impact (H/M/L)', 'Validation Owner', 'Validation Evidence Required', 'Current Status'],
          rows: [
            ['A-01', 'Managed BOT partner has active physical workspace in Chennai Special Economic Zone (SEZ).', 'Facilities', 'High', 'Ravi Shankar', 'Signed partner workspace lease agreement', 'VALIDATED'],
            ['A-02', 'BRAND NAME clinical database licenses can be legally transferred and accessed in Chennai without additional fees.', 'Licensing', 'High', 'Sarah Jenkins', 'Written confirmation from software vendor account exec', 'OPEN'],
            ['A-03', 'Chennai high-speed dedicated lines can sustain <150ms round-trip latency to Dallas US-East-1 AWS.', 'Technical', 'Medium', 'Elena Rostova', 'Network ping telemetry pilot testing reports', 'OPEN'],
            ['A-04', 'Average local recruitment time for Senior Software Engineers in Chennai does not exceed 45 days.', 'Resource', 'High', 'Ravi Shankar', 'Local staffing agency SLA contract terms', 'VALIDATED']
          ]
        }
      },
      {
        id: 'assumptions-policy',
        title: '2. Assumptions Governance Policy',
        guidance: 'Define the lifecycle of assumptions and the formal process for converting unvalidated assumptions into active project risks.',
        type: 'text',
        content: 'All logged assumptions must be formally reviewed during monthly PMO governance sessions. Any assumption remaining "OPEN" past its targeted Validation Date is automatically evaluated using the Risk Management Methodology. If the unvalidated assumption represents a significant negative baseline deviation, it must be transcribed into the Risk Register and assigned an active response strategy.'
      }
    ]
  },
  {
    id: 'constraints-log',
    code: 'PMI-CL-18',
    title: 'Constraints Log',
    phase: 'Initiating',
    description: 'Documents physical, regulatory, schedule, and budgetary limitations restricting BRAND NAME ODC project execution options.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Lead Auditor': 'Marcus Vance, PMP',
      'Classification': 'Corporate Restricted',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'constraints-grid',
        title: '1. Core Constraints Register',
        guidance: 'Identify real constraints, their origin/authority, severity rating, and passive mitigation strategy.',
        type: 'table',
        tableData: {
          headers: ['Cons ID', 'Constraint Description', 'Category', 'Origin/Authority', 'Severity', 'Mitigation Strategy', 'Monitoring Status'],
          rows: [
            ['C-01', 'Total capital expenditure (CapEx) cannot exceed $1,250,000 for Year 1.', 'Budget', 'VP Finance Board', 'Critical', 'Phased procurement of hardware; utilize managed leasing options.', 'UNDER MONITORING'],
            ['C-02', 'ODC local networks must fully isolate clinical trial databases to meet HIPAA standards.', 'Regulatory', 'Global Compliance', 'Critical', 'Design physically isolated VLANs and enforce multi-factor hardware keys.', 'APPROVED DESIGN'],
            ['C-03', 'No technical transitions or active data migrations can execute between Nov 15 and Jan 2.', 'Schedule', 'Operations Board', 'High', 'Schedule all critical trial data replication sprints before Nov 10.', 'COMPLIANT'],
            ['C-04', 'Offshore hiring is restricted to candidates with certified background checks.', 'Security', 'HR Governance', 'High', 'Contract third-party security firm in Chennai for expedited checks.', 'COMPLIANT']
          ]
        }
      }
    ]
  }
];
