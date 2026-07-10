import { PMITemplate } from '../templates';

export const executingTemplates: PMITemplate[] = [
  {
    id: 'operational-readiness-plan',
    code: 'PMI-ORP-22',
    title: 'Operational Readiness Plan',
    phase: 'Executing',
    description: 'Documents structural, process, system, and regulatory readiness checklists, establishing formal Go/No-Go criteria for ODC deployment launch.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Review Committee': 'BRAND NAME Steering Board',
      'Audit Certification': 'ISO 13485 Readiness',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'readiness-checklist',
        title: '1. Multi-Dimensional Readiness Checklist',
        guidance: 'Evaluate critical check items across business, technical, process, and security dimensions before authorizing launch.',
        type: 'table',
        tableData: {
          headers: ['Readiness Dimension', 'Check Item / Asset Description', 'Target Readiness Criteria', 'Assigned Owner', 'Current Status'],
          rows: [
            ['Security', 'Biometric & CCTV Operations', 'Office biometric access logs tested and CCTV recording to secure AWS bucket.', 'Ravi Shankar', 'VERIFIED'],
            ['Technical', 'ISP Main & Standby Line Failover', 'Seamless failover of secondary leased line with <5 seconds packet drop.', 'Elena Rostova', 'VERIFIED'],
            ['Regulatory', 'HIPAA & GDPR Certifications', 'All onboarded ODC staff completed formal certification exams with passing scores.', 'Laura Bennett', 'VERIFIED'],
            ['Process', 'Jira Board and Slack Synced', 'Chennai sprint board synchronized with Dallas master PMO portfolio views.', 'Marcus Vance', 'VERIFIED'],
            ['Staffing', 'Core Wave 1 FTE Onboarded', '15 senior engineering and QA resources active; laptops configured with enterprise VPN.', 'Chennai HR Lead', 'VERIFIED']
          ]
        }
      },
      {
        id: 'readiness-gonogo',
        title: '2. Go/No-Go Operational Launch Criteria',
        guidance: 'Define the mathematical and process boundaries that authorize launching the ODC operational phases.',
        type: 'text',
        content: 'Go/No-Go Conditions:\n- GO authorized only if 100% of "Security" and "Regulatory" check items are marked as VERIFIED.\n- A minimum overall readiness score of 95% is required across all dimensions.\n- Site Director and Project Director must sign the Go-Live Approval Form (PMI-SUP-GAF) 48 hours prior to official cutover.'
      }
    ]
  },
  {
    id: 'knowledge-transfer-plan',
    code: 'PMI-KTP-23',
    title: 'Knowledge Transfer Plan',
    phase: 'Executing',
    description: 'Details system-specific training modules, presenter schedules, competency assessments, and formal sign-offs to ensure seamless workload transition.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Lead Presenter': 'Thomas Wright, Onshore QA Lead',
      'Target Teams': 'Wave 1 & Wave 2 Engineers',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'kt-schedule-grid',
        title: '1. Knowledge Transfer Schedule & Syllabus',
        guidance: 'Map out system modules, presenters, offshore leads, schedules, and target competency assessments.',
        type: 'table',
        tableData: {
          headers: ['System Module', 'Onshore Presenter', 'Offshore Lead', 'Target Date', 'Competency Assessment Method', 'Achieved Level'],
          rows: [
            ['Mod 1: HIPAA Clinical Database Schema', 'Thomas Wright', 'Aravind Swamy', '2026-11-01', 'Practical schema mapping execution & HIPAA exam', 'L3 - Independent'],
            ['Mod 2: Automated Validation Test Suite', 'Elena Rostova', 'Deepa Nair', '2026-11-15', 'Successful execution of 4 Jenkins pipelines with 0 errors', 'L3 - Independent'],
            ['Mod 3: Medical Device API Gateway', 'Elena Rostova', 'Aravind Swamy', '2026-12-01', 'Written API configuration audit and latency tracing', 'L2 - Guided'],
            ['Mod 4: Production Incident Escalation', 'Thomas Wright', 'Deepa Nair', '2026-12-15', 'Simulated P-1 failover drill in mock staging environment', 'L3 - Independent']
          ]
        }
      },
      {
        id: 'kt-competency-levels',
        title: '2. Competency Evaluation Scale Definitions',
        guidance: 'Establish standardized definitions for measuring offshore team technical capability.',
        type: 'text',
        content: 'Competency Ranks:\n- Level 4 (Expert): Resource can optimize processes and train others independently.\n- Level 3 (Independent): Resource handles standard operations and minor issues without onshore support.\n- Level 2 (Guided): Resource can execute basic operations but requires active senior peer review.\n- Level 1 (Familiar): Resource has conceptual knowledge but cannot execute alone.'
      }
    ]
  },
  {
    id: 'cutover-go-live-plan',
    code: 'PMI-CGP-24',
    title: 'Cutover & Go-Live Plan',
    phase: 'Executing',
    description: 'The tactical action schedule detailing cutover execution steps, network re-routing schedules, rollback procedures, and hypercare support war-room setups.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Maintenance Window': '2027-02-13 00:00 - 2027-02-14 06:00 EST',
      'Rollback SLA Limit': '2 Hours',
      'Version': '1.1'
    },
    sections: [
      {
        id: 'cutover-runbook',
        title: '1. Tactical Cutover Runbook',
        guidance: 'Detail hour-by-hour operational steps to complete physical and digital ODC network cutover.',
        type: 'table',
        tableData: {
          headers: ['Step ID', 'Operational Activity Description', 'Pre-requisites Required', 'Assigned Lead', 'Est Duration', 'Status'],
          rows: [
            ['C-01', 'Freeze on-premise Dallas master clinical DB; display read-only banners.', 'UAT testing sign-off', 'Thomas Wright', '1 Hour', 'PENDING'],
            ['C-02', 'Replicate active database tables to AWS Aurora isolated instances.', 'C-01 complete', 'Elena Rostova', '4 Hours', 'PENDING'],
            ['C-03', 'Reroute domain DNS registers to secure ODC Chennai API gateways.', 'C-02 complete; data validated', 'Network Ops Lead', '2 Hours', 'PENDING'],
            ['C-04', 'Perform mock production checkin test using dummy HIPAA test cards.', 'C-03 complete', 'Deepa Nair', '1.5 Hours', 'PENDING'],
            ['C-05', 'Authorize global system release; lift read-only banners.', 'C-04 validated', 'Marcus Vance', '1 Hour', 'PENDING']
          ]
        }
      },
      {
        id: 'cutover-rollback',
        title: '2. Disaster Recovery Rollback Strategy',
        guidance: 'Establish rollback triggers and step-by-step procedures to restore the previous on-premise state if cutover fails.',
        type: 'text',
        content: 'Rollback Trigger Conditions:\nIf DB replication latency exceeds 400ms after step C-02, or if DNS propagation failures result in >1% clinical API packet drops for 60 consecutive minutes, a full rollback is immediately triggered.\n\nRollback Protocol:\n1. Revoke AWS DNS rerouting rules; point DNS back to Dallas physical datacenters.\n2. Re-enable write permissions on legacy Dallas SQL databases.\n3. Send enterprise status broadcasts to customer networks confirming maintenance window extension.'
      }
    ]
  }
];
