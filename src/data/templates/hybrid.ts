import { PMITemplate } from '../templates';

export const hybridTemplates: PMITemplate[] = [
  {
    id: 'hybrid-release-plan',
    code: 'PMI-HY-01',
    title: 'Hybrid Release Roadmap',
    phase: 'Planning',
    description: 'A master roadmap linking long-term Predictive Stage-Gates (such as lease execution and compliance audits) with Agile Sprint schedules and Story Point allocations.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Release Coordinator': 'Marcus Vance, PMP',
      'Hybrid Method': 'Water-Scrum-Fall',
      'Total Sprints': '12 Sprints mapped',
      'Target Go-Live': 'March 01, 2027',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'hy-alignment-narrative',
        title: '1. Hybrid Execution Strategy',
        guidance: 'Describe how the predictive stages of physical setup and governance synchronize with agile development sprints.',
        type: 'text',
        content: "Hybrid Roadmapping Strategy:\nThe BRAND NAME ODC project uses a structured hybrid framework to balance physical, regulatory, and technical tracks. \n\n1. Physical & Regulatory Tracks (Predictive / Stage-Gate): Facilities construction, secure room badge lock integration, HIPAA data network firewalls, and ISO 13485 regulatory certifications follow a traditional, predictive path with zero-slack milestone dependencies.\n\n2. Engineering Transition & Validation Tracks (Agile / Scrum): Knowledge transfers, codebase shadow-testing, and automated pipeline configuration run in 2-week active Scrum sprints. Sprints are scheduled to consume the hardware and regulatory environments immediately as they are delivered in the predictive track."
      },
      {
        id: 'hy-road-map',
        title: '2. Synchronized Milestone and Sprint Schedule',
        guidance: 'Map the chronological sequence of traditional milestones aligned with active Scrum sprint objectives.',
        type: 'table',
        tableData: {
          headers: ['Quarter', 'Predictive Stage Gate Milestone', 'Target Date', 'Aligned Agile Sprint Scope', 'Sprint Target Velocity', 'Handoff Artifacts / Criteria'],
          rows: [
            ['Q3 2026', 'M1: Business Case & Funding Released', '2026-07-15', 'Sprint 1 & 2: Partner selection & tooling design', '15 SP (Spikes)', 'Signed BOT contract & Jira workspace configuration.'],
            ['Q3 2026', 'M2: Physical Chennai SEZ Site Leased', '2026-09-01', 'Sprint 3 & 4: Wave 1 hiring & hardware spec setup', '30 SP', 'Lease deeds signed, laptops ordered, hiring rosters locked.'],
            ['Q4 2026', 'M3: Secure LAN Firewall Active', '2026-10-15', 'Sprint 5 & 6: Active Wave 1 onboarding & environment setup', '45 SP', 'VLAN operational, secure credential generation, mock login.'],
            ['Q4 2026', 'M4: First Wave Hires Complete (15 FTEs)', '2026-12-01', 'Sprint 7 & 8: Active Knowledge Transfer of Core Modules', '48 SP', 'Completed KT training documents, shadow execution logs.'],
            ['Q1 2027', 'M5: Regulatory Audit Sign-off', '2027-01-15', 'Sprint 9 & 10: Clinical trials shadow-run & automated testing', '52 SP', 'ISO 13485 certificate, zero compliance issues, test reports.'],
            ['Q1 2027', 'M6: Full Go-Live Operational Status', '2027-03-01', 'Sprint 11 & 12: Production cutover & Hypercare exit', '60 SP', 'SLA compliance logs, handover to business operational team.']
          ]
        }
      }
    ],
    methodologies: ['Hybrid']
  },
  {
    id: 'earned-velocity',
    code: 'PMI-HY-02',
    title: 'Earned Velocity & EVM Dashboard',
    phase: 'Monitoring & Controlling',
    description: 'An advanced tracking file merging agile team velocity data (story point burn) with corporate Earned Value Management (EVM) monetary metrics.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Reporting Period': 'Q4 2026 Progress',
      'Finance Lead': 'Marcus Vance, PMP',
      'Planned Budget (PV)': '$1,200,000 USD',
      'Earned Value (EV)': '$1,200,000 USD',
      'Actual Cost (AC)': '$1,184,500 USD',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'hy-evm-agile-bridge',
        title: '1. Agile-to-EVM Monetary Mapping Strategy',
        guidance: 'Define how story point completions translate into corporate Earned Value metrics.',
        type: 'text',
        content: "Mapping Formula:\nTo bridge Scrum velocity with EVM, each story point is budgeted at a standard cost of $2,500 USD (calculated from standard blended engineering salaries and overhead). The total scope is estimated at 480 Story Points, yielding a total software transition baseline cost of $1,200,000.\n\n- Planned Value (PV): Cumulative story points scheduled for completion * $2,500.\n- Earned Value (EV): Cumulative story points verified as 'DONE' under Scrum Definition of Done (DoD) * $2,500.\n- Actual Cost (AC): The direct cash expenditure recorded by the finance department, including salary distributions, AWS usage billing, and local facilities fees."
      },
      {
        id: 'hy-velocity-evm-grid',
        title: '2. Velocity & EVM Coordinated Tracker',
        guidance: 'Track sprint-by-sprint velocity alongside calculated SV, CV, and CPI metrics.',
        type: 'table',
        tableData: {
          headers: ['Sprint ID', 'Planned SP', 'Completed SP', 'Planned Value (PV)', 'Earned Value (EV)', 'Actual Cost (AC)', 'Cost Variance (CV)', 'Schedule Variance (SV)', 'CPI Index'],
          rows: [
            ['Sprint 1', '15 SP', '15 SP', '$37,500', '$37,500', '$39,000', '-$1,500', '$0', '0.96 (Initial overhead)'],
            ['Sprint 2', '20 SP', '22 SP', '$87,500', '$92,500', '$91,000', '+$1,500', '+$5,000', '1.02 (Ahead of schedule)'],
            ['Sprint 3', '30 SP', '29 SP', '$162,500', '$165,000', '$160,500', '+$4,500', '+$2,500', '1.03 (Very efficient)'],
            ['Sprint 4', '35 SP', '38 SP', '$250,000', '$260,000', '$254,000', '+$6,000', '+$10,000', '1.02 (Robust output)'],
            ['Sprint 5', '40 SP', '40 SP', '$350,000', '$360,000', '$352,000', '+$8,000', '+$10,000', '1.02 (On target)'],
            ['Sprint 6', '45 SP', '46 SP', '$462,500', '$475,000', '$468,000', '+$7,000', '+$12,500', '1.01 (Optimized)']
          ]
        }
      }
    ],
    methodologies: ['Hybrid']
  }
];
