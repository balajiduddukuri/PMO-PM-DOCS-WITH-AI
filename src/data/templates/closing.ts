import { PMITemplate } from '../templates';

export const closingTemplates: PMITemplate[] = [
  {
    id: 'project-closure-plan',
    code: 'PMI-PCP-25',
    title: 'Project Closure Plan',
    phase: 'Closing',
    description: 'Provides formal confirmation of project completion, captures final performance metrics against baselines, and documents the formal handoff and release of resources.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Sponsor Approver': 'Sarah Jenkins, CIO',
      'Actual Close Date': '2027-03-31',
      'Version': '1.0 (Final)'
    },
    sections: [
      {
        id: 'pcp-handovers',
        title: '1. Deliverable Verification & Handovers',
        guidance: 'Confirm that all deliverables defined in the Scope Baseline have been accepted by the sponsor or client. List WBS items, deliverables, and acceptance sign-offs.',
        type: 'table',
        tableData: {
          headers: ['WBS Reference', 'Deliverable Name', 'Formal Acceptance Criteria', 'Accepting Stakeholder', 'Sign-off Date'],
          rows: [
            ['WBS 2.0', 'Chennai ODC Physical Facility', 'Office lease executed, 45 workstations operational, biometrics tested.', 'Ravi Shankar', '2026-10-15'],
            ['WBS 2.2', 'Secure Isolated VLAN Infrastructure', 'Network firewall tests pass; HIPAA compliance Dry Run passed.', 'Elena Rostova', '2026-11-01'],
            ['WBS 3.0', 'Talent Acquisition Ramp-up', '45 qualified FTEs onboarded, contracts signed, background checked.', 'Chennai HR Lead', '2026-12-15'],
            ['WBS 4.0', 'Knowledge Transfer - 4 Modules', 'Wave 1 & Wave 2 certified Level 3 independent on all 4 modules.', 'Thomas Wright', '2027-01-20'],
            ['WBS 5.0', 'Operational Transition & Go-Live', 'Successful hypercare exit; 24/7 continuous operations active.', 'Marcus Vance', '2027-03-15']
          ]
        }
      },
      {
        id: 'pcp-variance',
        title: '2. Baseline Variance Performance Analysis',
        guidance: 'Perform final calculations of Schedule, Cost, and Quality variances against initial baselines. Explains deviation root-causes.',
        type: 'table',
        tableData: {
          headers: ['Constraint / Baseline', 'Baselined Target Limit', 'Actual Result Achieved', 'Variance % / Value', 'Primary Explanatory Cause'],
          rows: [
            ['Schedule (End Date)', '2027-03-01', '2027-03-01', '0% Variance (0 Days)', 'Local fiber route issues were offset by accelerated Wave 1 hiring sprints.'],
            ['Cost (Budget)', '$2,450,000', '$2,412,500', '-1.53% ($37,500 under)', 'Contingency reserves were only drawn for $55,000 of the $200,000 pool.'],
            ['Quality Uptime SLA', '99.99% Availability', '99.995% Uptime', '+0.005% Uptime', 'Dedicated direct connects between Chennai and Dallas outperformed SLA guidelines.']
          ]
        }
      },
      {
        id: 'pcp-signoff',
        title: '3. Final PMO Closeout Authorization',
        guidance: 'This formal sign-off authorizes the final release of project resources, archiving of files, and closing of financial project codes.',
        type: 'table',
        tableData: {
          headers: ['Role', 'Name & Title', 'Closeout Status', 'Sign-off Date'],
          rows: [
            ['Project Sponsor', 'Sarah Jenkins, CIO', 'APPROVED', '2027-03-31'],
            ['VP Finance / Trustee', 'David Vance, VP Finance', 'APPROVED - ACCTS CLOSED', '2027-04-02'],
            ['Project Director', 'Marcus Vance, PMP', 'COMPLETED & ARCHIVED', '2027-03-31']
          ]
        }
      }
    ]
  },
  {
    id: 'lessons-learned-register',
    code: 'PMI-LLR-09',
    title: 'Lessons Learned Register',
    phase: 'Closing',
    description: 'A repository used to record knowledge gained during the BRAND NAME ODC setup, facilitating continuous organizational improvement and preventing repetitive failures.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Domain/Category': 'All Project Phases',
      'Facilitator': 'Marcus Vance, PMP',
      'Last Compiled': '2027-03-25',
      'Version': '1.0 (Final)'
    },
    sections: [
      {
        id: 'lessons-db-grid',
        title: '1. Lessons Learned Log',
        guidance: 'Record successful and unsuccessful experiences. Categorize the learning, describe the situation, detail the recommendation, and note the organizational impact.',
        type: 'table',
        tableData: {
          headers: ['LL-ID', 'Category', 'Situation Encountered', 'What Went Well / Wrong', 'Recommendation for Future Projects', 'Impact Rating'],
          rows: [
            ['LL-001', 'Procurement', 'Permit delays for local fiber-optic lines delayed server room sync by 12 days.', 'WRONG. Created immediate testing backlog.', 'Always secure dual-leased line rooftop microwave agreements as part of initial site contracts.', 'High'],
            ['LL-002', 'Resource', 'Staff retention bonuses reduced mid-project attrition to <4%.', 'WELL. Stabilized Wave 1 teams and accelerated KT scheduling.', 'Standardize a 15% offshore retention bonus buffer inside all future BOT GCC plans.', 'High'],
            ['LL-003', 'Compliance', 'Executing mock ISO audits bi-weekly identified 4 network security gaps prior to formal board audit.', 'WELL. Formal ISO board audit passed with zero non-conformities.', 'Mandate bi-weekly DRY-RUN compliance checks during active execution stages.', 'Medium'],
            ['LL-004', 'Training', 'Underestimated level of HIPAA training required for local QA engineers.', 'WRONG. Delayed live database access by 8 days.', 'Embed mandatory HIPAA cert exams directly into the first 3 days of candidate onboarding.', 'High']
          ]
        }
      }
    ]
  },
  {
    id: 'executive-steering-committee-deck',
    code: 'PMI-SUP-SCD',
    title: 'Executive Steering Committee Deck',
    phase: 'Closing',
    description: 'The standard project closure slide deck structure and summaries prepared for BRAND NAME executives and the Board of Directors.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Presented To': 'Sarah Jenkins & BRAND NAME Executive Board',
      'Presenter': 'Marcus Vance, PMP',
      'Presentation Date': '2027-03-28',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'deck-structure',
        title: '1. Presentation Structure & Core Slides',
        guidance: 'Detail slide titles, visual themes, executive summaries, and core points required for formal executive approval.',
        type: 'table',
        tableData: {
          headers: ['Slide #', 'Slide Title', 'Visual Display Layout', 'Core Executive Bullet Points / Key Metrics', 'Action Required'],
          rows: [
            ['Slide 1', 'Strategic Closure Overview', 'BRAND NAME Branded Navy/Gold Clean Cover', 'ODC Chennai successfully operational on-schedule and under-budget. 45 high-caliber FTEs active.', 'None - Welcome'],
            ['Slide 2', 'Financial Performance Summary', 'Capital Expenditure S-Curve Chart', 'Final CapEx: $2.41M vs $2.45M baseline budget. $37,500 under. Annualized run-rate savings exceed 40%.', 'Vote to release Tranche 3'],
            ['Slide 3', 'Regulatory & Quality Compliance', 'ISO 13485 Certification Status Badge', '100% HIPAA certs achieved. ISO 13485 auditor Dry Run & Board reviews passed with zero issues.', 'Formally accept compliance files'],
            ['Slide 4', 'Resource Handoff and Release', 'RACI Transition Matrix view', 'Handoff to Chennai Operations Lead Ravi Shankar completed. Releases 5 onshore consultants.', 'Approve resource roll-offs'],
            ['Slide 5', 'Operational SLA & Latency Stats', 'Network telemetry charts', 'Average round-trip ping timeDallas-Chennai stable at 134ms. Continuous 24/7 service validated.', 'Acknowledge Go-Live completion']
          ]
        }
      }
    ]
  },
  {
    id: 'go-live-approval-form',
    code: 'PMI-SUP-GAF',
    title: 'Go-Live Approval Form',
    phase: 'Closing',
    description: 'The official sign-off gate document certifying that the ODC environment, staff, and network configurations are ready for production cutover.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Cutover Target Window': '2027-02-13 00:00 EST',
      'Compliance Approver': 'Laura Bennett, Compliance VP',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'gaf-readiness-signoff',
        title: '1. Phase Gate Go-Live Verification Signatures',
        guidance: 'Verify and document signature clearance across all five critical transition divisions.',
        type: 'table',
        tableData: {
          headers: ['Division Node', 'Authorized Approver Name', 'Designation / Dept', 'Go-Live Clearance Status', 'Sign-Off Date'],
          rows: [
            ['Technical Network', 'Elena Rostova', 'Chief Enterprise Architect', 'GO - VERIFIED', '2027-02-10'],
            ['Quality Assurance', 'Laura Bennett', 'Compliance VP', 'GO - ISO AUDIT PASSED', '2027-02-11'],
            ['Offshore Site Ops', 'Ravi Shankar', 'Chennai Operations Site Lead', 'GO - BIOMETRICS CERTIFIED', '2027-02-10'],
            ['Onshore Deliverables', 'Thomas Wright', 'Product Ops Lead', 'GO - KT SYLLABUS COMPLETE', '2027-02-11'],
            ['Executive PMO', 'Marcus Vance', 'Project Director', 'GO - BUDGET AUTHORIZED', '2027-02-12']
          ]
        }
      }
    ]
  },
  {
    id: 'service-acceptance-certificate',
    code: 'PMI-SUP-SAC',
    title: 'Service Acceptance Certificate (SAC)',
    phase: 'Closing',
    description: 'The final, legal project handover certificate signed by clinical operations leaders, confirming formal transfer of ODC service operations.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Service Transferred': 'BRAND NAME Clinical Software Operations Support',
      'Receiving Sponsor': 'Thomas Wright, Clinical Support VP',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'sac-criteria',
        title: '1. Service Transfer Criteria Checklist',
        guidance: 'Validate each transfer criterion to ensure operations has successfully received the ODC service packages.',
        type: 'table',
        tableData: {
          headers: ['Transfer Dimension', 'Acceptance Target Requirement', 'Actual Level Met', 'Assigned Auditor', 'Sign-off Status'],
          rows: [
            ['Operational Support', '24/7 Slack and Microsoft Teams notification systems operational in Chennai.', '100% active; incident tracking pipelines tested.', 'Ravi Shankar', 'FORMALLY ACCEPTED'],
            ['Incident Resolution SLA', 'P-1 issue response SLA < 4 hours; P-2 < 24 hours verified.', 'Average P-1 response time in trials 1.8 hours.', 'Thomas Wright', 'FORMALLY ACCEPTED'],
            ['Documentation Library', 'Complete user guides and system schema maps indexed in SharePoint.', 'All 4 system modules documented and validated.', 'Elena Rostova', 'FORMALLY ACCEPTED'],
            ['Disaster Recovery DR', 'Full recovery rollback plan tested in mock environment in < 2 hours.', 'Mock staging rollback executed in 1 hour 15 minutes.', 'Elena Rostova', 'FORMALLY ACCEPTED']
          ]
        }
      }
    ]
  }
];
