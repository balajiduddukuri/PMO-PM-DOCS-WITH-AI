import { PMITemplate } from '../templates';

export const monitoringTemplates: PMITemplate[] = [
  {
    id: 'risk-register',
    code: 'PMI-RR-09',
    title: 'Risk Register',
    phase: 'Monitoring & Controlling',
    description: 'Documents identified risks, probability and impact scores, active owners, and agreed response strategies to manage baseline deviations.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Total Active Risks': '12 Tracked',
      'High Priority Risks': '3 Active',
      'Last Risk Audit': '2026-07-08',
      'Version': '1.3'
    },
    sections: [
      {
        id: 'active-risks-register',
        title: '1. Master Risk Register Grid',
        guidance: 'Record risks, assess pre-mitigation scores (P * I), assign owners, define response strategies (Avoid, Mitigate, Transfer, Accept), and track status.',
        type: 'table',
        tableData: {
          headers: ['Risk ID', 'Risk Event Description', 'Prob (1-5)', 'Imp (1-5)', 'Score', 'Assigned Owner', 'Mitigation / Response Strategy', 'Current Status'],
          rows: [
            ['R-01', 'High software engineering attrition rate in Chennai SEZ during BOT setup phase.', '4', '4', '16', 'Ravi Shankar', 'Mitigate: Offer standard 15% retention bonuses; establish local university partner talent pipelines.', 'ACTIVE MONITORING'],
            ['R-02', 'ISP fiber connection installation delayed due to local Chennai public works permits.', '3', '5', '15', 'Ravi Shankar', 'Avoid: Pre-contract secondary backup VSAT satellite and microwave antennas on office rooftop.', 'MITIGATION DEPLOYED'],
            ['R-03', 'Local compliance audits fail to achieve certified ISO 13485 standards on Phase 1 gate.', '2', '5', '10', 'Laura Bennett', 'Mitigate: Retain certified third-party medical software auditor to execute bi-weekly dry runs.', 'OPEN - REVIEWS ACTIVE'],
            ['R-04', 'Fluctuations in USD to INR currency exchange rates increase monthly operational OpEx.', '3', '3', '9', 'David Vance', 'Transfer: Execute standard forward hedging contracts for Year 1 operational cash pools.', 'MONITORED']
          ]
        }
      }
    ]
  },
  {
    id: 'risk-response-plan',
    code: 'PMI-RRP-10',
    title: 'Risk Response Plan',
    phase: 'Monitoring & Controlling',
    description: 'Detailed execution plan for high-scoring risk items, specifying mitigation triggers, action owners, contingency budgets, and escalation pathways.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Escalation Threshold': 'Score >= 12',
      'Risk Budget Pool': '$200,000 Approved',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'high-risks-response',
        title: '1. Active High Risk Response & Trigger Runbook',
        guidance: 'Specify tactical contingency steps and triggers for high priority risks (Score >= 12).',
        type: 'table',
        tableData: {
          headers: ['Risk ID', 'Mitigation Owner', 'Mitigation Trigger Event', 'Action Plan Execution Details', 'Contingency Budget Drawn', 'Escalation Node'],
          rows: [
            ['R-01', 'Ravi Shankar', 'Monthly local staff attrition exceeds 15% in any quarter.', 'Activate Chennai HR retention pool; trigger contract staffing partner to provide backup resumes within 72 hours.', '$50,000 Pool', 'Project Director'],
            ['R-02', 'Elena Rostova', 'ISP fiber install misses Scheduled Baseline by >10 days.', 'Deploy microwave links from adjacent corporate tower; initiate dual satellite routing parameters.', '$35,000 Pool', 'Project Sponsor (CIO)'],
            ['R-03', 'Laura Bennett', 'Mock compliance audit score drops below 90% compliance.', 'Suspend active clinical database replication sprints; deploy onshore QA leads for 1-on-1 code reviews and audits.', '$20,000 Pool', 'Sponsor & Exec Board']
          ]
        }
      }
    ]
  },
  {
    id: 'decision-log',
    code: 'PMI-DL-16',
    title: 'Decision Log',
    phase: 'Monitoring & Controlling',
    description: 'Registers formal governance decisions, detailing options analysis, voting outcomes, authorities, and stakeholder impacts.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Board Chairperson': 'Sarah Jenkins, CIO',
      'Approved Decisions': '14 Logged',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'decision-grid',
        title: '1. Master Decision Register',
        guidance: 'Log crucial project decisions, their categories, decision makers, and the justification analysis.',
        type: 'table',
        tableData: {
          headers: ['Dec ID', 'Decision Description & Impact', 'Decision Maker', 'Date Approved', 'Options Evaluated & Rationale', 'Tracking Status'],
          rows: [
            ['D-01', 'Selection of Chennai SEZ as the primary ODC geographical location.', 'Steering Committee', '2026-07-28', 'Chennai vs Hyderabad vs Bangalore. Chennai was chosen due to strong local medical tech university pools & SEZ tax breaks.', 'COMMUNICATED'],
            ['D-02', 'Approved Time & Materials contract structure for BOT Phase 1 recruitment.', 'Sarah Jenkins (CIO)', '2026-08-04', 'Fixed Price vs T&M. T&M chosen to prioritize speed and flexibility in hiring elite developers.', 'IMPLEMENTED'],
            ['D-03', 'Rooftop microwave backup link setup to mitigate fiber delays.', 'Marcus Vance (PM)', '2026-09-12', 'Microwave vs VSAT. Microwave chosen due to lower packet latency (<100ms) for Dallas database sync.', 'IMPLEMENTED']
          ]
        }
      }
    ]
  },
  {
    id: 'change-log',
    code: 'PMI-SUP-CL',
    title: 'Change Log',
    phase: 'Monitoring & Controlling',
    description: 'Official PMO reference logging and tracking all submitted Change Requests, baseline impacts, and approval matrices.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Active CRs': '4 Logged',
      'Total Budget Impact': '+$85,000 Approved',
      'Version': '1.4'
    },
    sections: [
      {
        id: 'change-requests-grid',
        title: '1. Project Change Register',
        guidance: 'Log change requests, details of requested updates, baseline cost/schedule impact, approvers, and implementation status.',
        type: 'table',
        tableData: {
          headers: ['CR ID', 'Change Description', 'Baseline Cost Impact', 'Baseline Schedule Impact', 'Formal Approver', 'CCB Decision', 'Implementation Status'],
          rows: [
            ['CR-01', 'Addition of 5 senior clinical test automation FTEs to Wave 1.', '+$50,000 USD', '+0 Days (Parallel Hiring)', 'Sarah Jenkins', 'APPROVED', 'COMPLETED - IN SPRINT'],
            ['CR-02', 'Deploy high-speed direct cloud connects between Chennai and Dallas.', '+$35,000 USD', '+5 Days (Config change)', 'Sarah Jenkins', 'APPROVED', 'CONFIGURING NETWORK'],
            ['CR-03', 'Extend office lease to secure a secondary adjacent floor.', '+$120,000 USD', '+30 Days (Lease sync)', 'CCB Committee', 'DEFERRED', 'PENDING MARKET AUDIT'],
            ['CR-04', 'Transition from local physical storage to serverless backup systems.', '+$0 USD (OpEx neutral)', '-4 Days (Reduced setup)', 'Marcus Vance', 'APPROVED', 'DEPLOYED']
          ]
        }
      }
    ]
  },
  {
    id: 'issue-log',
    code: 'PMI-SUP-IL',
    title: 'Issue Log',
    phase: 'Monitoring & Controlling',
    description: 'Active spreadsheet tracking active project blockers, assigning owners, and logging resolution details.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Total Blockers': '3 Active',
      'Resolved Issues': '18 Archived',
      'Version': '1.1'
    },
    sections: [
      {
        id: 'issues-register-grid',
        title: '1. Active Project Issue Register',
        guidance: 'Record blockers, their description, priority rank, active owners, and agreed resolution plan.',
        type: 'table',
        tableData: {
          headers: ['Issue ID', 'Issue Description / Blocker', 'Priority', 'Assigned Owner', 'Target Date', 'Active Resolution Action Plan', 'Status'],
          rows: [
            ['I-01', 'Chennai biometric card vendor delivered faulty scanners, blocking secure area audits.', 'High', 'Ravi Shankar', '2026-10-12', 'Expedited replacement scanners ordered from alternative local vendor with 48h delivery.', 'ACTIVE BLOCKER'],
            ['I-02', 'Dallas testing teams did not provide sandbox API keys for wave 1 test runs.', 'Medium', 'Thomas Wright', '2026-10-25', 'Creating a temporary Mock API server in Chennai to support local developers during pipeline sync.', 'WORKAROUND ACTIVE'],
            ['I-03', 'Database migration test scripts threw collation errors during clinical trials sync.', 'High', 'Elena Rostova', '2026-11-15', 'Adjusting DB collation scripts to match UTF-8 enterprise standards in staging AWS clusters.', 'RESOLVING']
          ]
        }
      }
    ]
  },
  {
    id: 'raid-log',
    code: 'PMI-SUP-RAID',
    title: 'RAID Log',
    phase: 'Monitoring & Controlling',
    description: 'An integrated tracking document that consolidates Risks, Assumptions, Issues, Decisions, and Actions in a single, lightweight registry.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Consolidated Records': '32 Entries',
      'Status': 'Under Active Weekly Sync',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'raid-summary-grid',
        title: '1. Consolidated RAID Log',
        guidance: 'Log and track items across RAID categories to maintain a unified portfolio view.',
        type: 'table',
        tableData: {
          headers: ['RAID ID', 'Category', 'Description / Statement', 'Current Impact', 'Owner', 'Due Date / Update', 'Current Status'],
          rows: [
            ['R-01', 'RISK', 'High engineering attrition in local Chennai SEZ.', 'Critical', 'Ravi Shankar', 'Bi-weekly Risk Sync', 'MITIGATION LOGGED'],
            ['A-03', 'ASSUMPTION', 'High-speed line latency remains under 150ms round-trip.', 'Medium', 'Elena Rostova', '2026-11-15', 'TESTS PENDING'],
            ['I-01', 'ISSUE', 'Faulty biometric scanner delivery delays audit compliance.', 'High', 'Ravi Shankar', '2026-10-12', 'ACTIVE BLOCKER'],
            ['D-02', 'DECISION', 'Time & Materials contract setup chosen for BOT Phase 1.', 'High', 'Sarah Jenkins', '2026-08-04', 'COMMUNICATED'],
            ['ACT-05', 'ACTION', 'Submit local fiber routing maps to Chennai municipal boards.', 'Medium', 'Ravi Shankar', '2026-09-30', 'IN PROGRESS']
          ]
        }
      }
    ]
  },
  {
    id: 'project-status-report',
    code: 'PMI-PSR-08',
    title: 'Project Status Report',
    phase: 'Monitoring & Controlling',
    description: 'Standard periodic governance update presenting high-level KPI trends, schedule progress, budget variance, and top blockers to the executive board.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Reporting Period': 'July 2026 Status Update',
      'Sponsor': 'Sarah Jenkins, CIO',
      'Report Date': '2026-07-09',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'psr-kpis',
        title: '1. High-Level Executive KPI Dashboard',
        guidance: 'Outline the visual health metrics across the primary PMBOK project constraints.',
        type: 'table',
        tableData: {
          headers: ['KPI Area', 'Status (R/Y/G)', 'Current Metric', 'Monthly Trend', 'Explanation & Recover Action Plan'],
          rows: [
            ['Schedule Health', 'GREEN', 'SV = +3.2%', 'Stable', 'On-track. Local site setup and vendor contracting completed ahead of schedule.'],
            ['Budget Health', 'GREEN', 'CV = +2.1% ($51k under)', 'Improving', 'Expenditures tracking closely to baseline budgets. Managed services setup is optimized.'],
            ['Scope Health', 'YELLOW', '2 Approved CRs active', 'Stable', 'Minor scope adjustments for wave 1 staffing; handled via approved contingency funds.'],
            ['Resource Health', 'GREEN', 'Wave 1 Recruiting active', 'Improving', 'Chennai talent partner pipeline contains over 120 qualified senior CVs. Interviewing active.']
          ]
        }
      },
      {
        id: 'psr-milestones',
        title: '2. Major Milestone Progress Tracker',
        guidance: 'Review performance against approved milestone gates. Shows current milestone statuses relative to the schedule baseline.',
        type: 'table',
        tableData: {
          headers: ['Milestone Deliverable / Gate', 'Baseline Date', 'Forecasted / Actual Date', 'Variance (Days)', 'Current Status'],
          rows: [
            ['M1: Charter & Business Case Approved', '2026-07-15', '2026-07-15 (Actual)', '0 Days', 'COMPLETED'],
            ['M2: Site Lease & Security Layout', '2026-10-01', '2026-10-01 (Forecast)', '0 Days', 'ON-TRACK'],
            ['M3: First Wave Hires Complete (15 FTEs)', '2026-12-01', '2026-11-25 (Forecast)', '-5 Days', 'ON-TRACK'],
            ['M4: Regulatory Audit Sign-off', '2027-01-15', '2027-01-15 (Forecast)', '0 Days', 'ON-TRACK'],
            ['M5: Full Go-Live Operational Status', '2027-03-01', '2027-03-01 (Forecast)', '0 Days', 'ON-TRACK']
          ]
        }
      },
      {
        id: 'psr-escalations',
        title: '3. Strategic Blockers & Decision Required',
        guidance: 'Detail critical escalations that require immediate Steering Committee or Sponsor intervention to maintain schedule alignment.',
        type: 'text',
        content: 'Decision Required:\n1. Approved database software account credentials must be provisioned for Chennai subnet blocks by Nov 15. Technical teams require Sponsor authorization to issue security clearance overrides.\n\nSummary:\nThe BRAND NAME ODC Chennai project is executing on track. Physical infrastructure setup is progressing smoothly, and local recruitment partners are exceeding their target candidate pipelines.'
      }
    ]
  },
  {
    id: 'project-dashboard',
    code: 'PMI-SUP-PDB',
    title: 'Project Dashboard',
    phase: 'Monitoring & Controlling',
    description: 'Consolidated performance dashboard presenting schedule, budget, risk, issue, resource, and benefits health indicators.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Total Project Cost': '$2,450,000',
      'Active Issues Count': '3 Active',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'pdb-metrics-grid',
        title: '1. Project Health Indicators',
        guidance: 'A structured matrix of core KPI fields that represents the baseline performance status.',
        type: 'table',
        tableData: {
          headers: ['Project Constraint', 'Baseline Target', 'Current Level', 'Variance', 'Indicator Status'],
          rows: [
            ['Schedule (Days)', '228 Days', '223 Days', '-5 Days (Ahead)', 'GREEN'],
            ['Budget (Cost)', '$2,450,000', '$2,398,500', '-$51,500 (Under)', 'GREEN'],
            ['Resource Allocation', '45 FTEs', '15 Wave 1 active', '0 FTE (On schedule)', 'GREEN'],
            ['Regulatory Audit', 'Mock Audit Passed', 'Audits active', '0 finding', 'GREEN'],
            ['Benefits ($)', '$2.03M Saving', 'Calculated', 'On target', 'GREEN']
          ]
        }
      }
    ]
  },
  {
    id: 'risk-dashboard',
    code: 'PMI-SUP-RDB',
    title: 'Risk Dashboard',
    phase: 'Monitoring & Controlling',
    description: 'Visual tracking matrix presenting risk levels, active score trends, top threats, and overall portfolio risk levels.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'High Priority Risks': '3 Active',
      'Overall Risk Profile': 'MODERATE',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'rdb-top-threats',
        title: '1. Top Project Threats Summary',
        guidance: 'List and map the top active risks by threat rank and mitigation status.',
        type: 'table',
        tableData: {
          headers: ['Threat ID', 'Risk Event', 'Risk Category', 'Pre-Mitigation Score', 'Post-Mitigation Target', 'Mitigation Progress Status'],
          rows: [
            ['R-01', 'High software engineering attrition in Chennai SEZ.', 'Resource', '16 (High)', '8 (Low)', 'Retention program approved by site board.'],
            ['R-02', 'ISP fiber lease delayed by public permits.', 'Technical', '15 (High)', '5 (V. Low)', 'Microwave system setup on standby.'],
            ['R-03', 'Compliance audits fail certified ISO standards.', 'Regulatory', '10 (Med)', '5 (V. Low)', 'Mock audits scheduled bi-weekly.']
          ]
        }
      }
    ]
  }
];
