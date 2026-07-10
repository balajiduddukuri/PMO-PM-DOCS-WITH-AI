import { PMITemplate } from '../templates';

export const agileTemplates: PMITemplate[] = [
  {
    id: 'sprint-backlog',
    code: 'PMI-AG-01',
    title: 'Sprint Planning & Backlog',
    phase: 'Planning',
    description: 'Agile ceremony file to define Sprint goals, select Product Backlog Items, map out tasks, estimate effort in Story Points, and assign tasks for BRAND NAME engineering teams.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Active Sprint': 'Sprint 4 (KT Transition)',
      'Scrum Master': 'Ravi Shankar, site Lead',
      'Velocity Target': '48 Story Points',
      'Sprint Goal': 'Complete Knowledge Transfer and shadow automated testing for Clinical Trial Module A.',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'ag-sprint-goals',
        title: '1. Sprint Goal & Capacity Planning',
        guidance: 'Outline the primary focus of this sprint, team availability, and capacity calculation.',
        type: 'text',
        content: "Sprint Goal:\nValidate and confirm the automated test execution pipelines for Clinical Trial Module A on Chennai secure server VLAN with 100% HIPAA compliance. Secure formal handoff sign-off from Thomas Wright (Onshore QA Lead).\n\nCapacity Planning:\n- Total Active Engineers: 6 Developers + 2 Quality Engineers\n- Total Available Hours: 320 Hours (accounting for local holidays and 10% meeting overhead)\n- Estimated Target Velocity: 48 Story Points based on Sprint 3 actual output."
      },
      {
        id: 'ag-sprint-items',
        title: '2. Selected Sprint Backlog Items',
        guidance: 'Log user stories committed for this sprint, including story point estimates, priority, and assignees.',
        type: 'table',
        tableData: {
          headers: ['Story ID', 'User Story Description', 'Story Points', 'Priority', 'Assigned Engineer', 'Status'],
          rows: [
            ['ST-401', 'Configure secure Jenkins CI/CD pipeline on isolated Chennai VLAN', '8 SP', 'Critical', 'Elena Rostova', 'IN PROGRESS'],
            ['ST-402', 'Establish AWS shadow database replicas for clinical trials dataset', '13 SP', 'High', 'Ravi Shankar', 'IN PROGRESS'],
            ['ST-403', 'Translate 42 manual onshore test cases into automated Cypress scripts', '13 SP', 'High', 'Thomas Wright (Onshore)', 'TODO'],
            ['ST-404', 'Run security pen-tests on offshore data ingress endpoints', '8 SP', 'High', 'Laura Bennett (Compliance)', 'TODO'],
            ['ST-405', 'Conduct core KT session #4 on Clinical Trial Module A schema mapping', '5 SP', 'Medium', 'Thomas Wright (Onshore)', 'DONE'],
            ['ST-406', 'Setup Jira-to-EVM integration connector for reporting', '3 SP', 'Low', 'Marcus Vance', 'DONE']
          ]
        }
      }
    ],
    methodologies: ['Agile', 'Hybrid']
  },
  {
    id: 'daily-scrum',
    code: 'PMI-AG-02',
    title: 'Daily Scrum & Burndown Log',
    phase: 'Monitoring & Controlling',
    description: 'Active logging tool tracking daily stand-up blockers, sprint progress, and actual story point burndown against the ideal sprint trajectory.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Sprint ID': 'Sprint 4',
      'Scrum Master': 'Ravi Shankar',
      'Total Scope': '48 Story Points',
      'Sprint Day': 'Day 6 of 10',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'ag-blockers-log',
        title: '1. Daily Stand-up Active Blockers Log',
        guidance: 'Record current developer blocks, operational dependencies, and critical mitigation owners.',
        type: 'table',
        tableData: {
          headers: ['Blocker ID', 'Blocker Description & Impact', 'Owner Assigned', 'Escalation Node', 'Target Resolution Date', 'Current Status'],
          rows: [
            ['B-AG-01', 'Offshore developers experiencing 300ms network latency to Dallas staging AWS (SLA is <150ms).', 'Elena Rostova', 'Project Director', '2026-07-11', 'OPEN'],
            ['B-AG-02', 'Cypress automated test suite fails due to missing HIPAA database schema tables.', 'Thomas Wright', 'Site Director', '2026-07-10', 'RESOLVED'],
            ['B-AG-03', 'Delayed security key fob delivery for new wave recruits.', 'Ravi Shankar', 'Facilities Management', '2026-07-12', 'OPEN']
          ]
        }
      },
      {
        id: 'ag-burndown-stats',
        title: '2. Daily Story Point Burndown Trajectory',
        guidance: 'Log day-by-day remaining story points to monitor velocity and schedule health.',
        type: 'table',
        tableData: {
          headers: ['Sprint Day', 'Ideal Remaining (SP)', 'Actual Remaining (SP)', 'Variance', 'Risk Assessment'],
          rows: [
            ['Day 1', '48.0 SP', '48.0 SP', '0.0 SP', 'On track'],
            ['Day 2', '43.2 SP', '45.0 SP', '-1.8 SP', 'On track'],
            ['Day 3', '38.4 SP', '40.0 SP', '-1.6 SP', 'On track'],
            ['Day 4', '33.6 SP', '35.0 SP', '-1.4 SP', 'Minor latency issue reported'],
            ['Day 5', '28.8 SP', '28.0 SP', '+0.8 SP', 'Recovered ahead of schedule'],
            ['Day 6 (Today)', '24.0 SP', '25.0 SP', '-1.0 SP', 'Slightly behind due to network lag']
          ]
        }
      }
    ],
    methodologies: ['Agile', 'Hybrid']
  },
  {
    id: 'sprint-retro',
    code: 'PMI-AG-03',
    title: 'Sprint Retrospective Register',
    phase: 'Closing',
    description: 'Agile continuous improvement artifact documenting what went well, what can be improved, appreciation, and actionable improvement items with defined owners.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Completed Sprint': 'Sprint 3 (Setup & VLAN Configuration)',
      'Facilitator': 'Ravi Shankar',
      'Meeting Date': '2026-07-01',
      'Action Items': '4 Logged',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'ag-retro-feedback',
        title: '1. What Went Well vs. What Can Be Improved',
        guidance: 'Document detailed qualitative feedback from the scrum team regarding processes, tools, and people.',
        type: 'text',
        content: "What Went Well:\n- The Build-Operate-Transfer partner team onboarded 15 new engineers 5 days ahead of schedule.\n- Hardware provisioning and desk assignment went extremely smoothly on-site.\n- Network infrastructure team successfully completed the fiber firewall setup.\n\nWhat Can Be Improved:\n- The 10.5-hour time zone difference between Chennai and Dallas led to late-night meetings for onshore leads.\n- Documentation of clinical trial database mappings is fragmented across multiple SharePoint folders.\n- Automated Cypress test setup is blocked by lack of dedicated test servers."
      },
      {
        id: 'ag-retro-actions',
        title: '2. Retrospective Action Plan',
        guidance: 'Log concrete, action-oriented, and owner-assigned improvement steps to implement in the next sprint.',
        type: 'table',
        tableData: {
          headers: ['Action ID', 'Improvement Action Item Description', 'Action Owner', 'Target Sprint', 'Success Criteria Metrics', 'Implementation Status'],
          rows: [
            ['ACT-01', 'Consolidate all database schema documents into a unified confluence folder.', 'Thomas Wright', 'Sprint 4', '100% schema covered in single location', 'IN PROGRESS'],
            ['ACT-02', 'Enforce "Core Hours Overlay" between 6:30 AM - 8:30 AM Dallas time (5:00 PM - 7:00 PM Chennai time) for critical alignment.', 'Ravi Shankar', 'Sprint 4', 'Zero late-night meetings past 8:30 PM local', 'APPROVED'],
            ['ACT-03', 'Spin up two dedicated clinical test environments inside the isolated VLAN.', 'Elena Rostova', 'Sprint 4', 'Test environments fully operational', 'APPROVED'],
            ['ACT-04', 'Pre-order wave 2 security access tokens to avoid delivery lag.', 'Ravi Shankar', 'Sprint 5', 'All tokens ready before onboarding', 'TODO']
          ]
        }
      }
    ],
    methodologies: ['Agile', 'Hybrid']
  }
];
