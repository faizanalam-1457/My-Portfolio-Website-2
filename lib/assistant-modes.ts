export const assistantModes = [
  {
    id: 'general',
    label: 'General Recruiter',
    domain: null,
    prompts: [
      'Explain the VeriAI project.',
      'What internships has Faizan completed?',
      'Which résumé should I download?',
    ],
  },
  {
    id: 'ai-ml',
    label: 'AI/ML Recruiter',
    domain: 'ai-ml',
    prompts: [
      'Explain the VeriAI architecture.',
      'What experience does Faizan have with RAG?',
      'Which résumé should I download?',
    ],
  },
  {
    id: 'data',
    label: 'Data Analytics Recruiter',
    domain: 'data-analytics',
    prompts: [
      'What experience does Faizan have with Power BI?',
      'Which projects demonstrate SQL skills?',
      'Which résumé should I download?',
    ],
  },
  {
    id: 'full-stack',
    label: 'Full-Stack Recruiter',
    domain: 'full-stack',
    prompts: [
      'What MERN Stack projects has Faizan built?',
      'How does the Expense Tracker use MongoDB?',
      'Which résumé should I download?',
    ],
  },
  {
    id: 'technical',
    label: 'Technical Interviewer',
    domain: 'software-engineering',
    prompts: [
      'How does VeriAI evaluate its results?',
      'Explain the Customer Churn Analysis project.',
      'What are Faizan’s technical strengths?',
    ],
  },
  {
    id: 'project',
    label: 'Project Explorer',
    domain: null,
    prompts: [
      'How can I fork a project?',
      'Explain the Customer Churn Analysis project.',
      'Show relevant projects for a Data Analyst position.',
    ],
  },
] as const;
export type AssistantMode = (typeof assistantModes)[number]['id'];
export const assistantModeIds = [
  'general',
  'ai-ml',
  'data',
  'full-stack',
  'technical',
  'project',
] as const;
