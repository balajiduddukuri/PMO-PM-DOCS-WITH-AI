import { PMITemplate } from '../templates';

export const planningTemplates: PMITemplate[] = [
  {
    id: 'project-management-plan',
    code: 'PMI-PMP-03',
    title: 'Project Management Plan (Master)',
    phase: 'Planning',
    description: 'The master integrated document defining how the BRAND NAME ODC project is executed, monitored, controlled, and closed. Integrates all 15 subsidiary plans.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Project Director': 'Marcus Vance, PMP',
      'PMO Quality Gate': 'Approved & Baselined',
      'Approved By': 'Steering Committee',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'pmp-integration-strategy',
        title: '1. Integrated Execution Strategy',
        guidance: 'Outline the execution strategy, integrating scope, schedule, and cost controls with the regulatory frameworks.',
        type: 'text',
        content: 'Integrated Strategy:\nThis Project Management Plan serves as the master guide for establishing the BRAND NAME Offshore Delivery Center in Chennai, India. The project executes over 5 distinct phases: Initiation, Planning, Construction & Hiring, Operational Readiness, and Service Transition.\n\nExecution Approach:\nA hybrid governance framework will be applied. The physical infrastructure setup, regulatory certifications (ISO 13485), and security audit milestones follow a predictive stage-gated schedule. Conversely, the transition of engineering workloads and software sprints uses a highly agile framework governed by 2-week transition sprints.'
      },
      {
        id: 'pmp-subsidiaries',
        title: '2. Subsidiary Management Plans Registry',
        guidance: 'Reference all subsidiary plans governed by this master project management framework.',
        type: 'table',
        tableData: {
          headers: ['Subsidiary Plan Name', 'Section Reference', 'Governing Body', 'Status'],
          rows: [
            ['Scope Management Plan', 'PMI-SB-04', 'PMO Lead & Lead Architect', 'BASELINED'],
            ['Schedule Management Plan', 'PMI-SCHB-05', 'Project Director', 'BASELINED'],
            ['Cost Management Plan', 'PMI-CB-06', 'VP Finance Board', 'BASELINED'],
            ['Quality Management Plan', 'PMI-QMP-11', 'Quality Assurance VP', 'BASELINED'],
            ['Resource Management Plan', 'PMI-RMP-07', 'HR & Operations Director', 'APPROVED'],
            ['Communications Plan', 'PMI-CMP-03', 'Communications Lead', 'APPROVED'],
            ['Risk Management Plan', 'PMI-RkMP-08', 'Risk & Compliance Lead', 'BASELINED']
          ]
        }
      }
    ]
  },
  {
    id: 'communication-management-plan',
    code: 'PMI-CMP-03',
    title: 'Communication Management Plan',
    phase: 'Planning',
    description: 'Defines the communication requirements, channels, frequencies, and escalation paths for all ODC stakeholders.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Prepared By': 'Marcus Vance, PMP',
      'Distribution': 'All Project Stakeholders',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'cmp-matrix',
        title: '1. Stakeholder Communication Matrix',
        guidance: 'Map key communication events, target audiences, delivery channels, and frequencies.',
        type: 'table',
        tableData: {
          headers: ['Communication Event', 'Target Audience', 'Method / Channel', 'Frequency', 'Owner / Facilitator'],
          rows: [
            ['Executive Steering Committee', 'CIO, VP Finance, Global QA Lead', 'Microsoft Teams Video & Deck', 'Monthly', 'Project Director'],
            ['Weekly Progress Sync', 'Core Transition Team, Chennai Site Lead', 'Jira Dashboard Review & Meeting', 'Weekly', 'Project Director'],
            ['Daily Stand-up Meeting', 'Chennai Engineering Wave 1 Staff', 'Slack/Teams Standup', 'Daily', 'Chennai Scrum Master'],
            ['Compliance & Audit Sync', 'Global Compliance VP, Site Lead', 'Audit Checklist Review', 'Bi-weekly', 'QA Manager']
          ]
        }
      },
      {
        id: 'cmp-escalation',
        title: '2. Issue Escalation Pathway',
        guidance: 'Outline the path and timelines for escalating project roadblocks based on severity.',
        type: 'text',
        content: '- Severity 1 (Critical baseline breach or regulatory failure): Immediate escalation to Project Director; if unresolved in 4 hours, escalates to Project Sponsor (Sarah Jenkins).\n- Severity 2 (Blocker affecting transition schedule <5 days): Escalates to Project Director within 24 hours.\n- Severity 3 (Operational or staffing issue): Solved at Site Director level within standard Scrum cycles.'
      }
    ]
  },
  {
    id: 'scope-baseline',
    code: 'PMI-SB-04',
    title: 'Scope Baseline (WBS)',
    phase: 'Planning',
    description: 'Establishes the approved Scope Statement and Work Breakdown Structure (WBS) with WBS Dictionary to manage ODC deliverables.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'PMO Quality Gate': 'Baselined',
      'WBS Nodes': '42 Work Packages',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'scope-statement',
        title: '1. Project Scope Statement',
        guidance: 'Define the boundary of the project by detailing In-Scope deliverables, Out-of-Scope exclusions, and formal Acceptance Criteria.',
        type: 'text',
        content: 'In-Scope Deliverables:\n- Build-out of physical office space in Chennai for 45 workstations.\n- Provisioning of HIPAA-compliant secure servers and dedicated VLAN infrastructure.\n- Recruitment, onboarding, and training of Wave 1 (15 FTEs) and Wave 2 (30 FTEs).\n- Complete knowledge transfer of 4 clinical software modules.\n\nOut-of-Scope Exclusions:\n- Physical shipping of legacy onshore server hardware (all resources to be virtualized or procured locally).\n- Direct software redesign or database refactoring (transition is restricted to standard lift-and-shift of existing environments).\n\nAcceptance Criteria:\n- ODC operations must successfully pass a mock ISO 13485 audit with 0 critical findings.\n- Transitioned clinical software modules must achieve a minimum of 95% automated test coverage post-KT.'
      },
      {
        id: 'wbs-dictionary',
        title: '2. Work Breakdown Structure (WBS) Dictionary',
        guidance: 'Deconstruct the project scope into manageable, numbered work packages with definitions and owners.',
        type: 'table',
        tableData: {
          headers: ['WBS Code', 'Work Package Name', 'Description / Core Deliverable', 'Assigned Owner', 'Approved Budget'],
          rows: [
            ['1.0', 'ODC Initiation & Setup', 'Business case sign-off and BOT partner contract execution.', 'Sarah Jenkins', '$50,000'],
            ['2.0', 'Physical Site & Sec Infrastructure', 'Office lease, local server room setup, VLAN firewalls.', 'Ravi Shankar', '$600,000'],
            ['3.0', 'Talent Acquisition', 'Recruitment, background checks, and onboarding of 45 FTEs.', 'Chennai HR Lead', '$250,000'],
            ['4.0', 'Knowledge Transfer', 'System shadow testing, documentation handoff, active clinical QA runs.', 'Thomas Wright', '$150,000'],
            ['5.0', 'Service Transition & Hypercare', 'Full operational handover and Q3 2027 GCC board transition.', 'Marcus Vance', '$100,000']
          ]
        }
      }
    ]
  },
  {
    id: 'schedule-baseline',
    code: 'PMI-SCHB-05',
    title: 'Schedule Baseline',
    phase: 'Planning',
    description: 'Details the approved master timeline, phase dependencies, critical path, and milestone schedule for the ODC setup.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Baseline Setup': 'Approved in PMO MS-Project',
      'Critical Path Nodes': '7 Primary Tasks',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'schedule-milestones',
        title: '1. Schedule Milestone Targets',
        guidance: 'Record the approved dates and baseline variance threshold parameters.',
        type: 'table',
        tableData: {
          headers: ['Milestone Deliverable', 'Baseline Planned Date', 'Late Finish Boundary', 'Variance Threshold (Days)', 'Owner'],
          rows: [
            ['M1: Site Lease Agreement Executed', '2026-09-01', '2026-09-15', '14 Days', 'Ravi Shankar'],
            ['M2: Secure LAN Firewall Active', '2026-10-15', '2026-10-25', '10 Days', 'Elena Rostova'],
            ['M3: First Wave Hires Complete (15 FTEs)', '2026-12-01', '2026-12-15', '14 Days', 'Chennai HR Lead'],
            ['M4: Regulatory Audit Sign-off', '2027-01-15', '2027-01-22', '7 Days', 'Laura Bennett'],
            ['M5: Full Go-Live Operational Status', '2027-03-01', '2027-03-15', '14 Days', 'Marcus Vance']
          ]
        }
      },
      {
        id: 'schedule-critical-path',
        title: '2. Critical Path Analysis',
        guidance: 'Outline the activities on the critical path that have zero slack. A delay here delays the entire project.',
        type: 'text',
        content: 'Critical Path Chain:\n1. Network Security Design Approval (Elena Rostova) -> Pre-requisite for local server room installation.\n2. ISP Fiber-optic Provisioning in Chennai SEZ -> Pre-requisite for firewall and VLAN configuration.\n3. ISO 13485 Mock Compliance Audit (Laura Bennett) -> Must occur prior to migrating any live patient databases.\n4. Final Wave 1 Knowledge Handoff Sign-off -> Controls the active Go-Live date.\n\nContingency Buffer: A 21-day schedule buffer is placed between M4 (Audit Sign-off) and M5 (Go-Live) to absorb potential local recruitment or compliance hurdles.'
      }
    ]
  },
  {
    id: 'cost-baseline',
    code: 'PMI-CB-06',
    title: 'Cost Baseline',
    phase: 'Planning',
    description: 'Establishes the approved time-phased budget (S-curve), cost breakdown structure (CBS), funding sources, and PMO contingency reserve levels.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Approved Capital': '$2,450,000 USD',
      'Management Reserve': '$150,000 (Sponsor Held)',
      'Contingency Reserve': '$200,000 (PM Held)',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'cost-breakdown',
        title: '1. Cost Breakdown Structure (CBS)',
        guidance: 'Deconstruct the approved budget across physical capital (CapEx) and operational (OpEx) pools.',
        type: 'table',
        tableData: {
          headers: ['Budget Item / Category', 'WBS Node', 'CapEx Allocation', 'OpEx Allocation', 'Total Baselined Budget'],
          rows: [
            ['Chennai Site Selection & Lease H1', 'WBS 2.1', '$250,000', '$150,000', '$400,000'],
            ['Secure Server HW & Firewall Grid', 'WBS 2.2', '$350,000', '$50,000', '$400,000'],
            ['Staff Recruitment & Onboarding', 'WBS 3.1', '$0', '$250,000', '$250,000'],
            ['Chennai Staff Salaries (Year 1)', 'WBS 3.2', '$0', '$900,000', '$900,000'],
            ['Knowledge Transfer Handovers', 'WBS 4.1', '$0', '$150,000', '$150,000'],
            ['PMO PM Contingency Reserve (8.1%)', 'WBS 5.5', '$50,000', '$150,000', '$200,000'],
            ['TOTAL COST BASELINE', '-', '$650,000', '$1,650,000', '$2,300,000']
          ]
        }
      },
      {
        id: 'cost-control-metrics',
        title: '2. Cost Performance Control Guidelines',
        guidance: 'Define the cost variance control thresholds and Earned Value Management (EVM) parameters.',
        type: 'text',
        content: 'Funding Schedule:\nCapital is released in three tranches: Tranche 1 ($1.0M) upon Charter Approval; Tranche 2 ($1.0M) upon Chennai Lease Execution; Tranche 3 ($450k) post-ISO 13485 Mock Audit Approval.\n\nEVM Control Limits:\n- Cost Performance Index (CPI) >= 1.0: Satisfactory.\n- CPI between 0.95 and 0.99: Under Monitoring; PM must formulate internal optimization actions.\n- CPI < 0.95: Critical; Triggers formal report and CCB review.'
      }
    ]
  },
  {
    id: 'resource-management-plan',
    code: 'PMI-RMP-07',
    title: 'Resource Management Plan',
    phase: 'Planning',
    description: 'Defines the resource strategy, organizational chart, staffing plan, roles & responsibilities, and release plan for the BRAND NAME ODC.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Total Planned FTEs': '45 Resources',
      'Key Recruitment Partner': 'Chennai TechRecruit Ltd',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'resource-roles-matrix',
        title: '1. ODC Roles & Responsibilities (RACI)',
        guidance: 'Assign project task responsibilities using a RACI Matrix (Responsible, Accountable, Consulted, Informed).',
        type: 'table',
        tableData: {
          headers: ['WBS Deliverable Node', 'Sponsor (Sarah J)', 'Project Dir (Marcus V)', 'Site Lead (Ravi S)', 'Chief Arch (Elena R)', 'Compliance VP'],
          rows: [
            ['Charter Approval', 'A', 'R', 'C', 'I', 'I'],
            ['Office Security Setup', 'I', 'A', 'R', 'C', 'C'],
            ['Staff Recruitment', 'I', 'C', 'A', 'I', 'I'],
            ['ISO 13485 Compliance Audit', 'C', 'A', 'R', 'C', 'R'],
            ['KT Delivery Sign-off', 'I', 'A', 'R', 'R', 'I']
          ]
        }
      },
      {
        id: 'resource-staffing',
        title: '2. Staffing Plan & Ramp-up Schedule',
        guidance: 'Outline the staffing strategy, training plan, and resource calendar for hiring and onboarding waves.',
        type: 'text',
        content: 'Staffing Strategy:\nWe utilize a local BOT partner to expedite recruitment. Background verifications are completed within 14 days of offer acceptance.\n\nRecruitment Waves:\n- Wave 1 (Month 3-5): 1 Chennai Operations Site Lead, 2 Team Leads, 3 Senior Developers, 4 QA Automation Engineers, 5 Clinical Data Analysts (Total 15 FTEs).\n- Wave 2 (Month 7-9): 15 Developers, 10 QA Analysts, 5 Support Operations Technicians (Total 30 FTEs).\n\nRelease Plan:\nManaged partner resources will be rolled off systematically as permanent BRAND NAME India employee contracts are executed during the BOT Transfer phase in Month 18.'
      }
    ]
  },
  {
    id: 'risk-management-plan',
    code: 'PMI-RkMP-08',
    title: 'Risk Management Plan',
    phase: 'Planning',
    description: 'Establishes the risk management methodology, risk categories (RBS), probability/impact scoring matrices, and PMO risk governance protocols.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Risk Board Cycle': 'Bi-weekly Meetings',
      'Baseline Score Limit': '12 (High Priority)',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'risk-scoring-matrix',
        title: '1. Risk Probability & Impact Scoring Framework',
        guidance: 'Define the PMO numerical standards for scoring risk items to ensure objective assessment.',
        type: 'table',
        tableData: {
          headers: ['Score Rank', 'Probability Rating', 'Schedule Impact Cost', 'Quality / Compliance Impact', 'Governance Escalation'],
          rows: [
            ['5 (V. High)', '>= 80% Likelihood', 'Delay >3 Weeks / Cost >$100k', 'ISO Non-compliance; FDA warning', 'Sponsor & Exec Board'],
            ['4 (High)', '60% - 79% Likelihood', 'Delay 2-3 Weeks / Cost $50k-$100k', 'Major gap in validation tests', 'Project Director Review'],
            ['3 (Medium)', '40% - 59% Likelihood', 'Delay 1-2 Weeks / Cost $20k-$50k', 'Minor HIPAA system exception', 'Risk Board Workshop'],
            ['2 (Low)', '20% - 39% Likelihood', 'Delay <1 Week / Cost $5k-$20k', 'No operational SLA disruption', 'Project Manager Log'],
            ['1 (V. Low)', '< 20% Likelihood', 'Negligible variance impact', 'Internal cosmetic validation issue', 'No Action Required']
          ]
        }
      },
      {
        id: 'risk-governance-protocol',
        title: '2. Risk RBS & Monitoring Protocol',
        guidance: 'Categorize risks into a Risk Breakdown Structure (RBS) and outline monitoring cycles.',
        type: 'text',
        content: 'Risk Breakdown Structure (RBS):\n- 1. Technical (Network bandwidth, latency, database migration failures, firewall configuration)\n- 2. Operational (High staff attrition, delay in office physical space handover)\n- 3. Regulatory (HIPAA compliance, ISO 13485 certification audit gaps, data localization laws)\n- 4. Financial (Exchange rate fluctuations, local salary inflation)\n\nMonitoring Cycle:\nThe Risk Board meets bi-weekly. Active risk owners must present mitigation updates for any risk item with an active score >= 12.'
      }
    ]
  },
  {
    id: 'quality-management-plan',
    code: 'PMI-QMP-11',
    title: 'Quality Management Plan',
    phase: 'Planning',
    description: 'Establishes the quality objectives, standards, QA processes, QC controls, and testing strategy required for medical device compliance (ISO 13485).',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Quality Standard': 'ISO 13485:2016 Medical Devices',
      'Primary QA Owner': 'Laura Bennett, Compliance VP',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'quality-metrics',
        title: '1. Core Quality Standards & Metrics',
        guidance: 'Define the measurable quality thresholds required for ODC work handovers.',
        type: 'table',
        tableData: {
          headers: ['Quality Area', 'Specific Quality Metric', 'Acceptable Target Threshold', 'Measurement Frequency', 'Control Mechanism'],
          rows: [
            ['Software Dev', 'Automated Test Coverage', '>= 95% Code Coverage', 'Every CI/CD Build Run', 'SonarQube Quality Gate'],
            ['Operations', 'ODC Network Latency', '< 150ms Round-trip ping', 'Hourly Telemetry Check', 'AWS CloudWatch Alerts'],
            ['Personnel', 'HIPAA Training Completion', '100% of Onboarded Staff', 'Within 7 Days of Hiring', 'HR Learning Management System'],
            ['Infrastructure', 'Office Physical Security Access', '0 Unauthorized Entrances', 'Weekly Audit Log Review', 'Biometric Card Access Logs']
          ]
        }
      },
      {
        id: 'quality-qa-qc',
        title: '2. Quality Assurance & Quality Control Procedures',
        guidance: 'Explain the difference between QA (process checks) and QC (product checks) for the ODC transition.',
        type: 'text',
        content: 'Quality Assurance (QA - Process Focused):\n- Bi-weekly process compliance audits conducted by Global Compliance Lead.\n- Standardizing software development sprint procedures using BRAND NAME\'s approved Agile Guide.\n- Peer-reviews mandated for 100% of system deployment configurations.\n\nQuality Control (QC - Product Focused):\n- Mandatory mock regulatory audit conducted 30 days prior to formal Go-Live.\n- User Acceptance Testing (UAT) executed with live patient shadow data by onshore QA analysts.'
      }
    ]
  },
  {
    id: 'procurement-management-plan',
    code: 'PMI-PMPR-12',
    title: 'Procurement Management Plan',
    phase: 'Planning',
    description: 'Defines the procurement strategy, vendor selection criteria, contract types, and vendor performance monitoring for the ODC project.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Strategic Partner': 'Chennai BOT Advisory Services',
      'Authorized Contracting Officer': 'Sarah Jenkins, CIO',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'procurement-vendor-criteria',
        title: '1. Vendor Evaluation & Selection Matrix',
        guidance: 'Formally evaluate prospective offshore partners based on score rankings.',
        type: 'table',
        tableData: {
          headers: ['Evaluation Parameter', 'Weight (%)', 'Target Level Required', 'Verification Method', 'Score Matrix Weighting'],
          rows: [
            ['ISO 13485 / Regulatory', '35%', 'Certified in Medical Device Software', 'Verification of current certificates', 'High Weight'],
            ['Financial Stability & Track Record', '25%', 'Active GCC operations for >5 Years', 'Dun & Bradstreet Report / Audits', 'Medium Weight'],
            ['Technical Talent Pool Access', '20%', 'Proven access to 500+ developers', 'Technical talent pipeline test', 'Medium Weight'],
            ['Price & Fee Structure', '20%', 'Competitive rate cards (<$35/hour)', 'Cost breakdown verification', 'Low Weight']
          ]
        }
      },
      {
        id: 'procurement-strategy',
        title: '2. Contract Structure & Vendor Governance',
        guidance: 'Specify contract types, SLAs, and governance structures for external ODC vendors.',
        type: 'text',
        content: 'Contract Type:\nWe will execute a Managed Service Contract with a Time & Materials (T&M) payment structure for Phase 1 (Recruitment & Build), shifting to a Fixed-Price Incentivized (FPI) structure upon transition of Phase 2 (Operational Deliverables).\n\nVendor Performance Reviews:\nVendor SLAs will be evaluated monthly. Deficiencies in resource retention (<90%) or recruitment schedule delays (>10 days) will trigger contractual penalty fee clauses (-5% managed service rate reduction).'
      }
    ]
  },
  {
    id: 'change-management-plan',
    code: 'PMI-ChMP-13',
    title: 'Change Management Plan',
    phase: 'Planning',
    description: 'Establishes the formal change control workflow, CCB membership, and approval thresholds for modifying any baselines.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Governing CCB Body': 'BRAND NAME PMO Change Control Board',
      'Average Decision SLA': '5 Business Days',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'change-approval-matrix',
        title: '1. Change Authority & Approval Thresholds',
        guidance: 'Define the formal boundaries for change approval to prevent unauthorized scope creep.',
        type: 'table',
        tableData: {
          headers: ['Change Impact Level', 'Budget Threshold Impact', 'Schedule Threshold', 'Required Approver Node', 'CCB Decision Path'],
          rows: [
            ['Critical / Strategic', 'Impact >$100,000 USD', 'Schedule delay >2 Weeks', 'Project Sponsor (CIO)', 'CCB Review -> Sponsor Approval'],
            ['Major', 'Impact $25,000 - $100,000', 'Schedule delay 1-2 Weeks', 'CCB Board Consensus', 'PMO Presentation -> CCB Vote'],
            ['Minor / Operational', 'Impact <$25,000 USD', 'Schedule delay <1 Week', 'Project Director', 'Direct PM Authorization Log']
          ]
        }
      },
      {
        id: 'change-control-workflow',
        title: '2. Change Request Lifecycle Workflow',
        guidance: 'Detail the operational stages for a change request from submission to implementation.',
        type: 'text',
        content: 'Change Request (CR) Process:\n1. Identification & Submission: Stakeholder submits formal CR (PMI-07) detailing change explanation and rationale.\n2. Technical & Cost Assessment: Project Director and Lead Architect evaluate impact on scope, schedule, budget, and compliance within 3 business days.\n3. Board Decision: CR is presented to CCB during weekly meeting. Decision is logged as Approved, Rejected, or Deferred.\n4. Implementation: If approved, PM updates Scope/Schedule/Cost baselines and re-issues packages.'
      }
    ]
  },
  {
    id: 'configuration-management-plan',
    code: 'PMI-CfMP-14',
    title: 'Configuration Management Plan',
    phase: 'Planning',
    description: 'Defines the configuration items, version control repositories, and configuration audit workflows for the ODC secure systems.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Primary Repository': 'BRAND NAME Secure Enterprise GitHub',
      'Audit Frequency': 'Prior to major software releases',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'configuration-items',
        title: '1. Controlled Configuration Items (CIs)',
        guidance: 'Identify critical configuration items under strict version control.',
        type: 'table',
        tableData: {
          headers: ['CI Category', 'Configuration Item Name', 'Storage Repository Location', 'Authorized Change Owner'],
          rows: [
            ['Infrastructure', 'AWS CloudFormation Scripts', 'GitHub: /infra-as-code', 'Elena Rostova'],
            ['Security', 'Firewall VLAN IP Tables', 'AWS System Manager Config', 'Security Ops Lead'],
            ['Documentation', 'Master Project Management Plan', 'PMO SharePoint /governance', 'Marcus Vance'],
            ['Compliance', 'ISO 13485 Quality Records', 'CompliSpace /compliance', 'Laura Bennett']
          ]
        }
      },
      {
        id: 'configuration-audits',
        title: '2. Baseline Audit Workflows',
        guidance: 'Describe the processes for physical and functional configuration audits (PCA/FCA).',
        type: 'text',
        content: 'Functional Configuration Audit (FCA):\nEnsures that the configuration items perform matching their approved specifications. Verification is completed during sprint UAT tests prior to phase gates.\n\nPhysical Configuration Audit (PCA):\nEnsures that the physical deployment matches the master documentation. Site Director Ravi Shankar must physically inspect local server racks and network switches in Chennai to confirm zero unlogged hardware exists.'
      }
    ]
  },
  {
    id: 'issue-management-plan',
    code: 'PMI-IMP-15',
    title: 'Issue Management Plan',
    phase: 'Planning',
    description: 'Establishes the process for identifying, logging, prioritizing, and resolving active project blockers.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Tool Used': 'Jira Service Management',
      'Audit Cycle': 'Weekly Operational Review',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'issue-priorities',
        title: '1. Issue Prioritization Matrix',
        guidance: 'Classify issues based on current operational blocker severity and impact.',
        type: 'table',
        tableData: {
          headers: ['Issue Priority', 'Blocker Severity Definition', 'Maximum SLA to Resolve', 'Assigned Escalation Lead', 'Status'],
          rows: [
            ['P-1 (Critical)', 'Total operational stop; active security breach.', '4 Hours', 'Project Director & CIO', 'ACTIVE TRACKING'],
            ['P-2 (High)', 'Key path task blocked with no workaround.', '24 Hours', 'Chennai Site Lead', 'ACTIVE TRACKING'],
            ['P-3 (Medium)', 'Operational work hindered; workaround available.', '5 Business Days', 'Assigned Scrum Master', 'ACTIVE TRACKING'],
            ['P-4 (Low)', 'Cosmetic or process annoyance; no delay impact.', '10 Business Days', 'Assigned Developer', 'ACTIVE TRACKING']
          ]
        }
      }
    ]
  },
  {
    id: 'governance-management-plan',
    code: 'PMI-GMP-19',
    title: 'Governance Management Plan',
    phase: 'Planning',
    description: 'Defines the PMO governance framework, steering committee membership, stage gate reviews, and reporting rhythms.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Governance Code': 'PMBOK-7-GOV',
      'Board Chair': 'Sarah Jenkins, CIO',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'governance-structure',
        title: '1. PMO Governance Framework',
        guidance: 'Detail the membership and objectives of the project steering committee.',
        type: 'table',
        tableData: {
          headers: ['Governance Body', 'Key Board Members', 'Meeting Frequency', 'Core Strategic Focus Area'],
          rows: [
            ['Executive Steering Committee', 'CIO, VP Finance, Global QA VP', 'Monthly', 'Funding releases, strategic direction, major baseline changes.'],
            ['PMO Operational Board', 'Project Director, Chennai Site Lead', 'Weekly', 'Milestone tracking, issue resolution, risk audits.'],
            ['Technical Architecture Board', 'Chief Architect, Security Lead', 'Bi-weekly', 'VLAN configurations, tool permissions, software audits.'],
            ['Local Chennai Operations Sync', 'Chennai Site Lead, HR Lead', 'Daily', 'Staffing ramp-up, local facility operations, training.']
          ]
        }
      },
      {
        id: 'governance-stage-gates',
        title: '2. Stage-Gate Phase Review Process',
        guidance: 'Establish the criteria for authorizing transition from one project phase to the next.',
        type: 'text',
        content: 'Phase Gate Reviews:\nTransition between project phases requires formal "Go/No-Go" consensus from the Steering Committee. The following gate conditions apply:\n- Gate 1 (Initiating to Planning): Complete signed Charter, approved Business Case, and released seed funding.\n- Gate 2 (Planning to Execution): All baselines signed off and BOT partner contract finalized.\n- Gate 3 (Execution to Readiness): Chennai physical setup complete, local network isolated, and Wave 1 hires onboarded.\n- Gate 4 (Readiness to Closing): 100% of Wave 1 trained, HIPAA/GDPR mock audits successfully passed.'
      }
    ]
  },
  {
    id: 'benefits-management-plan',
    code: 'PMI-BMP-20',
    title: 'Benefits Management Plan',
    phase: 'Planning',
    description: 'Outlines expected operational and financial benefits of the BRAND NAME ODC, assigning owners and defining tracking metrics.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Target Cumulative Savings': '$2.03M (3 Years)',
      'Benefits Sponsor': 'David Vance, VP Finance',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'benefits-tracking-matrix',
        title: '1. Benefits Realization Matrix',
        guidance: 'Define the target benefits, baseline levels, target achievements, and tracking owners.',
        type: 'table',
        tableData: {
          headers: ['Target Benefit Description', 'Current Baseline', 'Target Level Post-ODC', 'Realization Timeline', 'Metrics Tracking Owner'],
          rows: [
            ['Operational Cost Reductions', '$140/hr average blended', '$38/hr average blended', 'Month 12 post-Go-Live', 'VP Finance'],
            ['Software Engineering Speed', '120 days recruitment', '45 days recruitment', 'Month 6 post-Go-Live', 'Chennai HR Lead'],
            ['System Support Coverage', '10 hours / business days', '24/7 continuous coverage', 'Month 3 post-Go-Live', 'Chennai Site Lead'],
            ['Knowledge Retention', 'Annual attrition ~28%', 'Target attrition <12%', 'Month 18 (BOT Transfer)', 'Chennai HR Lead']
          ]
        }
      }
    ]
  },
  {
    id: 'transition-management-plan',
    code: 'PMI-TMP-21',
    title: 'Transition Management Plan',
    phase: 'Planning',
    description: 'Defines the operational transition phases, workload transfer, hypercare support, and final GCC transfer criteria.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Transition Period': '90 Days (Phase-phased)',
      'Hypercare Support Duration': '30 Days Post Go-Live',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'transition-phases-grid',
        title: '1. Workload Transition Phase Schedule',
        guidance: 'Trace the progression from onshore execution to independent offshore operations.',
        type: 'table',
        tableData: {
          headers: ['Transition Phase', 'Workload State', 'Operational Responsibility', 'Primary Transition Target', 'Sign-off Exit Gate'],
          rows: [
            ['Phase A: Onboarding', 'Observation & Shadowing', '100% Onshore Executed', 'Familiarization with code base & HIPAA.', 'Successful completion of HIPAA exam.'],
            ['Phase B: Co-sprinting', 'Joint Execution', '50% Onshore / 50% Offshore', 'Offshore handles minor bugs & QA automation.', '10 continuous sprints with 0 regressions.'],
            ['Phase C: Handover', 'Independent Offshore', '10% Onshore / 90% Offshore', 'Offshore leads daily stand-ups and deployments.', '95% automated test pass rate over 30 days.'],
            ['Phase D: Hypercare', 'Full Ownership', '100% Offshore Executed', 'Onshore supports as escalation tier; 30-day monitor.', 'Formal Service Acceptance Certificate (SAC).']
          ]
        }
      }
    ]
  }
];
