import { PMITemplate } from '../templates';

export const preInitiationTemplates: PMITemplate[] = [
  {
    id: 'pre-initiation-brief',
    code: 'PMI-PI-00',
    title: 'Pre-Initiation Brief & Guide',
    phase: 'Pre-Initiation',
    description: 'High-level project pre-initiation handbook and feasibility outline defining purpose, stakeholders, business case, and key steps prior to formal charter approval.',
    metadata: {
      'Project Name': 'BRAND NAME Offshore Delivery Center (ODC/GCC)',
      'Prepared By': 'PMO Advisory Team',
      'Phase Status': 'Pre-Initiation Clearance',
      'Version': '1.0'
    },
    sections: [
      {
        id: 'pi-overview',
        title: '1. Project Initiation Overview',
        guidance: 'Define the core purpose, scope, and business value to secure initial stakeholder approval.',
        type: 'text',
        content: "Project initiation is the first phase of project management where you define the project's purpose, scope, and business value to secure stakeholder approval.\n\nThis Pre-Initiation Brief serves as a foundational roadmap to outline the core necessity, feasibility parameters, and stakeholder landscapes before committing formal capital reserves."
      },
      {
        id: 'pi-steps',
        title: '2. Key Steps in Project Initiation',
        guidance: 'Review the essential steps to prepare the organization for formal planning.',
        type: 'text',
        content: "Here are the key steps involved in project initiation:\n\n1. Define the Project Purpose:\nClearly outline the reason for the project and its expected benefits. Identify how it aligns with corporate strategic pillars.\n\n2. Identify Stakeholders:\nDetermine who will be affected by the project and their roles. Establish power-interest grids to plan communication paths.\n\n3. Create a Business Case:\nDevelop a compelling business case that justifies the project's existence and its expected ROI. Present cost-benefit analyses.\n\n4. Develop a Project Charter:\nFormally authorize the project and outline the project's objectives and deliverables, giving authority to the PM.\n\n5. Conduct Feasibility Studies:\nEvaluate the project's feasibility and resource requirements to ensure it aligns with organizational goals."
      },
      {
        id: 'pi-feasibility',
        title: '3. Feasibility Study Checklist',
        guidance: 'Evaluate critical feasibility dimensions to establish high-level viability.',
        type: 'table',
        tableData: {
          headers: ['Feasibility Dimension', 'Critical Questions to Answer', 'BRAND NAME ODC Assessment Status', 'Identified Owner'],
          rows: [
            ['Technical Feasibility', 'Can the IT network sustain <150ms round-trip latency?', 'Under Assessment (Test pilots pending)', 'Elena Rostova'],
            ['Financial Feasibility', 'Is the Year 1 CapEx within the $1.25M hard ceiling?', 'Favorable (Estimated at $650,000)', 'David Vance'],
            ['Regulatory Feasibility', 'Can the Chennai subnet isolate clinical data to comply with HIPAA/GDPR?', 'Compliant (Proposed Isolated VLAN architecture)', 'Laura Bennett'],
            ['Operational Feasibility', 'Is there sufficient senior developer talent in Chennai SEZ?', 'Favorable (Local recruitment partner SLAs verified)', 'Ravi Shankar']
          ]
        }
      }
    ]
  }
];
